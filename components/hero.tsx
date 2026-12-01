import { ArrowDown, ArrowRight } from "lucide-react";
import { heroMetrics } from "@/lib/projects";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span className="eyebrow-segment">Arquitectura SaaS</span>
              <span className="eyebrow-sep" aria-hidden="true">
                ·
              </span>
              <span className="eyebrow-segment">PWAs</span>
              <span className="eyebrow-sep" aria-hidden="true">
                ·
              </span>
              <span className="eyebrow-segment">WordPress &amp; E-commerce</span>
            </p>

            <h1 id="hero-title" className="hero-title">
              Aplicaciones Web, Plataformas SaaS y Sitios WordPress{" "}
              <span className="hero-finish">listos para producir.</span>
            </h1>

            <p className="hero-lede">
              Diseño y desarrollo sistemas multiusuario con paneles SuperAdmin, roles y permisos,
              métricas en tiempo real e integraciones con IA y pasarelas de pago. Primer prototipo
              funcional navegable en 72&nbsp;horas.
            </p>

            <div className="hero-actions">
              <a className="btn btn--primary" href="#demo-destacada">
                Probar Demo Interactiva en Vivo
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="btn btn--ghost" href="#portafolio">
                Explorar Proyectos
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="hero-aside" aria-label="Ficha de trabajo">
            <div className="hero-rail" aria-hidden="true">
              <span>01 / Perfil</span>
              <span className="hero-rail-line" />
              <span>Portafolio 2026</span>
            </div>

            <div className="hero-fiche">
              <div className="fiche-head">
                <span>Ficha de trabajo</span>
                <span className="fiche-status">
                  <span className="status-dot" aria-hidden="true" />
                  En producción
                </span>
              </div>

              <dl className="fiche-list">
                <div className="fiche-row">
                  <dt>Sistemas SaaS</dt>
                  <dd>04</dd>
                </div>
                <div className="fiche-row">
                  <dt>WordPress & Web</dt>
                  <dd>02</dd>
                </div>
                <div className="fiche-row">
                  <dt>Stack base</dt>
                  <dd>Next.js</dd>
                </div>
                <div className="fiche-row">
                  <dt>Datos & Auth</dt>
                  <dd>Supabase</dd>
                </div>
              </dl>

              <p className="fiche-foot">Despliegue en Vercel · TypeScript · WordPress</p>
            </div>
          </aside>
        </div>

        <dl className="metrics" aria-label="Métricas de trabajo">
          {heroMetrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <dt className="metric-label">{metric.label}</dt>
              <dd className="metric-value">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
