
import StatCard from "./StatCard";
import "./StatsGrid.css";

function StatsGrid({ applications = [] }) {
  const total = applications.length;

  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const inProgress = applications.filter(
    (app) =>
      app.status === "Assessment" ||
      app.status === "Interview"
  ).length;

  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  return (
    <div className="stats-grid">
      <StatCard
        title="Total Applications"
        value={total}
      />

      <StatCard
        title="Applied"
        value={applied}
      />

      <StatCard
        title="In Progress"
        value={inProgress}
      />

      <StatCard
        title="Selected"
        value={selected}
      />
    </div>
  );
}

export default StatsGrid;
