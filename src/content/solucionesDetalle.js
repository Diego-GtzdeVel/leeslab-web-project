import solucionHero from '@/assets/solucion/hero.png'; // la misma foto en todas las soluciones
import pantallaMonitoreo from '@/assets/solucion/hidroelectricas/monitoreo.webp';
import pantallaTendencias from '@/assets/solucion/hidroelectricas/tendencias.webp';
import pantallaSinoptico from '@/assets/solucion/hidroelectricas/sinoptico.jpg';
import pantallaCurvas from '@/assets/solucion/hidroelectricas/curvas-eficiencia.webp';
import pantallaReportes from '@/assets/solucion/hidroelectricas/reportes.jpg';
import pantallaConfiguracion from '@/assets/solucion/hidroelectricas/configuracion.webp';
import equipoPromag from '@/assets/solucion/equipos/promag.jpg';
import equipoProsonic from '@/assets/solucion/equipos/prosonic-flow.jpg';
import equipoMicropilot from '@/assets/solucion/equipos/micropilot.jpg';
import equipoCerabar from '@/assets/solucion/equipos/cerabar-deltabar.jpg';
import equipoLiquiline from '@/assets/solucion/equipos/liquiline.jpg';
import equipoRia452 from '@/assets/solucion/equipos/ria452.jpg';
import hydralogImage from '@/assets/solucion/telemetria/hydralog.jpg';
import tuberiaPresion from '@/assets/solucion/medicion/tuberia-presion.jpg';
import canalesAbiertos from '@/assets/solucion/medicion/canales-abiertos.jpg';
import grandesDiametros from '@/assets/solucion/medicion/grandes-diametros.jpg';
import pozos from '@/assets/solucion/medicion/pozos.jpg';

/**
 * Contenido de las páginas de detalle /soluciones/:slug.
 * Cada sección es opcional: la página solo pinta las que existan.
 * Se pintan en este orden:
 * - hero: { title?, subtitle, image, imagePosition }
 * - about: { title, text, image?, alt?, reverse? } → MediaText; sin image usa la foto
 *   de la solución en el carrusel del home (content/soluciones.js)
 * - locations: { title, subtitle, items[] }       → tarjetas "Dónde medimos"
 * - technologies: { title, subtitle, columns[], rows[] } → tabla
 * - indicators: { title, subtitle, items[{ unit, name, text }] }
 * - dataFlow: { title, subtitle, steps[], channels[] }
 * - specs: { title, subtitle, items[{ name, text }] }  → ficha técnica
 * - process: { title, subtitle, steps[{ name, text, chips }] }
 * - cards: { title, subtitle, variant, items[{ name, text, image? }] }
 * - highlights: { title, subtitle?, variant, items[{ name, text }] }
 * - list: { title, intro, items[{ name, desc }] } → PsiChange
 * - showcase: { title, text, image, cta{ label, href } } → MediaText gris con botón
 * - cta: { title }
 * Las soluciones sin entrada aquí usan el resumen y la foto del carrusel del home.
 */
