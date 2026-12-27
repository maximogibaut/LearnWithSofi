# Sofi y Aylu

Web de clases particulares con Sofi y Aylen.

Quien entra elige la profe, marca un día en el calendario y cuenta para qué quiere la clase (por ejemplo «rindo en 2 semanas») y qué temas quiere ver. Al enviar, se le abre su mail con el mensaje listo y dirigido a esa profe: lo manda y la conversación sigue por mail. Si no se le abre el mail, tiene un botón para abrirlo en Gmail y otro para copiar el mensaje.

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

## Dónde está publicada

La web está online en **https://maximogibaut.github.io/LearnWithSofi/**.

GitHub Pages la publica desde la rama `gh-pages`, que tiene lo mismo que `main`. Cuando se cambie algo, hay que subirlo a las dos ramas. Si preferís usar una sola, en **Settings → Pages** cambiá la rama a `main` y después se puede borrar `gh-pages`.
