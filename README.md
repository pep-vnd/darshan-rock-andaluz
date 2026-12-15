# Darshan · Rock Andaluz

Web estática responsive, sin instalación de dependencias.

## Vista previa

Desde esta carpeta: `python -m http.server 4173 --directory dist`.

Abre http://localhost:4173. Para desplegar en cualquier alojamiento estático, publica el contenido de `dist/`.

## Edición

- `dist/index.html`: contenidos, enlaces y datos de contacto.
- `dist/styles.css`: diseño, tamaños móviles y animaciones.
- `dist/app.js`: navegación, scroll, galería y ventanas de vídeo.
- `dist/assets/`: fotografías originales y fondo artístico generado.

Información y fotos: https://darshanrockandaluz.com/, consultada el 15 de diciembre de 2026. La web original identifica seis integrantes. No se han inventado próximas fechas ni una lista de canciones confirmada. La portada es una composición artística, no una fotografía documental de los integrantes.

Los botones de contratación abren el correo; no existe un formulario ni un servidor de envíos. YouTube se carga únicamente al abrir un vídeo. Las tipografías se solicitan a Google Fonts, con fuentes de sistema como alternativa. Las animaciones respetan `prefers-reduced-motion`.
