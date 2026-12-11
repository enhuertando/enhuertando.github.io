# Blog de Enhuertando: instalación inicial

Este paquete añade un blog con Jekyll y un editor visual con Pages CMS.

## Archivos incluidos

- `_config.yml`: configuración de Jekyll.
- `_posts/`: carpeta donde Pages CMS guardará las entradas (se crea al publicar la primera).
- `_layouts/post.html`: diseño individual de cada entrada.
- `blog.html`: índice del blog, con las entradas más recientes primero.
- `blog.css`: estilos del blog; reutiliza las variables de `style.css`.
- `.pages.yml`: configuración del editor visual.
- `assets/img/blog/`: carpeta para las imágenes de las publicaciones.
- `header.html` y `header.js`: menú con enlace a Bitácora y rutas absolutas para que funcione también dentro de las entradas.

## Antes de instalar

1. En GitHub, crea una rama nueva llamada `blog-pages-cms-inicial` a partir de `main`.
2. Descomprime este paquete en tu computadora.
3. Sube los archivos y carpetas a esa rama, conservando exactamente sus rutas.
4. Revisa los cambios y abre una solicitud de incorporación (Pull Request) hacia `main`.
5. No incorpores los cambios a `main` hasta revisar que las rutas y el menú estén correctos.

## Activar Pages CMS

1. Entra a https://app.pagescms.org/ e inicia sesión con GitHub.
2. Instala/autoriza la aplicación para el repositorio `enhuertando.github.io`.
3. Abre el repositorio y selecciona la rama `main` después de integrar los cambios.
4. Pages CMS leerá `.pages.yml` y mostrará la colección «Entradas del blog».
5. Selecciona «Nueva entrada», completa título, fecha, categoría y contenido, y guarda.

Cada guardado crea un commit en GitHub. GitHub Pages reconstruye el sitio a partir de los cambios en la rama publicada.

## Cómo publicar

- En «Fotografía de portada» puedes subir una imagen.
- En «Contenido» puedes escribir y dar formato al texto.
- «Publicar esta entrada» activado muestra la entrada en el blog.
- Si lo desactivas, la entrada queda guardada pero no aparece en el blog.

La URL del blog será https://enhuertando.github.io/blog/

## Nota sobre los archivos existentes

`style.css` no se modifica. `blog.css` agrega únicamente los estilos específicos de la bitácora y utiliza los colores y tipografías ya definidos en el sistema visual de Enhuertando.

`header.html` y `header.js` sí se reemplazan por versiones compatibles con páginas internas del blog: el menú usa rutas desde la raíz del sitio para que no se rompan al abrir una entrada.
