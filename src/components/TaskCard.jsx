import { formatDate } from "../utils/formatters";

const statusStyles = {
  Pending: "bg-amber-100 text-amber-800",
  Completed: "bg-emerald-100 text-emerald-800",
};

const priorityStyles = {
  Low: "bg-slate-100 text-slate-700",
  Medium: "bg-cyan-100 text-cyan-800",
  High: "bg-rose-100 text-rose-800",
};

export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
  return (
    <article className="card-surface p-4 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[task.status]}`}
        >
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="mt-2 text-sm text-slate-600">{task.description}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
        <span
          className={`rounded-full px-2.5 py-1 ${priorityStyles[task.priority]}`}
        >
          Priority: {task.priority}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
          Category: {task.category}
        </span>
        <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-indigo-700">
          Due: {formatDate(task.dueDate)}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => onToggle(task)}
        >
          {task.status === "Completed" ? "Mark Pending" : "Mark Complete"}
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
          onClick={() => onDelete(task)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
