# Lees Lab Web

Sitio web de **Lees Lab**, empresa que diseña e instala sistemas de medición de flujo y telemetría para aprovechamientos de agua, centrales hidroeléctricas y plantas de tratamiento (PTAR), conforme a la NMX-AA-179.

## Tecnologías

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router 7](https://reactrouter.com/) para la navegación
- CSS plano con nomenclatura **BEM** y variables de diseño en `src/styles/tokens.css`
- Tipografía: Trebuchet MS (fuente del sistema)

## Requisitos

- Node.js 20 o superior
- npm

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo en http://localhost:3000
npm run build     # build de producción en la carpeta dist/
npm run preview   # probar el build de producción de forma local
npm run lint      # revisar el código con ESLint
```

## Páginas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/soluciones` | Listado de soluciones |
| `/soluciones/:slug` | Detalle de cada solución (medicion, hidroelectricas, telemetria, equipos, ptar, bombeo, compuertas) |
| `/norma` | Norma NMX-AA-179 |
| `/hydralog` | Plataforma Hydralog |
| `/contacto` | Formulario de contacto |

## Estructura

```
public/            favicon, imagen para redes, robots.txt y sitemap.xml
src/
  assets/          imágenes por página
  components/      componentes reutilizables (Button, Nav, Footer, Seo…)
  content/         textos y datos de cada página
  pages/           una carpeta por ruta
  sections/        secciones de cada página, agrupadas por página
  styles/          estilos globales y tokens de diseño
```

La mayoría de los textos se editan en `src/content/`, sin tocar los componentes. Por ejemplo, el contenido de las páginas de soluciones está en `src/content/solucionesDetalle.js`.

## Despliegue

El sitio se publica en el servidor del cliente.

1. Ejecutar `npm run build`.
2. Subir el **contenido** de la carpeta `dist/` a la raíz pública del dominio.
3. Configurar el servidor para que todas las rutas respondan con `index.html`. Es una aplicación de una sola página: sin esto, recargar una página interna (por ejemplo `/norma`) devuelve un 404 del servidor.

### Pendientes antes de publicar

- **Formulario de contacto:** el cliente lo procesará con PHP en su servidor. El envío se conecta en `handleSubmit` de `src/sections/contacto/ContactForm/ContactForm.jsx`.
- **Aviso de Privacidad:** falta crear la página `/aviso-de-privacidad`.
- **Enlaces pendientes:** número de WhatsApp y enlaces de App Store y Google Play.
- **Dominio:** se usa `https://leeslab.com.mx` en `src/content/site.js`, `index.html`, `public/robots.txt` y `public/sitemap.xml`. Si cambia, hay que actualizarlo en esos cuatro archivos.
