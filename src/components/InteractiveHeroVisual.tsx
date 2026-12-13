import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Cpu, GitBranch, Layers, Sparkles } from "lucide-react";

const ARCH_STACK = [
  { label: "Ring Rollout", detail: "16 teams · 80 → ~2,000 customers", tone: "var(--ginger)" },
  { label: "IPC Messaging", detail: "MQTT + Protobuf · weeks → minutes", tone: "var(--olive)" },
  { label: "AIStyle Prod", detail: "Gemini + Supabase · 6 languages", tone: "var(--nose)" },
];

export function InteractiveHeroVisual() {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [pingCount, setPingCount] = useState(0);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        className="hero-console-card"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          pointerX.set(nx);
          pointerY.set(ny);
          setEyeOffset({
            x: Math.max(-2.2, Math.min(2.2, nx * 5)),
            y: Math.max(-1.6, Math.min(1.6, ny * 4)),
          });
        }}
        onPointerLeave={() => {
          pointerX.set(0);
          pointerY.set(0);
          setEyeOffset({ x: 0, y: 0 });
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          className="tabby-wave-bg"
          viewBox="0 0 420 420"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-20 75 C80 35, 160 115, 270 70 C340 42, 390 78, 450 56"
            stroke="var(--ginger-soft)"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.22"
          />
          <path
            d="M-20 140 C95 100, 185 178, 295 130 C360 102, 405 138, 450 118"
            stroke="var(--ginger)"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.14"
          />
          <path
            d="M-10 325 C95 288, 195 362, 315 316 C375 292, 415 320, 455 304"
            stroke="var(--olive)"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.14"
          />
        </svg>

        <div className="console-header">
          <div className="console-dots" aria-hidden="true">
            <span style={{ background: "var(--ginger)" }} />
            <span style={{ background: "var(--ginger-soft)" }} />
            <span style={{ background: "var(--olive)" }} />
          </div>
          <span className="font-mono console-path">dave@taipei:~/systems</span>
        </div>

        <div className="emblem-row">
          <button
            type="button"
            className="coffee-emblem-btn"
            onClick={() => setPingCount((c) => c + 1)}
            aria-label="Interactive engineering emblem — click for build status"
            title="Click emblem"
          >
            <svg width="78" height="78" viewBox="0 0 88 88" aria-hidden="true">
              <circle cx="44" cy="44" r="41" fill="var(--surface-tint)" stroke="var(--border)" strokeWidth="2.5" />
              <path
                d="M21 36 L26 16 L39 27 L49 27 L62 16 L67 36 C71 45 69 62 58 68 C50 72 38 72 30 68 C19 62 17 45 21 36Z"
                fill="var(--ginger)"
              />
              <path
                d="M36 29 L40 35 M44 27 L44 35 M52 29 L48 35"
                stroke="var(--ginger-deep)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M30 68 L39 43 L44 37 L49 43 L58 68 C50 71 38 71 30 68Z"
                fill="var(--surface)"
              />
              <ellipse cx="34" cy="46" rx="5.2" ry="4.4" fill="var(--olive)" />
              <ellipse cx="54" cy="46" rx="5.2" ry="4.4" fill="var(--olive)" />
              <circle cx={34 + eyeOffset.x} cy={46 + eyeOffset.y} r="2.1" fill="#1F1610" />
              <circle cx={54 + eyeOffset.x} cy={46 + eyeOffset.y} r="2.1" fill="#1F1610" />
              <circle cx={33 + eyeOffset.x * 0.6} cy={44.6 + eyeOffset.y * 0.6} r="0.9" fill="#FFFDF9" />
              <circle cx={53 + eyeOffset.x * 0.6} cy={44.6 + eyeOffset.y * 0.6} r="0.9" fill="#FFFDF9" />
              <ellipse cx="44" cy="54.5" rx="3.8" ry="2.5" fill="var(--nose)" />
            </svg>
          </button>

          <div style={{ flex: 1 }}>
            <div className="emblem-kicker font-mono">
              <Sparkles size={13} />
              <span>AI-First · Production Proven</span>
            </div>
            <div className="font-display" style={{ fontSize: "1.18rem", fontWeight: 600 }}>
              Go · C++ · Python · TypeScript
            </div>
            <div style={{ fontSize: "0.84rem", color: "var(--muted)" }}>
              Cloud, Identity &amp; Agentic Delivery
            </div>
          </div>
        </div>

        <AnimatePresence>
          {pingCount > 0 && (
            <motion.div
              key={pingCount}
              className="purr-toast font-mono"
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              build: passing · all gates green ({pingCount})
            </motion.div>
          )}
        </AnimatePresence>

        <div className="console-rows">
          {ARCH_STACK.map((item, idx) => (
            <motion.div
              key={item.label}
              className="console-row"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + idx * 0.08 }}
            >
              <span className="console-row-icon" style={{ color: item.tone }}>
                {idx === 0 ? <Layers size={16} /> : idx === 1 ? <Cpu size={16} /> : <GitBranch size={16} />}
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{item.label}</div>
                <div style={{ fontSize: "0.81rem", color: "var(--muted)" }}>{item.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
