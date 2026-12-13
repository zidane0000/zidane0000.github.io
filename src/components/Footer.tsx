import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong className="font-display" style={{ color: "var(--ink)" }}>
            {PROFILE.brand}
          </strong>{" "}
          · Software Engineer · {PROFILE.location}
        </div>

        <div className="footer-links">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Github size={16} /> GitHub
            </span>
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Linkedin size={16} /> LinkedIn
            </span>
          </a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Mail size={16} /> Email
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