export const SOLUCIONES_DETALLE = {
  medicion: {
    hero: {
      subtitle:
        'Medimos con precisión el caudal en pozos, canales y tuberías de gran diámetro, con equipos que cumplen con la NMX-AA-179.',
      image: solucionHero,
    },
    about: {
      title: '¿Qué es la medición de flujo?',
      text: 'La medición de flujo determina el volumen de agua que pasa por una tubería o un canal en un periodo de tiempo. Un sistema bien seleccionado e instalado le permite conocer con precisión cuánta agua extrae, usa o descarga, cumplir con los requisitos de la CONAGUA y detectar a tiempo fugas o fallas en su operación.',
    },
    locations: {
      title: 'Dónde medimos',
      subtitle:
        'Tenemos experiencia en instalaciones interiores y exteriores para distintos tipos de aprovechamiento:',
      items: [
        {
          name: 'Tubería a presión',
          text: 'Medidores de carrete electromagnéticos o ultrasónicos instalados en línea, en interiores o a la intemperie.',
          image: tuberiaPresion,
          imagePosition: 'center 80%',
        },
        {
          name: 'Canales abiertos',
          text: 'Aforadores de garganta larga y medidores doppler para canales de riego, drenes y descargas a cielo abierto.',
          image: canalesAbiertos,
        },
        {
          name: 'Grandes diámetros',
          text: 'Medidores ultrasónicos de tiempo de travesía para tuberías de gran diámetro, sin necesidad de un carrete.',
          image: grandesDiametros,
        },
        {
          name: 'Pozos y aprovechamientos',
          text: 'Sistemas de medición para pozos y descargas, listos para validarse ante la CONAGUA conforme a la NMX-AA-179.',
          image: pozos,
        },
      ],
    },
    technologies: {
      title: 'Tecnologías de medición',
      subtitle:
        'Elegimos la tecnología según el tipo de conducción y las condiciones de su sitio. Todas se integran a Hydralog para consultar sus lecturas en tiempo real.',
      columns: ['Tecnología', 'Dónde se usa', 'Ventaja principal'],
      rows: [
        ['Electromagnético', 'Tuberías llenas a presión', 'Alta precisión y sin partes móviles.'],
        [
          'Ultrasónico de tiempo de travesía',
          'Tuberías de gran diámetro',
          'Mide la velocidad del agua con pulsos de ultrasonido, sin necesidad de un carrete.',
        ],
        [
          'Clamp-on',
          'Tuberías ya instaladas',
          'Se monta por fuera de la tubería, sin cortarla ni detener la operación.',
        ],
        [
          'Aforador de garganta larga',
          'Canales abiertos',
          'Relaciona el nivel del agua con el caudal de forma estable y confiable.',
        ],
        [
          'Aforador doppler',
          'Canales y conductos parcialmente llenos',
          'Mide la velocidad y el nivel del agua con sensores laterales o de fondo.',
        ],
      ],
    },
    cta: {
      title:
        '¿Busca una solución a la medida? Cuéntenos de su proyecto y le ayudamos a definir la mejor tecnología.',
    },
  },

  hidroelectricas: {
    hero: {
      title: 'Monitoreo en centrales hidroeléctricas',
      subtitle:
        'Supervisamos en tiempo real el caudal, la caída y la potencia de cada unidad de generación para evaluar su eficiencia y el aprovechamiento del agua.',
      image: solucionHero,
    },
    about: {
      title: '¿Qué es el monitoreo de eficiencia?',
      text: 'Nuestro sistema reúne en una sola interfaz la información hidráulica y eléctrica de cada unidad de generación. Al relacionar el caudal y la caída hidráulica con la potencia generada, permite evaluar en tiempo real la eficiencia de la turbina y del generador, y cuánta agua se requiere para producir cada kilowatt-hora.',
    },
    indicators: {
      title: 'Indicadores que calculamos',
      subtitle:
        'A partir de las señales de presión, potencia, niveles, temperatura y apertura del distribuidor.',
      items: [
        {
          unit: 'm³/s',
          name: 'Caudal Winter-Kennedy',
          text: 'Estimado a partir de la presión diferencial en la cámara espiral, con coeficientes calibrados para cada unidad.',
        },
        {
          unit: 'm',
          name: 'Caída hidráulica actual',
          text: 'Carga disponible según los niveles de embalse y desfogue, comparada con la caída de diseño.',
        },
        {
          unit: 'kW',
          name: 'Potencia hidráulica',
          text: 'Potencia disponible en el flujo de agua, a partir del caudal y la caída.',
        },
        {
          unit: 'kW',
          name: 'Potencia de turbina',
          text: 'Potencia mecánica al eje, según el modelo de cálculo de cada unidad.',
        },
        {
          unit: '%',
          name: 'Eficiencia de turbina y generador',
          text: 'Qué tan bien se convierte la energía del agua en energía mecánica y eléctrica.',
        },
        {
          unit: 'm³/kWh',
          name: 'Consumo específico',
          text: 'Volumen de agua necesario para generar cada kilowatt-hora.',
        },
      ],
    },
    cards: {
      title: 'Pantallas del sistema',
      subtitle:
        'Una interfaz de supervisión para consultar la operación de cada unidad desde un solo lugar.',
      variant: 'plain',
      items: [
        {
          name: 'Monitoreo principal',
          image: pantallaMonitoreo,
          alt: 'Pantalla de variables calculadas y medidas, con la comparación entre unidades',
          text: 'Variables medidas e indicadores calculados de la unidad, con una comparación de variables críticas entre unidades.',
        },
        {
          name: 'Tendencias en tiempo real',
          image: pantallaTendencias,
          alt: 'Gráfica de tendencia de la potencia del generador',
          text: 'Siga la evolución de potencias, eficiencias, niveles y caudal, con ejes configurables y cursores.',
        },
        {
          name: 'Sinóptico de turbina y generador',
          image: pantallaSinoptico,
          alt: 'Sinóptico de la turbina con sus variables de operación',
          text: 'Las variables se ubican junto a la entrada de agua, la turbina, el generador y la descarga.',
        },
        {
          name: 'Curvas de eficiencia',
          image: pantallaCurvas,
          alt: 'Gráfica de eficiencia de la turbina contra su potencia',
          text: 'Compare el punto de operación actual con las curvas para caídas máxima, nominal y mínima.',
        },
        {
          name: 'Reportes e históricos',
          image: pantallaReportes,
          alt: 'Pantalla de reportes con la gráfica de históricos',
          text: 'Consulte periodos anteriores y genere reportes, gráficas, tablas y el gasto de agua.',
        },
        {
          name: 'Configuración a la medida',
          image: pantallaConfiguracion,
          alt: 'Menú de configuración de señales y constantes de la unidad',
          text: 'Asignación de canales, comunicación Modbus TCP, escalas y coeficientes de cálculo de cada unidad.',
        },
      ],
    },
    list: {
      title: '¿Qué le permite el sistema?',
      intro: 'Información confiable para evaluar el desempeño de sus unidades de generación',
      items: [
        {
          name: 'Evaluar el uso del agua',
          desc: 'Relacione el caudal y la caída con la potencia generada para conocer el aprovechamiento del recurso hidráulico.',
        },
        {
          name: 'Comparar unidades',
          desc: 'Compare potencia, eficiencias y caudal entre unidades en condiciones de operación equivalentes.',
        },
        {
          name: 'Detectar condiciones a revisar',
          desc: 'Las tendencias, curvas e históricos ayudan a identificar a tiempo condiciones que requieren atención.',
        },
        {
          name: 'Adaptarse a cada unidad',
          desc: 'Integramos los parámetros geométricos, los coeficientes Winter-Kennedy y las curvas de referencia de su central.',
        },
      ],
    },
  },

  telemetria: {
    hero: {
      subtitle:
        'Llevamos las lecturas de sus medidores a la nube vía comunicación celular, satelital o de radiofrecuencia, para que las consulte en tiempo real.',
      image: solucionHero,
    },
    about: {
      title: '¿Qué es la telemetría?',
      text: 'La telemetría permite enviar de forma automática y remota las lecturas de sus equipos de medición, sin necesidad de ir a campo. Una unidad terminal remota (UTR) recopila los datos del medidor y los transmite a la nube, donde quedan disponibles para su consulta, el envío de reportes y la detección oportuna de fallas o desconexiones.',
    },
    dataFlow: {
      title: '¿Cómo viajan sus datos?',
      subtitle: 'Del medidor a su pantalla, sin necesidad de ir a campo.',
      steps: [
        {
          name: 'Medidor en campo',
          text: 'Su medidor de flujo, nivel o presión registra las lecturas en el sitio.',
        },
        {
          name: 'Unidad de telemetría',
          text: 'La UTR recopila los datos del medidor y de las variables de campo existentes.',
        },
        {
          name: 'Transmisión',
          text: 'Enviamos los datos por el medio que mejor se adapta a su ubicación.',
          chips: ['Celular', 'Satelital', 'Radiofrecuencia'],
        },
        {
          name: 'Hydralog',
          text: 'Consulte lecturas, alertas y reportes en tiempo real desde la web o la app.',
          highlight: true,
        },
      ],
      channels: [
        {
          name: 'Celular',
          text: 'Para sitios con cobertura de red móvil. Práctico y de bajo costo de operación.',
        },
        {
          name: 'Satelital',
          text: 'Para sitios remotos sin cobertura celular: transmite desde prácticamente cualquier lugar.',
        },
        {
          name: 'Radiofrecuencia',
          text: 'Enlaces de radio entre puntos cercanos para conectar varios sitios a una misma estación.',
        },
      ],
    },
    highlights: {
      title: '¿Qué obtiene con nuestra telemetría?',
      subtitle: 'Sus datos llegan a Hydralog, nuestra plataforma de monitoreo en web y app móvil.',
      variant: 'split',
      items: [
        {
          name: 'Lecturas en tiempo real',
          text: 'Consulte niveles, caudales y el estatus de operación de todos sus puntos de medición al instante.',
        },
        {
          name: 'Alertas por desconexión',
          text: 'Detectamos a tiempo cualquier interrupción para que su equipo no deje de transmitir por más de 5 días.',
        },
        {
          name: 'Históricos y reportes',
          text: 'Revise el comportamiento de sus sistemas y exporte reportes para trámites o auditorías.',
        },
        {
          name: 'Compatible con su equipo',
          text: 'Nos integramos con medidores de distintas marcas, incluyendo equipos de terceros ya instalados.',
        },
        {
          name: 'Variables de campo existentes',
          text: 'Incorporamos a la plataforma las variables que ya mide en su sitio, como nivel, presión o calidad del agua.',
        },
      ],
    },
    showcase: {
      title: 'Hydralog, su plataforma de monitoreo',
      text: 'Visualice todos sus puntos de medición en un solo lugar, reciba notificaciones y consulte las lecturas enviadas a la CONAGUA desde cualquier dispositivo.',
      image: hydralogImage,
      alt: 'Plataforma Hydralog en distintos dispositivos',
      cta: { label: 'Conozca Hydralog', href: '/hydralog' },
    },
  },

  equipos: {
    hero: {
      subtitle:
        'Distribuimos e instalamos equipos de medición y control de Endress+Hauser, con soporte técnico especializado y en cumplimiento con la norma.',
      image: solucionHero,
    },
    about: {
      title: 'UTR53, la unidad electrónica para la NMX-AA-179-SCFI-2018',
      text: 'La UTR53 de Endress+Hauser es la unidad electrónica que pide el Apéndice Normativo J de la norma. Se comunica con sus medidores de flujo, presión diferencial o nivel, guarda los registros de flujo y volumen en el formato de la norma y los envía todos los días al servidor de la CONAGUA a través de la unidad de telemetría.',
    },
    specs: {
      title: 'Características de la UTR53',
      subtitle:
        'Cumple con los requisitos del Apéndice Normativo J de la NMX-AA-179 para la unidad electrónica.',
      items: [
        {
          name: 'Compatibilidad',
          text: 'Se comunica con medidores de flujo, presión diferencial y nivel por señales analógicas o digitales.',
        },
        {
          name: 'Registros conforme a la norma',
          text: 'Genera los archivos del medidor y del sistema de medición de acuerdo a la sintaxis que exige la norma.',
        },
        {
          name: 'Envío diario a la CONAGUA',
          text: 'Transmite las cadenas de datos al servidor de la CONAGUA todos los días mediante la unidad de telemetría.',
        },
        {
          name: 'Memoria de 5 años',
          text: 'Memoria no volátil con respaldo al menos una vez al día y consulta sin interrumpir la medición.',
        },
        {
          name: 'Respaldo de energía',
          text: 'Batería de respaldo para al menos 5 días de operación y gabinete con protección NEMA 4X / IP66.',
        },
        {
          name: 'Datos protegidos',
          text: 'Acceso protegido por contraseña y exportación de archivos de texto mediante un interrogador portátil.',
        },
      ],
    },
    cards: {
      title: 'Gama de equipos Endress+Hauser',
      subtitle:
        'Instrumentación de un fabricante líder a nivel mundial para cada punto de su sistema de agua.',
      variant: 'boxed',
      items: [
        {
          name: 'Electromagnéticos Proline Promag',
          image: equipoPromag,
          alt: 'Medidor electromagnético Proline Promag con bridas',
          text: 'Medición de flujo en tuberías a presión, para agua cruda y potable, con verificación Heartbeat Technology sin retirar el equipo.',
        },
        {
          name: 'Ultrasónicos Proline Prosonic Flow',
          image: equipoProsonic,
          alt: 'Medidor ultrasónico Proline Prosonic Flow',
          text: 'Medidores clamp-on y de inserción para tuberías de gran diámetro, sin cortar la tubería ni detener la operación.',
        },
        {
          name: 'Nivel por radar Micropilot',
          image: equipoMicropilot,
          alt: 'Sensor de nivel por radar Micropilot',
          text: 'Medición de nivel sin contacto en canales abiertos y tanques. Con el FMR20, el caudal se calcula a partir del nivel.',
        },
        {
          name: 'Presión Cerabar y Deltabar',
          image: equipoCerabar,
          alt: 'Transmisor de presión Cerabar',
          text: 'Transmisores de presión y de presión diferencial para tuberías, cárcamos y turbinas.',
        },
        {
          name: 'Análisis Liquiline y Memosens',
          image: equipoLiquiline,
          alt: 'Transmisor de análisis Liquiline mostrando una lectura de pH',
          text: 'Medición de pH, conductividad, oxígeno disuelto, cloro, turbidez, amonio y nitrato en plantas de tratamiento.',
        },
        {
          name: 'Indicadores RIA452',
          image: equipoRia452,
          alt: 'Indicador de proceso RIA452',
          text: 'Indicadores de proceso que muestran y totalizan el caudal en sitio, con curvas de caudal contra nivel integradas.',
        },
      ],
    },
  },

  ptar: {
    hero: {
      title: 'Tratamiento de aguas residuales (PTAR)',
      subtitle:
        'Instrumentamos su planta para medir y controlar el proceso de tratamiento en tiempo real y asegurar el cumplimiento normativo.',
      image: solucionHero,
    },
    about: {
      title: '¿Por qué instrumentar una PTAR?',
      text: 'Una planta de tratamiento funciona bien solo si su proceso se mantiene dentro de rango. Medir en línea el caudal, el nivel, el oxígeno disuelto y la calidad del agua en cada etapa permite ajustar a tiempo la aireación y la dosificación de químicos, reducir el consumo de energía y demostrar que su operación cumple con la NOM-001-SEMARNAT-2021.',
      reverse: true,
    },
    process: {
      title: 'El proceso, etapa por etapa',
      subtitle: 'Instrumentación en línea desde la llegada del agua hasta la descarga.',
      steps: [
        {
          name: 'Llegada y pretratamiento',
          text: 'Conozca cuánta agua llega y con qué características, antes de que afecte al proceso.',
          chips: ['Caudal', 'Nivel', 'pH', 'Conductividad'],
        },
        {
          name: 'Tratamiento biológico',
          text: 'Mantenga la aireación justa para remover materia orgánica y nitrógeno sin desperdiciar energía.',
          chips: ['Oxígeno disuelto', 'Amonio', 'Nitrato', 'Sólidos suspendidos'],
        },
        {
          name: 'Clarificación',
          text: 'Evalúe la separación de sólidos y programe la purga de lodos a tiempo.',
          chips: ['Nivel de lodos', 'Turbidez'],
        },
        {
          name: 'Desinfección',
          text: 'Verifique que el agua tratada esté lista para su descarga o reúso.',
          chips: ['Cloro residual', 'Turbidez'],
        },
        {
          name: 'Descarga',
          text: 'Registre el volumen descargado y la calidad del agua para reportar su cumplimiento.',
          chips: ['Caudal', 'Volumen', 'Calidad del agua'],
        },
      ],
    },
    highlights: {
      title: 'Lo que gana su planta',
      variant: 'dark',
      items: [
        {
          name: 'Menor consumo de energía',
          text: 'Controlar la aireación con la medición de oxígeno disuelto evita operar los sopladores de más.',
        },
        {
          name: 'Químicos en su justa medida',
          text: 'Dosifique según la calidad real del agua, no con valores fijos.',
        },
        {
          name: 'Cumplimiento comprobable',
          text: 'Registros continuos de caudal y calidad para respaldar sus reportes ante la autoridad.',
        },
        {
          name: 'Toda la planta en Hydralog',
          text: 'Consulte las mediciones de cada etapa en tiempo real, desde cualquier dispositivo.',
        },
      ],
    },
  },
};

