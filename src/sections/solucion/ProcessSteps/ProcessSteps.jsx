import { ChipList } from '@/components/Chip/Chip.jsx';
import './ProcessSteps.css';

/** Etapas numeradas con variables medidas ("El proceso, etapa por etapa"). */
export default function ProcessSteps({ title, subtitle, steps }) {
  return (
    <section className="process-steps">
      <div className="process-steps__heading">
        <h2 className="process-steps__title">{title}</h2>
        {subtitle && <p className="process-steps__subtitle">{subtitle}</p>}
      </div>

      <ol className="process-steps__list">
        {steps.map((step, index) => (
          <li className="process-steps__step" key={step.name}>
            <span className="process-steps__number" aria-hidden="true">
              {index + 1}
            </span>
            <h3 className="process-steps__name">{step.name}</h3>
            <p className="process-steps__desc">{step.text}</p>
            {step.chips && <ChipList items={step.chips} />}
          </li>
        ))}
      </ol>
    </section>
  );
}
