# Sofi y Aylu

Web de clases particulares de inglés 100% online con Sofi y Aylen.

Quien entra elige la profe (Sofi, Aylen o «cualquiera», la que esté libre), cuántas clases quiere (una clase o un pack) y el día y horario en el calendario (los horarios ya reservados aparecen tachados). Después cuenta para qué quiere la clase (por ejemplo «rindo en 2 semanas») y qué temas quiere ver. Al tocar «Enviar pedido», la web le manda el pedido a esa profe (con «cualquiera», a las dos) sin abrir el mail de quien reserva. La profe recibe un mail con todos los datos y, con «Responder», le escribe directo al alumno para confirmar. Si el envío falla, la web le muestra botones para mandar el mismo pedido desde su mail, desde Gmail o copiándolo.

- **Precios:** una clase $17.000, pack de 4 clases $60.000 y pack de 8 clases $100.000. Están en `index.html`, en el bloque `PLANES` y en la sección «precios».
- **Horarios:** clases de una hora de 9 a 13 h y de 15 a 18 h (bloque `HORAS`).

## Archivos

- `index.html`: toda la página (estilos y código incluidos).
- `assets/img/`: fotos de las profes.
- `assets/fonts/`: tipografías Poppins y Caveat (licencia SIL Open Font License).

No hace falta instalar nada: es una página estática.

## Cambiar los mails

Los mails están en `index.html`, en el bloque `PROFES`. Van partidos en dos (antes y después de la @) para que los robots que juntan direcciones no los lean:

```js
sofi:{n:'Sofi',m:['sofi09-','live.com'], ...},
aylen:{n:'Aylen',m:['ayluu.rod16','gmail.com'], ...}
```

## Panel de profes

En el pie de la web está el link «Acceso profes», que abre `panel.html`. Ahí Sofi y Aylen entran con su usuario y contraseña, eligen un día y tocan los horarios que ya quedaron reservados (o «todo el día»). El panel los guarda en la pestaña «Reservas» de la planilla, así que la web los muestra tachados. Tocando de nuevo un horario reservado, se libera.

El panel habla con un programa de Apps Script pegado en la planilla (`apps-script/panel-profes.gs`). Ese programa revisa la contraseña, y después de 5 intentos mal hace esperar 30 minutos. Las contraseñas van solo en la copia del programa que está en la planilla (en este archivo dicen `__CLAVE_SOFI__` y `__CLAVE_AYLU__`): nunca las subas a este repositorio, porque es público.

Para instalarlo: en la planilla, Extensiones → Apps Script → pegar el programa con las contraseñas → Implementar → Nueva implementación → App web, «Ejecutar como: yo» y «Quién tiene acceso: cualquier usuario». La URL que termina en `/exec` va en `panel.html`, en `const API`.

## Cómo llegan los pedidos (FormSubmit)

Los pedidos se mandan con [FormSubmit](https://formsubmit.co), un servicio gratis que no pide cuenta (constante `ENVIO` en `index.html`). La primera vez que llega un pedido para una profe, FormSubmit le manda a esa profe un mail «Activate Form»: tiene que tocar el botón una sola vez. Hasta que lo active, la web le muestra al alumno los botones para mandar el pedido desde su mail, así no se pierde.

## Horarios reservados (Google Sheets)

Sofi y Aylen anotan las clases ya reservadas en la planilla **[Sofi y Aylu · Reservas](https://docs.google.com/spreadsheets/d/1yG5E3I5sMisb-9CDFsltkmjLHxIVFHZioZlpNyl7tNU/edit)**, en la pestaña «Reservas»: una fila por clase, con la profe (Sofi, Aylen o Las dos), la fecha y el horario (o «Todo el día»). La web lee esa pestaña cada vez que alguien la abre y muestra esos horarios como reservados. Para liberar un horario, se borra la fila.

- La planilla tiene que estar compartida como «Cualquier persona con el enlace: Lector», porque la web la lee sin iniciar sesión. Nunca la compartas como Editor con cualquiera.
- Como cualquiera con el link la puede ver, no se anotan nombres ni datos de alumnos.
- El código de la planilla está en `index.html`, en `const PLANILLA`. Si la planilla no responde, la web sigue andando y todos los horarios se pueden elegir.

## Dónde está publicada

La web está online en **https://maximogibaut.github.io/LearnWithSofi/**.

GitHub Pages la publica desde la rama `gh-pages`, que tiene lo mismo que `main`. Cuando se cambie algo, hay que subirlo a las dos ramas. Si preferís usar una sola, en **Settings → Pages** cambiá la rama a `main` y después se puede borrar `gh-pages`.
