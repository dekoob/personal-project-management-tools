export default function StatCard({ label, value, icon: Icon, iconColor, iconBg, trend, alert }) {
  return (
    <div className={`stat-card card ${alert ? 'stat-card-alert' : ''}`}>
      <div className="stat-card-icon" style={{ background: iconBg }}>
        <Icon size={20} style={{ color: iconColor }} />
      </div>
      <div className="stat-card-body">
        <div className="stat-card-value">{value}</div>
        <div className="stat-card-label">{label}</div>
        {trend && <div className="stat-card-trend">{trend}</div>}
      </div>
    </div>
  );
}
