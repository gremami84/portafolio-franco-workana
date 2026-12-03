import { ArrowRight } from "lucide-react";
import { Kicker } from "@/components/kicker";
import { getDictionary, type Lang } from "@/lib/i18n";

export function Methodology({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <section
      id="metodologia"
      className="section methodology-section"
      aria-labelledby="methodology-title"
    >
      <div className="shell">
        <div className="section-head">
          <div className="section-head-main">
            <Kicker text={t.methodology.kicker} />
            <h2 id="methodology-title" className="section-title">
              {t.methodology.titleLine1}
              <br />
              {t.methodology.titleLine2}
            </h2>
          </div>
          <p className="section-note">{t.methodology.note}</p>
        </div>

        <ol className="step-list">
          {t.methodology.steps.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="step-title">
                {step.title}{" "}
                {step.timing ? <span className="step-timing">{step.timing}</span> : null}
              </h3>
              <p className="step-desc">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="method-cta">
          <p className="method-statement">{t.methodology.statement}</p>
          <a className="text-link" href="#demo-destacada">
            {t.methodology.link}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
