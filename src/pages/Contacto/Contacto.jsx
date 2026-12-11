import Seo from '@/components/Seo/Seo.jsx';
import { PAGE_DESCRIPTIONS } from '@/content/site.js';
import StaticHero from '@/sections/shared/StaticHero/StaticHero.jsx';
import ContactForm from '@/sections/contacto/ContactForm/ContactForm.jsx';

// El Nav y el Footer los pone el Layout
export default function Contacto() {
  return (
    <main className="contacto">
      <Seo title="Contacto" description={PAGE_DESCRIPTIONS.contacto} />

      <StaticHero
        variant="stacked"
        title="Hablemos de su proyecto"
        subtitle="Cuéntenos qué necesita y un especialista lo contactará para definir la mejor solución"
      />

      <ContactForm />
    </main>
  );
}
