function StatusBadge({ status }) {
  const styles = {
    PENDING: "bg-amber-100 text-amber-800",
    SHORTLISTED: "bg-emerald-100 text-emerald-800",
    REJECTED: "bg-rose-100 text-rose-800",
    SCHEDULED: "bg-sky-100 text-sky-800",
    COMPLETED: "bg-slate-200 text-slate-700",
    CANCELLED: "bg-slate-300 text-slate-700"
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-slate-100 text-slate-700"}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
