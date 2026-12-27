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

## Publicarla con GitHub Pages

1. En el repo, entrá a **Settings → Pages**.
2. En **Source** elegí **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guardá.
3. En un par de minutos queda en `https://maximogibaut.github.io/LearnWithSofi/`.
