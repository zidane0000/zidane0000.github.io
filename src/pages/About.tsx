import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, GraduationCap, Quote, User } from "lucide-react";
import { GithubCalendarCard } from "../components/GithubCalendarCard";
import { SpotlightCard } from "../components/SpotlightCard";
import { SKILLS, type SkillItem } from "../data/portfolio";
import aboutWorkspaceImg from "../assets/about-workspace.jpg";

type SkillFilter = "All" | SkillItem["category"];
const SKILL_FILTERS: SkillFilter[] = ["All", "Languages", "Backend & Cloud", "AI & Agents"];

const FOCUS_DOMAINS = [
  {
    title: "Cloud & Identity Systems",
    text: "Event-driven AWS Lambda, EventBridge, and DynamoDB migrations across 27 regions, plus multi-cloud security pipelines across AWS, Azure, and GCP.",
  },
  {
    title: "Endpoint & Release Engineering",
    text: "Shared MQTT and Protobuf IPC messaging and 16-team ring-based rollout models built for safe fleet-wide delivery.",
  },
  {
    title: "AI-First Product & Tooling",
    text: "0-to-1 LLM product engineering (AIStyle), Python vulnerability auto-remediation workflows, and automated Playwright & Vitest quality gates.",
  },
];

export function About() {
  const [filter, setFilter] = useState<SkillFilter>("All");

  const visibleSkills =
    filter === "All" ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
    >
      <section className="about-hero-grid" aria-labelledby="about-heading">
        <SpotlightCard className="experience-card">
          <span className="eyebrow-pill" style={{ marginBottom: 14 }}>
            <User size={14} />
            <span>Taipei, Taiwan</span>
          </span>
          <h1
            id="about-heading"
            className="section-title"
            style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.6rem)", marginBottom: 14 }}
          >
            Know Who <span className="hero-accent">I Am</span>
          </h1>

          <p style={{ color: "var(--muted)", fontSize: "1rem", margin: "0 0 12px" }}>
            Hi! I&apos;m <strong style={{ color: "var(--ink)" }}>Dave Lin (JHE-LI)</strong> from Taipei, Taiwan.
            I&apos;m a software engineer with 4+ years of production experience across Go, C++, Python, and TypeScript.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "0.95rem", margin: "0 0 18px" }}>
            Outside of day-to-day delivery, I enjoy turning complex multi-team migrations and manual release checks into calm, automated engineering systems. My work centers around three areas:
          </p>

          <ul className="about-focus-list">
            {FOCUS_DOMAINS.map((domain) => (
              <li key={domain.title}>
                <ArrowRight size={15} style={{ color: "var(--ginger)", flexShrink: 0, marginTop: 4 }} />
                <div>
                  <strong style={{ color: "var(--ink)" }}>{domain.title}:</strong>{" "}
                  <span>{domain.text}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="about-edu-line">
            <GraduationCap size={16} style={{ color: "var(--olive)", flexShrink: 0 }} />
            <span>
              M.S. in Computer Science, NTUT · 2 IEEE papers (ICCE-Taiwan 2023 &amp; ISPACS 2021) · English, Mandarin, Hokkien
            </span>
          </div>

          <blockquote className="about-quote">
            <Quote size={16} style={{ color: "var(--ginger)", flexShrink: 0 }} />
            <span>&ldquo;Break out of comfort zone and embrace new challenges!&rdquo; — Dave</span>
          </blockquote>
        </SpotlightCard>

        <SpotlightCard className="about-workspace-card">
          <img
            src={aboutWorkspaceImg}
            alt="Minimalist isometric software engineer desk illustration"
            className="about-workspace-img"
          />
        </SpotlightCard>
      </section>

      <section aria-labelledby="stack-heading">
        <div className="section-head">
          <div>
            <h2 id="stack-heading" className="section-title">
              Professional <span className="hero-accent">Skillset</span>
            </h2>
            <p className="section-sub">Filter by layer to inspect languages, cloud platforms, and AI ecosystems.</p>
          </div>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Skill category filter">
          {SKILL_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-tab ${active ? "active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    className="filter-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.18 }}
                className="skill-chip"
              >
                <span>{skill.name}</span>
                <span className="skill-tag">{skill.category}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section aria-label="GitHub contribution activity">
        <GithubCalendarCard />
      </section>
    </motion.div>
  );
}
