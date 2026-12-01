import { Layers, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { capabilities } from "@/lib/projects";

const icons = {
  layers: Layers,
  smartphone: Smartphone,
  "shopping-bag": ShoppingBag,
  workflow: Workflow,
};

export function Capabilities() {
  return (
    <section
      id="capacidades"
      className="section capabilities-section"
      aria-labelledby="capabilities-title"
    >
      <div className="shell capability-grid">
        <div className="capability-intro">
          <p className="kicker">
            <span className="kicker-index">04</span>
            <span className="kicker-sep" aria-hidden="true">
              /
            </span>
            Capacidades
          </p>
          <h2 id="capabilities-title" className="section-title">
            Del modelo de datos al despliegue.
          </h2>
          <p className="section-note">
            Cuatro frentes que se combinan según el alcance: producto, infraestructura y
            mantenimiento bajo el mismo criterio de entrega.
          </p>
          <p className="capability-stack">
            Next.js · TypeScript · Supabase · WordPress · WooCommerce
          </p>
        </div>

        <ul className="capability-list">
          {capabilities.map((capability) => {
            const Icon = icons[capability.icon];

            return (
              <li className="capability-item" key={capability.title}>
                <div className="capability-top">
                  <span className="capability-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <span className="capability-index">{capability.index}</span>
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
