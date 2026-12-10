import type { ButtonLink, Monitor } from "../types/landing.ts";
import DashboardMock from "./DashboardMock.tsx";

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  onPrimaryClick: () => void;
  secondaryButton: ButtonLink;
  note: string;
  monitors: Monitor[];
}

function HeroSection({
  eyebrow,
  title,
  description,
  primaryLabel,
  onPrimaryClick,
  secondaryButton,
  note,
  monitors
}: HeroSectionProps) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-description">{description}</p>

          <div className="hero-buttons">
            <button className="btn btn-primary" type="button" onClick={onPrimaryClick}>
              {primaryLabel}
            </button>
            <a className="btn btn-outline" href={secondaryButton.href}>
              {secondaryButton.label}
            </a>
          </div>

          <p className="hero-note">{note}</p>
        </div>

        <DashboardMock monitors={monitors} />
      </div>
    </section>
  );
}

export default HeroSection;
