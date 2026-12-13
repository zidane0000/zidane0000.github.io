import { useEffect, useState } from "react";
import { Github } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";
import { PROFILE } from "../data/portfolio";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

export function GithubCalendarCard() {
  const [weeks, setWeeks] = useState<ContributionDay[][]>([]);
  const [totalLastYear, setTotalLastYear] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("https://github-contributions-api.jogruber.de/v4/zidane0000?y=last")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contributions");
        return res.json() as Promise<ContributionResponse>;
      })
      .then((data) => {
        if (!active || !data.contributions?.length) return;
        const days = data.contributions.slice(-364);
        const grouped: ContributionDay[][] = [];
        for (let i = 0; i < days.length; i += 7) {
          grouped.push(days.slice(i, i + 7));
        }
        setWeeks(grouped);
        const total = data.total?.lastYear ?? days.reduce((sum, d) => sum + d.count, 0);
        setTotalLastYear(total);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SpotlightCard className="experience-card github-calendar-card">
      <div className="contrib-head">
        <div>
          <h3 className="font-display" style={{ margin: "0 0 4px", fontSize: "1.25rem" }}>
            Days I Code
          </h3>
          <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.9rem" }}>
            {totalLastYear !== null
              ? `${totalLastYear.toLocaleString()} contributions across the past year on GitHub`
              : "GitHub commit & open-source activity (@zidane0000)"}
          </p>
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ padding: "8px 16px", fontSize: "0.85rem" }}
        >
          <Github size={15} />
          <span>@zidane0000</span>
        </a>
      </div>

      {weeks.length > 0 ? (
        <div className="contrib-scroll">
          <div className="contrib-grid" role="img" aria-label="GitHub contribution heatmap for zidane0000">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="contrib-week">
                {week.map((day) => (
                  <span
                    key={day.date}
                    className="contrib-cell"
                    style={{ backgroundColor: `var(--contrib-${day.level})` }}
                    title={`${day.count} contributions on ${day.date}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="contrib-fallback">
          {failed
            ? "Contribution feed unavailable in this session — view live activity directly on GitHub."
            : "Loading recent GitHub contribution activity..."}
        </div>
      )}

      {weeks.length > 0 && (
        <div className="contrib-legend font-mono">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className="contrib-cell"
              style={{ backgroundColor: `var(--contrib-${lvl})` }}
            />
          ))}
          <span>More</span>
        </div>
      )}
    </SpotlightCard>
  );
}
