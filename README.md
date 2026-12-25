# EcoBiosfera — sitio rediseñado
Sitio estático sin dependencias de compilación. Abrir esta carpeta en VS Code y ejecutar `python -m http.server 8000` desde su raíz. Visitar http://localhost:8000. En Vercel seleccionar esta carpeta como raíz, framework Other, sin build command.

## Estructura
- `index.html`: contenido, navegación, metadatos y datos estructurados.
- `css/estilos.css`: identidad, header, cajas, Ciclo y responsive (secciones comentadas).
- `js/script.js`: menú, vídeo y animación de bienvenida.
- `images/ciclo/`: reposo y saludo WebP animado de 16 fotogramas.
- `images/campanas/` y `images/materia-prima/`: recursos originales y versiones optimizadas.
- `robots.txt`, `sitemap.xml`: indexación.

## Cambios y verificación pendiente
Se conservan los textos principales, ocho campañas, tres vídeos YouTube, Google Forms, mapa, redes, WhatsApp y el identificador Analytics original. El enlace Trabaja con nosotros apuntaba a un archivo inexistente; ahora dirige a participación. El formulario se abre en la propia página. Ciclo saluda una vez por sesión y al pasar el cursor; el contacto abre WhatsApp. El movimiento es una secuencia de imágenes, no un modelo 3D con rig. Se conservan también los medios originales no utilizados para edición futura.
SEO: título, descripción, idioma es-CO, H1 único, encabezados semánticos, canonical, Open Graph, Organization, sitemap y robots. Si cambia el dominio, actualizar las URL absolutas. No se garantiza posición en buscadores. Tras desplegar, verificar Search Console, PageSpeed, enlaces externos, formulario y Analytics. Revisar consentimiento de analítica según las políticas de la fundación. No se ha publicado en Vercel.

## Header responsive
Desde 1024 px: logo a la izquierda y navegación visible a la derecha. Por debajo de 1024 px: logo centrado y menú desplegable. Los estilos están en la sección 6 de css/estilos.css.

## Donaciones
La sección #donaciones reúne texto, botones y banner original en dos columnas (una en móvil). La tarjeta de campaña usa images/ciclo/donaciones.webp, ilustración de Ciclo.


## Publicación corregida
Descomprime el ZIP y sube su contenido (no la carpeta exterior) a la raíz de la rama main.
Vercel: proyecto estático Other, sin comandos de instalación o compilación, output directory ".".
La carpeta EcoBiosfera-Donaciones es una copia de compatibilidad con el directorio raíz antiguo; incluye todos los archivos usados por la página. La raíz del repositorio es la fuente principal. Si editas el sitio, mantén la copia sincronizada mientras Vercel utilice el directorio antiguo. Si Vercel usa la raíz, se puede retirar la copia. No hay que subir el ZIP comprimido.
