interface StatisticCardProps {
  value: string;
  label: string;
}

function StatisticCard({ value, label }: StatisticCardProps) {
  return (
    <div className="stat">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export default StatisticCard;
