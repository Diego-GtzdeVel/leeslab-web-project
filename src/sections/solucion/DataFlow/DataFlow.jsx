import { Fragment } from 'react';
import { ChipList } from '@/components/Chip/Chip.jsx';
import arrow from '@/assets/solucion/flow-arrow.svg';
import './DataFlow.css';

/**
 * Pasos conectados por flechas + medios de transmisión ("¿Cómo viajan sus datos?").
 * - steps[]: { name, text, chips?, highlight? } — highlight pinta el paso en azul
 * - channels[]: { name, text }
 */
export default function DataFlow({ title, subtitle, steps, channels = [] }) {
  return (
    <section className="data-flow">
      <div className="data-flow__heading">
        <h2 className="data-flow__title">{title}</h2>
        {subtitle && <p className="data-flow__subtitle">{subtitle}</p>}
      </div>

      <ol className="data-flow__steps">
        {steps.map((step, index) => (
          <Fragment key={step.name}>
            {index > 0 && (
              <li className="data-flow__arrow" aria-hidden="true">
                <img src={arrow} alt="" />
              </li>
            )}
            <li className={`data-flow__node ${step.highlight ? 'data-flow__node--highlight' : ''}`}>
              <h3 className="data-flow__name">{step.name}</h3>
              <p className="data-flow__desc">{step.text}</p>
              {step.chips && <ChipList items={step.chips} />}
            </li>
          </Fragment>
        ))}
      </ol>

      {channels.length > 0 && (
        <ul className="data-flow__channels">
          {channels.map((channel) => (
            <li className="data-flow__channel" key={channel.name}>
              <h3 className="data-flow__channel-name">{channel.name}</h3>
              <p className="data-flow__channel-desc">{channel.text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
