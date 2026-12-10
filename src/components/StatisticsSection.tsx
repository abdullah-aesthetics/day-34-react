import StatisticCard from './StatisticCard'
import type { Statistic } from '../data/content'

interface StatisticsSectionProps {
  statistics: Statistic[]
}

function StatisticsSection({ statistics }: StatisticsSectionProps) {
  return (
    <section className="stats" id="stats">
      <div className="container stats-grid">
        {statistics.map((statistic) => (
          <StatisticCard
            key={statistic.id}
            value={statistic.value}
            suffix={statistic.suffix}
            label={statistic.label}
          />
        ))}
      </div>
    </section>
  )
}

export default StatisticsSection
