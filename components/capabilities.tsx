import { Layers, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { Kicker } from "@/components/kicker";
import { getDictionary, type Lang } from "@/lib/i18n";

const icons = [Layers, Smartphone, ShoppingBag, Workflow];

export function Capabilities({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <section
      id="capacidades"
      className="section capabilities-section"
      aria-labelledby="capabilities-title"
    >
      <div className="shell capability-grid">
        <div className="capability-intro">
          <Kicker text={t.capabilities.kicker} />
          <h2 id="capabilities-title" className="section-title">
            {t.capabilities.title}
          </h2>
          <p className="section-note">{t.capabilities.note}</p>
          <p className="capability-stack">{t.capabilities.stack}</p>
        </div>

        <ul className="capability-list">
          {t.capabilities.items.map((capability, index) => {
            const Icon = icons[index];

            return (
              <li className="capability-item" key={capability.title}>
                <div className="capability-top">
                  <span className="capability-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <span className="capability-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="capability-title">{capability.title}</h3>
                <p className="capability-desc">{capability.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
