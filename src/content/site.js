/**
 * Datos globales del sitio (SEO, redes y contacto).
 * SITE_URL: dominio de producción, sin "/" final. Se usa en las URL canónicas,
 * Open Graph y el sitemap (public/sitemap.xml). Si cambia, actualícelo también ahí,
 * en public/robots.txt y en el JSON-LD de index.html.
 */
export const SITE_URL = 'https://leeslab.com.mx';
export const SITE_NAME = 'Lees Lab';
export const DEFAULT_OG_IMAGE = '/og-image.jpg';

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/company/lees-lab/',
  facebook: 'https://www.facebook.com/share/19WsgDxwGt/?mibextid=wwXIfr',
  email: 'mailto:contacto@leeslab.com.mx',
};

/** Descripciones (≈150 caracteres) para la meta description de cada página. */
export const PAGE_DESCRIPTIONS = {
  home: 'Lees Lab diseña e instala sistemas de medición de flujo y telemetría para aprovechamientos de agua, centrales hidroeléctricas y PTAR, conforme a la NMX-AA-179.',
  soluciones:
    'Medición de flujo, telemetría, monitoreo de centrales hidroeléctricas, PTAR, automatización de bombeo y compuertas, y venta de equipos Endress+Hauser.',
  norma:
    'Somos PSI certificado para la NMX-AA-179-SCFI-2018, con más de 600 aprovechamientos validados ante la CONAGUA. Le asesoramos en cada paso del proceso.',
  hydralog:
    'Hydralog es la plataforma de Lees Lab para monitorear en tiempo real todos sus puntos de medición, recibir alertas y consultar lecturas desde web o app.',
  contacto:
    'Cuéntenos de su proyecto de medición, telemetría o cumplimiento de la NMX-AA-179 y un especialista de Lees Lab lo contactará.',
};
