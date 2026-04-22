export default function EmptyState({ title, description, action }) {
  return (
    <div className="card-surface p-8 text-center">
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
