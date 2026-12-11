import Seo from '@/components/Seo/Seo.jsx';
import { useParams } from 'react-router-dom';
import StaticHero from '@/sections/shared/StaticHero/StaticHero.jsx';
import MediaText from '@/sections/shared/MediaText/MediaText.jsx';
import Cta from '@/sections/shared/CTA/Cta.jsx';
import Button from '@/components/Button/Button.jsx';
import PsiChange from '@/sections/norma/PsiChange/PsiChange.jsx';
import Locations from '@/sections/solucion/Locations/Locations.jsx';
import Technologies from '@/sections/solucion/Technologies/Technologies.jsx';
import Indicators from '@/sections/solucion/Indicators/Indicators.jsx';
import DataFlow from '@/sections/solucion/DataFlow/DataFlow.jsx';
import Specs from '@/sections/solucion/Specs/Specs.jsx';
import ProcessSteps from '@/sections/solucion/ProcessSteps/ProcessSteps.jsx';
import Cards from '@/sections/solucion/Cards/Cards.jsx';
import Highlights from '@/sections/solucion/Highlights/Highlights.jsx';
import NotFound from '@/pages/NotFound/NotFound.jsx';
import { SOLUCIONES_LISTA } from '@/content/solucionesLista.js';
import { SOLUCIONES_HOME } from '@/content/soluciones.js';
import { SOLUCIONES_DETALLE } from '@/content/solucionesDetalle.js';
import heroIcon from '@/assets/hero-icon.png'; // el mismo logo del hero del home

const DEFAULT_CTA_TITLE =
  '¿Busca una solución a la medida? Cuéntenos de su proyecto y le ayudamos a definir la mejor tecnología.';

/**
 * Detalle de una solución: /soluciones/:slug (plantilla del frame "medicion" de Figma).
 * Pinta solo las secciones con contenido en content/solucionesDetalle.js; si una solución
 * aún no tiene detalle, usa el resumen de la lista y la foto del carrusel del home.
 */
export default function Solucion() {
  const { slug } = useParams();
  const solucion = SOLUCIONES_LISTA.find((item) => item.slug === slug);

  if (!solucion) return <NotFound />;

  const detalle = SOLUCIONES_DETALLE[slug] ?? {};
  const home = SOLUCIONES_HOME.find((item) => item.slug === slug);
  const hero = detalle.hero ?? {};

  return (
    <main className="solucion">
      <Seo title={solucion.title} description={hero.subtitle ?? solucion.summary} />

      <StaticHero
        title={hero.title ?? solucion.title}
        subtitle={hero.subtitle ?? solucion.summary}
        back={{ href: '/soluciones', label: 'Regresar' }}
        cta={{ label: 'Solicite información', href: '/contacto', variant: 'blue' }}
        image={hero.image ?? home?.image}
        imagePosition={hero.imagePosition ?? home?.imagePosition}
        icon={heroIcon}
      />

      {detalle.about && (
        <MediaText
          title={detalle.about.title}
          text={detalle.about.text}
          image={detalle.about.image ?? home?.image}
          alt={detalle.about.alt ?? home?.alt}
          reverse={detalle.about.reverse}
        />
      )}

      {detalle.locations && <Locations {...detalle.locations} />}
      {detalle.technologies && <Technologies {...detalle.technologies} />}
      {detalle.indicators && <Indicators {...detalle.indicators} />}
      {detalle.dataFlow && <DataFlow {...detalle.dataFlow} />}
      {detalle.specs && <Specs {...detalle.specs} />}
      {detalle.process && <ProcessSteps {...detalle.process} />}
      {detalle.cards && <Cards {...detalle.cards} />}
      {detalle.highlights && <Highlights {...detalle.highlights} />}
      {detalle.list && <PsiChange {...detalle.list} />}

      {detalle.showcase && (
        <MediaText
          title={detalle.showcase.title}
          text={detalle.showcase.text}
          image={detalle.showcase.image}
          alt={detalle.showcase.alt}
          tone="grey"
          reverse
        >
          <Button href={detalle.showcase.cta.href}>{detalle.showcase.cta.label}</Button>
        </MediaText>
      )}

      <Cta
        title={detalle.cta?.title ?? DEFAULT_CTA_TITLE}
        primary={null}
        secondary={{ label: 'Solicite una evaluación técnica', href: '/contacto' }}
      />
    </main>
  );
}
