import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Cpu, MapPin, ShieldCheck } from "lucide-react";
import { InteractiveHeroVisual } from "../components/InteractiveHeroVisual";
import { SpotlightCard } from "../components/SpotlightCard";
import { TypewriterRoles } from "../components/TypewriterRoles";
import { METRICS, PILLARS, PROFILE } from "../data/portfolio";

function AnimatedNumber({ target, prefix = "", suffix }: { target: number; prefix?: string; suffix: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 36;
    const step = () => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (frame < totalFrames) {
        raf = window.requestAnimationFrame(step);
      }
    };
    let raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

const PILLAR_ICONS = [Cpu, ShieldCheck, Code2];

export function Home() {
  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
    >
      <section className="hero-grid">
        <div>
          <span className="eyebrow-pill">
            <span className="status-dot" aria-hidden="true" />
            <MapPin size={14} />
            <span>{PROFILE.location}</span>
          </span>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="hero-accent">{PROFILE.brand}</span>.
            <br />
            I engineer resilient systems.
          </h1>

          <TypewriterRoles roles={PROFILE.roles} />

          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-cta">
            <Link to="/project" className="btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/about" className="btn-secondary">
              <span>Experience &amp; Stack</span>
            </Link>
          </div>
        </div>

        <InteractiveHeroVisual />
      </section>

      <section aria-labelledby="impact-heading">
        <div className="section-head">
          <div>
            <h2 id="impact-heading" className="section-title">
              Engineering Highlights
            </h2>
            <p className="section-sub">Measured outcomes across production infrastructure and product delivery.</p>
          </div>
        </div>

        <div className="bento-metrics">
          {METRICS.map((m) => (
            <SpotlightCard key={m.label} className="metric-card">
              <div className="metric-value">
                <AnimatedNumber target={m.value} prefix={m.prefix} suffix={m.suffix} />
              </div>
              <div className="metric-label">{m.label}</div>
              <p className="metric-desc">{m.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section aria-labelledby="pillars-heading">
        <div className="section-head">
          <div>
            <h2 id="pillars-heading" className="section-title">
              How I Build
            </h2>
            <p className="section-sub">Pairing backend reliability with AI-assisted execution speed and strict quality gates.</p>
          </div>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <SpotlightCard key={pillar.title} className="pillar-card">
                <div className="pillar-icon">
                  <Icon size={22} />
                </div>
                <h3 className="font-display" style={{ margin: "0 0 10px", fontSize: "1.2rem" }}>
                  {pillar.title}
                </h3>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.94rem" }}>{pillar.body}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
