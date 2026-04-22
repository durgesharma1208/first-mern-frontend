export default function StatsCards({ total, completed, pending }) {
  const cards = [
    { label: "Total Tasks", value: total, color: "from-cyan-500 to-teal-500" },
    {
      label: "Completed",
      value: completed,
      color: "from-emerald-500 to-green-500",
    },
    { label: "Pending", value: pending, color: "from-amber-500 to-orange-500" },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div key={card.label} className="card-surface overflow-hidden p-0">
          <div
            className={`bg-gradient-to-r ${card.color} px-4 py-2 text-sm font-semibold text-white`}
          >
            {card.label}
          </div>
          <p className="px-4 py-4 text-3xl font-bold text-slate-900">
            {card.value}
          </p>
        </div>
      ))}
    </section>
  );
}
