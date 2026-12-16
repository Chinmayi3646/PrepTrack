import "./StatCard.css";
function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div
        className="stat-icon"
        style={{ backgroundColor: `${color}20`, color: color }}
      >
        {icon}
      </div>

      <div className="stat-details">
        <h2>{value}</h2>
        <p>{title}</p>
      </div>
    </div>
  );
}

export default StatCard;
