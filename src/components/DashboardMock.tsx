import type { Monitor } from "../types/landing.ts";

interface DashboardMockProps {
  monitors: Monitor[];
}

// The hero illustration: a small, fake monitoring dashboard drawn with HTML, CSS and SVG.
function DashboardMock({ monitors }: DashboardMockProps) {
  return (
    <div className="dashboard" role="img" aria-label="Illustration of a monitoring dashboard">
      <div className="dashboard-header">
        <span className="dashboard-title">Monitors</span>
        <span className="dashboard-live">Live</span>
      </div>

      <ul className="monitor-list">
        {monitors.map((monitor) => (
          <li className="monitor" key={monitor.id}>
            <span className={`dot dot-${monitor.status}`}></span>
            <span className="monitor-name">{monitor.name}</span>
            <span className="monitor-ms">{monitor.responseMs} ms</span>
            <span className={`pill pill-${monitor.status}`}>
              {monitor.status === "operational" ? "Operational" : "Slow"}
            </span>
          </li>
        ))}
      </ul>

      <svg className="sparkline" viewBox="0 0 300 70" preserveAspectRatio="none">
        <polyline
          points="0,48 25,44 50,50 75,38 100,42 125,30 150,36 175,22 200,34 225,28 250,40 275,18 300,24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className="dashboard-caption">Response time, last 24 hours</p>
    </div>
  );
}

export default DashboardMock;
