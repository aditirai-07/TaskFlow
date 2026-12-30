
function DashboardCard({ title, count, description, icon, color }) {

  return (
    <div className={`dashboard-card ${color}`}>

      {/* Card heading and icon */}
      <div className="dashboard-card-header">

        <h3>{title}</h3>

        <span className="dashboard-card-icon">
          {icon}
        </span>

      </div>

      {/* Task count */}
      <h1 className="dashboard-card-count">
        {count}
      </h1>

      {/* Card description */}
      <p>{description}</p>

    </div>
  );
}

export default DashboardCard;
