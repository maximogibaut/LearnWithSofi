# Sofi y Aylu

Web de clases particulares de inglés 100% online con Sofi y Aylen.

Quien entra elige la profe (Sofi, Aylen o «cualquiera», la que esté libre), cuántas clases quiere (una clase o un pack) y el día y horario en el calendario (los horarios ya reservados aparecen tachados). Después cuenta para qué quiere la clase (por ejemplo «rindo en 2 semanas») y qué temas quiere ver. Al enviar, se le abre su mail con el mensaje listo y dirigido a esa profe (con «cualquiera», a las dos): lo manda y la conversación sigue por mail, donde la profe le confirma si el horario está libre. Si no se le abre el mail, tiene un botón para abrirlo en Gmail y otro para copiar el mensaje.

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

## Horarios reservados (Google Sheets)

Sofi y Aylen anotan las clases ya reservadas en la planilla **[Sofi y Aylu · Reservas](https://docs.google.com/spreadsheets/d/1yG5E3I5sMisb-9CDFsltkmjLHxIVFHZioZlpNyl7tNU/edit)**, en la pestaña «Reservas»: una fila por clase, con la profe (Sofi, Aylen o Las dos), la fecha y el horario (o «Todo el día»). La web lee esa pestaña cada vez que alguien la abre y muestra esos horarios como reservados. Para liberar un horario, se borra la fila.

- La planilla tiene que estar compartida como «Cualquier persona con el enlace: Lector», porque la web la lee sin iniciar sesión. Nunca la compartas como Editor con cualquiera.
- Como cualquiera con el link la puede ver, no se anotan nombres ni datos de alumnos.
- El código de la planilla está en `index.html`, en `const PLANILLA`. Si la planilla no responde, la web sigue andando y todos los horarios se pueden elegir.

## Dónde está publicada

La web está online en **https://maximogibaut.github.io/LearnWithSofi/**.

GitHub Pages la publica desde la rama `gh-pages`, que tiene lo mismo que `main`. Cuando se cambie algo, hay que subirlo a las dos ramas. Si preferís usar una sola, en **Settings → Pages** cambiá la rama a `main` y después se puede borrar `gh-pages`.
