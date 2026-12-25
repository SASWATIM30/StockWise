const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="stat-card">
      <div className="stat-info">
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
      <div
        className="stat-icon"
        style={{ background: color }}
      >
        <Icon size={23} color="#ffffff" />
      </div>
    </div>
  );
};
export default StatCard;