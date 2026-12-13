import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";
import { SpotlightCard } from "../components/SpotlightCard";

const RESUME_PDF_PATH = "/Dave_Lin_Resume.pdf";

export function Resume() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
    >
      <div className="resume-toolbar">
        <div>
          <span className="eyebrow-pill" style={{ marginBottom: 10 }}>
            <FileText size={14} />
            <span>Direct Link View · General v2</span>
          </span>
          <h1 className="section-title" style={{ margin: 0 }}>
            Resume — Dave Lin
          </h1>
        </div>

        <div className="hero-cta">
          <a
            href={RESUME_PDF_PATH}
            download="Dave Lin - Software Engineer.pdf"
            className="btn-primary"
          >
            <Download size={16} />
            <span>Download PDF</span>
          </a>
          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <ExternalLink size={16} />
            <span>Open Fullscreen</span>
          </a>
        </div>
      </div>

      <SpotlightCard className="resume-frame-card">
        <iframe
          src={`${RESUME_PDF_PATH}#view=FitH`}
          title="Dave Lin Resume PDF"
          className="resume-iframe"
        />
      </SpotlightCard>
    </motion.div>
  );
}
