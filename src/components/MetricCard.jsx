export default function MetricCard({ label, value, accent, subLabel }) {
  return (
    <div className={`metric-card ${accent}`}>
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
      {subLabel && <div className="metric-sub">{subLabel}</div>}
    </div>
  );
}
