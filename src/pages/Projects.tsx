import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FolderGit2, Github } from "lucide-react";
import { SpotlightCard } from "../components/SpotlightCard";
import { PROJECTS, type ProjectItem } from "../data/portfolio";

type ProjectFilter = "All" | ProjectItem["category"];
const PROJECT_FILTERS: ProjectFilter[] = ["All", "AI & Product", "Cloud & Systems", "Research"];

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
    >
      <div className="section-head">
        <div>
          <span className="eyebrow-pill" style={{ marginBottom: 14 }}>
            <FolderGit2 size={14} />
            <span>Selected Work</span>
          </span>
          <h1 className="section-title" style={{ fontSize: "clamp(2rem, 4vw, 2.85rem)" }}>
            Projects &amp; Systems
          </h1>
          <p className="section-sub">
            Live AI products, enterprise cloud systems, and peer-reviewed research.
          </p>
        </div>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Project category filter">
        {PROJECT_FILTERS.map((cat) => {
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
                  layoutId="project-filter-pill"
                  className="filter-tab-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
            >
              <SpotlightCard className="project-card">
                <div className="project-thumb-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-thumb"
                    loading="lazy"
                  />
                </div>

                <div className="project-body">
                  <span
                    className="font-mono"
                    style={{ fontSize: "0.75rem", color: "var(--ginger)", fontWeight: 600, marginBottom: 6 }}
                  >
                    {project.category}
                  </span>
                  <h2 className="font-display" style={{ margin: "0 0 10px", fontSize: "1.22rem" }}>
                    {project.title}
                  </h2>
                  <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--muted)" }}>
                    {project.description}
                  </p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                        style={{ padding: "8px 16px", fontSize: "0.84rem" }}
                      >
                        <ExternalLink size={14} />
                        <span>Live Site</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary"
                        style={{ padding: "8px 16px", fontSize: "0.84rem" }}
                      >
                        <Github size={14} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
