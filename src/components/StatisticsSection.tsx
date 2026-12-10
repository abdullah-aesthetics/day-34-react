import type { Statistic } from "../types/landing.ts";
import StatisticCard from "./StatisticCard.tsx";

interface StatisticsSectionProps {
  title: string;
  statistics: Statistic[];
}

function StatisticsSection({ title, statistics }: StatisticsSectionProps) {
  return (
    <section className="section section-stats" id="results">
      <div className="container">
        <h2 className="stats-title">{title}</h2>

        <div className="grid stats-grid">
          {statistics.map((statistic) => (
            <StatisticCard key={statistic.id} value={statistic.value} label={statistic.label} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatisticsSection;
