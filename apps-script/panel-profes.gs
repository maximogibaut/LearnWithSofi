/** @OnlyCurrentDoc */
// Panel de profes de Sofi y Aylu.
// Guarda en la pestaña «Reservas» las clases que las profes marcan desde la web.
// Las contraseñas están acá abajo. Solo las ve quien puede editar esta planilla.

const CUENTAS = {
  profesofi: { clave: '__CLAVE_SOFI__', profe: 'Sofi' },
  profeaylu: { clave: '__CLAVE_AYLU__', profe: 'Aylen' },
};

const HOJA = 'Reservas';
const HORAS = [9, 10, 11, 12, 15, 16, 17];
const TODO = 'Todo el día';
const SESION = 6 * 60 * 60;   // al entrar, la sesión dura 6 horas
const INTENTOS = 5;           // después de 5 contraseñas mal...
const ESPERA = 30 * 60;       // ...hay que esperar 30 minutos

function doGet() {
  return ContentService.createTextOutput('El panel de Sofi y Aylu está funcionando.');
}

function doPost(e) {
  let res;
  try {
    res = atender(JSON.parse(e.postData.contents));
  } catch (err) {
    res = { ok: false, error: 'Algo salió mal. Probá de nuevo.' };
  }
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}

function atender(q) {
  const cache = CacheService.getScriptCache();
  if (q.accion === 'entrar') return entrar(cache, q);
  const clave = 't_' + String(q.token || '').slice(0, 60);
  const profe = q.token ? cache.get(clave) : null;
  if (!profe) return { ok: false, salir: true, error: 'Tu sesión terminó. Entrá de nuevo.' };
  if (q.accion === 'salir') { cache.remove(clave); return { ok: true }; }
  if (q.accion === 'ver') return { ok: true, profe: profe, reservas: leer(profe) };
  if (q.accion !== 'reservar' && q.accion !== 'liberar') return { ok: false, error: 'No entendí el pedido.' };
  const fecha = String(q.fecha || '');
  const hora = q.hora === 'dia' ? 'dia' : Number(q.hora);
  if (!fechaValida(fecha) || (hora !== 'dia' && HORAS.indexOf(hora) < 0)) return { ok: false, error: 'Ese día u horario no es válido.' };
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    if (q.accion === 'reservar') reservar(profe, fecha, hora);
    else liberar(profe, fecha, hora);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  return { ok: true, profe: profe, reservas: leer(profe) };
}

function entrar(cache, q) {
  const usuario = String(q.usuario || '').trim().toLowerCase().slice(0, 40);
  const kf = 'f_' + usuario;
  const fallas = Number(cache.get(kf) || 0);
  if (fallas >= INTENTOS) return { ok: false, error: 'Hubo muchos intentos. Esperá 30 minutos y probá de nuevo.' };
  const cuenta = Object.prototype.hasOwnProperty.call(CUENTAS, usuario) ? CUENTAS[usuario] : null;
  if (!cuenta || String(q.clave || '') !== cuenta.clave) {
    cache.put(kf, String(fallas + 1), ESPERA);
    return { ok: false, error: 'El usuario o la contraseña no son correctos.' };
  }
  cache.remove(kf);
  const token = Utilities.getUuid();
  cache.put('t_' + token, cuenta.profe, SESION);
  return { ok: true, token: token, profe: cuenta.profe, reservas: leer(cuenta.profe) };
}

function hoja() { return SpreadsheetApp.getActive().getSheetByName(HOJA); }
function zona() { return SpreadsheetApp.getActive().getSpreadsheetTimeZone(); }

function fechaValida(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = Utilities.parseDate(s, zona(), 'yyyy-MM-dd');
  return Utilities.formatDate(d, zona(), 'yyyy-MM-dd') === s;
}

function quien(v) {
  const s = String(v || '').trim().toLowerCase();
  if (/^(las dos|las 2|ambas)/.test(s)) return 'dos';
  if (s.indexOf('sof') === 0) return 'Sofi';
  if (s.indexOf('ayl') === 0) return 'Aylen';
  return '';
}

function aIso(v, tz) {
  if (v instanceof Date) return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
  const s = String(v || '').trim();
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
  m = s.match(/^\d{4}-\d{2}-\d{2}$/);
  return m ? s : '';
}

function aHora(v) {
  const s = String(v == null ? '' : v).trim().toLowerCase();
  if (s.indexOf('todo') === 0) return 'dia';
  const n = parseInt(s, 10);
  return HORAS.indexOf(n) >= 0 ? n : null;
}

function filas() {
  const h = hoja(), tz = zona(), n = h.getLastRow();
  if (n < 2) return [];
  return h.getRange(2, 1, n - 1, 3).getValues()
    .map((r, i) => ({ fila: i + 2, quien: quien(r[0]), fecha: aIso(r[1], tz), hora: aHora(r[2]) }))
    .filter(r => r.quien && r.fecha && r.hora !== null);
}

function leer(profe) {
  const hoy = Utilities.formatDate(new Date(), zona(), 'yyyy-MM-dd');
  const orden = h => h === 'dia' ? 0 : h;
  return filas()
    .filter(r => (r.quien === profe || r.quien === 'dos') && r.fecha >= hoy)
    .map(r => ({ fecha: r.fecha, hora: r.hora, dos: r.quien === 'dos' }))
    .sort((a, b) => a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : orden(a.hora) - orden(b.hora));
}

function reservar(profe, fecha, hora) {
  const ya = filas().some(r => (r.quien === profe || r.quien === 'dos') && r.fecha === fecha && (r.hora === hora || r.hora === 'dia'));
  if (ya) return;
  const d = Utilities.parseDate(fecha, zona(), 'yyyy-MM-dd');
  hoja().appendRow([profe, d, hora === 'dia' ? TODO : hora + ' a ' + (hora + 1) + ' h']);
}

function liberar(profe, fecha, hora) {
  const h = hoja();
  filas()
    .filter(r => r.quien === profe && r.fecha === fecha && r.hora === hora)
    .sort((a, b) => b.fila - a.fila)
    .forEach(r => h.deleteRow(r.fila));
}
