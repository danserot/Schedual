import "../styles/StatCard.css";

function StatCard({ label, tone, value }) {
  return (
    <div className={`stat-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default StatCard;
