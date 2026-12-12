# Paula Moure Jardinería

Landing page estática, en español, para presentar servicios de paisajismo, fotografía botánica y contacto por WhatsApp.

## Ejecutar localmente

No requiere instalación ni dependencias. Desde la carpeta del proyecto, iniciá un servidor estático:

```powershell
python -m http.server 8000
```

Luego abrí `http://localhost:8000`. También se puede publicar directamente en GitHub Pages o en un hosting estático.

## Personalizar

- El logotipo es texto maquetado con HTML y CSS en `index.html` y `css/styles.css`; no depende de un archivo vectorial.
- Reemplazá las fotografías en `assets/images/` y actualizá sus referencias en `index.html`.
- El teléfono y los enlaces de WhatsApp se encuentran en `index.html` y `js/main.js`.
- La paleta, las tipografías y los estilos principales están definidos en `css/styles.css`; los ajustes por tamaño de pantalla están en `css/responsive.css`.
- Las fuentes Oswald y Montserrat se cargan desde Google Fonts; el resto del sitio funciona sin dependencias externas.

El formulario valida los campos en el navegador y prepara el mensaje para abrirlo en WhatsApp; no recopila ni envía datos a un servidor.
