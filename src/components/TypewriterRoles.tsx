import { useEffect, useState } from "react";

interface TypewriterRolesProps {
  roles: string[];
}

export function TypewriterRoles({ roles }: TypewriterRolesProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex % roles.length];
    let delay = deleting ? 36 : 64;

    if (!deleting && text === current) {
      delay = 1700;
    } else if (deleting && text === "") {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (deleting) {
        setText(current.slice(0, text.length - 1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, roleIndex, roles]);

  return (
    <div className="hero-roles" aria-live="polite">
      <span>{text}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </div>
  );
}
