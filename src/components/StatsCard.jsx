function StatsCard({ title, count }) {
  return (
    <div className="stats-card">
      <h2>{title}</h2>
      <p>{count}</p>
    </div>
  );
}

export default StatsCard;