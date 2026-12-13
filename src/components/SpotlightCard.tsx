import { type ReactNode, useState } from "react";
import { motion, type MotionStyle } from "framer-motion";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: MotionStyle;
}

export function SpotlightCard({ children, className = "", style }: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  return (
    <motion.div
      className={`spotlight-card ${className}`.trim()}
      style={style}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <div
        className="spotlight-glow"
        style={{
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(217, 119, 43, 0.14), transparent 72%)`,
        }}
      />
      <div style={{ position: "relative", zIndex: 1, height: "100%" }}>{children}</div>
    </motion.div>
  );
}
