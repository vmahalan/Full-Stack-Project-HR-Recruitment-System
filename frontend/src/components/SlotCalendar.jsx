function SlotCalendar({ slots, selectedSlotId, onSelect }) {
  if (!slots.length) {
    return <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">No slots available for this job yet.</div>;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {slots.map((slot) => (
        <button
          key={slot.id}
          type="button"
          disabled={slot.booked}
          onClick={() => onSelect(slot.id)}
          className={`rounded-2xl border p-4 text-left transition ${
            selectedSlotId === slot.id
              ? "border-accent bg-accent/10"
              : "border-slate-200 bg-white hover:border-accent/40"
          } ${slot.booked ? "cursor-not-allowed opacity-50" : ""}`}
        >
          <p className="text-sm font-semibold text-ink">
            {new Date(slot.slotTime).toLocaleString([], {
              dateStyle: "medium",
              timeStyle: "short"
            })}
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-500">
            {slot.booked ? "Booked" : "Available"}
          </p>
        </button>
      ))}
    </div>
  );
}

export default SlotCalendar;
