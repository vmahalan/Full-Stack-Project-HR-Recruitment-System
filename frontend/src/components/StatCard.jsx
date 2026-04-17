function StatCard({ label, value, tone = "bg-white" }) {
  return (
    <div className={`panel p-6 ${tone}`}>
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{label}</p>
      <p className="mt-3 text-4xl font-semibold text-ink">{value}</p>
    </div>
  );
}

export default StatCard;
