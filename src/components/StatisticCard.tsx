interface StatisticCardProps {
  value: number // a number prop
  suffix: string
  label: string
}

function StatisticCard({ value, suffix, label }: StatisticCardProps) {
  return (
    <div className="statistic-card">
      <p className="statistic-value">
        {/* toLocaleString() adds the comma: 12000 becomes 12,000 */}
        {value.toLocaleString()}
        {suffix}
      </p>
      <p className="statistic-label">{label}</p>
    </div>
  )
}

export default StatisticCard
