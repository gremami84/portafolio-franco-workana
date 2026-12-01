import { ArrowRight } from "lucide-react";
import { methodology } from "@/lib/projects";

export function Methodology() {
  return (
    <section
      id="metodologia"
      className="section methodology-section"
      aria-labelledby="methodology-title"
    >
      <div className="shell">
        <div className="section-head">
          <div className="section-head-main">
            <p className="kicker">
              <span className="kicker-index">05</span>
              <span className="kicker-sep" aria-hidden="true">
                /
              </span>
              Metodología
            </p>
            <h2 id="methodology-title" className="section-title">
              Un proceso corto
              <br />
              y verificable.
            </h2>
          </div>
          <p className="section-note">
            Del alcance a la puesta en producción en tres instancias, con entregables concretos en
            cada etapa.
          </p>
        </div>

        <ol className="step-list">
          {methodology.map((step) => (
            <li className="step" key={step.index}>
              <span className="step-index">{step.index}</span>
              <h3 className="step-title">
                {step.title}{" "}
                {step.timing ? <span className="step-timing">{step.timing}</span> : null}
              </h3>
              <p className="step-desc">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="method-cta">
          <p className="method-statement">La mejor forma de evaluar un sistema es usarlo.</p>
          <a className="text-link" href="#demo-destacada">
            Probar la demo interactiva
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
