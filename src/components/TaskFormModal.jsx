import { useEffect, useMemo, useState } from "react";

import { TASK_PRIORITY_OPTIONS, TASK_STATUS_OPTIONS } from "../utils/constants";
import { dateToInputValue } from "../utils/formatters";

const emptyForm = {
  title: "",
  description: "",
  status: "Pending",
  priority: "Medium",
  dueDate: "",
  category: "General",
};

export default function TaskFormModal({
  isOpen,
  isSubmitting,
  initialTask,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  const isEditMode = Boolean(initialTask);

  const initialData = useMemo(() => {
    if (!initialTask) {
      return emptyForm;
    }

    return {
      title: initialTask.title || "",
      description: initialTask.description || "",
      status: initialTask.status || "Pending",
      priority: initialTask.priority || "Medium",
      dueDate: dateToInputValue(initialTask.dueDate),
      category: initialTask.category || "General",
    };
  }, [initialTask]);

  useEffect(() => {
    if (isOpen) {
      setFormData(initialData);
      setError("");
    }
  }, [isOpen, initialData]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      setError("Title is required");
      return;
    }

    setError("");

    const payload = {
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category.trim() || "General",
      dueDate: formData.dueDate || null,
    };

    await onSubmit(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="card-surface w-full max-w-xl p-5 sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">
          {isEditMode ? "Edit Task" : "Add New Task"}
        </h2>

        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-1 block text-sm font-semibold text-slate-700"
              htmlFor="title"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input-base"
              placeholder="Study React hooks"
              maxLength={120}
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-semibold text-slate-700"
              htmlFor="description"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-base min-h-20 resize-y"
              placeholder="Write what needs to be done"
              maxLength={1000}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                className="mb-1 block text-sm font-semibold text-slate-700"
                htmlFor="status"
              >
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="input-base"
              >
                {TASK_STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className="mb-1 block text-sm font-semibold text-slate-700"
                htmlFor="priority"
              >
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="input-base"
              >
                {TASK_PRIORITY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className="mb-1 block text-sm font-semibold text-slate-700"
                htmlFor="dueDate"
              >
                Due Date
              </label>
              <input
                id="dueDate"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                className="input-base"
              />
            </div>

            <div>
              <label
                className="mb-1 block text-sm font-semibold text-slate-700"
                htmlFor="category"
              >
                Category
              </label>
              <input
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="input-base"
                placeholder="Work"
                maxLength={40}
              />
            </div>
          </div>

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving..."
                : isEditMode
                  ? "Save Changes"
                  : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
