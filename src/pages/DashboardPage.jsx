import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import Spinner from "../components/Spinner";
import StatsCards from "../components/StatsCards";
import TaskCard from "../components/TaskCard";
import TaskFormModal from "../components/TaskFormModal";
import useAuth from "../hooks/useAuth";
import useTasks from "../hooks/useTasks";
import {
  SORT_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUS_OPTIONS,
} from "../utils/constants";

const defaultFilters = {
  search: "",
  status: "",
  priority: "",
  category: "",
  sort: "newest",
};

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    tasks,
    isTaskLoading,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const [filters, setFilters] = useState(defaultFilters);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDeleteSubmitting, setIsDeleteSubmitting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchTasks(filters).catch((error) => {
        toast.error(error.response?.data?.message || "Failed to fetch tasks");
      });
    }, 350);

    return () => clearTimeout(timeout);
  }, [filters, fetchTasks]);

  const categoryOptions = useMemo(() => {
    const categories = tasks
      .map((task) => task.category)
      .filter(Boolean)
      .map((value) => value.trim())
      .filter((value) => value.length > 0);

    return [...new Set(categories)].sort((a, b) => a.localeCompare(b));
  }, [tasks]);

  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(
      (task) => task.status === "Completed",
    ).length;
    const pending = total - completed;

    return { total, completed, pending };
  }, [tasks]);

  const pendingTasks = useMemo(
    () => tasks.filter((task) => task.status === "Pending"),
    [tasks],
  );
  const completedTasks = useMemo(
    () => tasks.filter((task) => task.status === "Completed"),
    [tasks],
  );

  const refreshCurrentList = async () => {
    await fetchTasks(filters);
  };

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (payload) => {
    setIsFormSubmitting(true);
    try {
      if (editingTask) {
        await updateTask(editingTask._id, payload);
        toast.success("Task updated successfully");
      } else {
        await createTask(payload);
        toast.success("Task created successfully");
      }

      setIsModalOpen(false);
      setEditingTask(null);
      await refreshCurrentList();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save task");
    } finally {
      setIsFormSubmitting(false);
    }
  };

  const handleToggleTask = async (task) => {
    try {
      await updateTask(task._id, {
        status: task.status === "Completed" ? "Pending" : "Completed",
      });
      await refreshCurrentList();
      toast.success("Task status updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update task");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!taskToDelete) {
      return;
    }

    setIsDeleteSubmitting(true);
    try {
      await deleteTask(taskToDelete._id);
      toast.success("Task deleted successfully");
      setTaskToDelete(null);
      await refreshCurrentList();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete task");
    } finally {
      setIsDeleteSubmitting(false);
    }
  };

  const isInitialLoading = isTaskLoading && tasks.length === 0;

  return (
    <div className="space-y-6">
      <section className="card-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Welcome, {user?.name}
            </h1>
            <p className="mt-1 text-slate-600">
              Manage your tasks with filters and smart sorting.
            </p>
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={openCreateModal}
          >
            Add Task
          </button>
        </div>
      </section>

      <StatsCards
        total={taskStats.total}
        completed={taskStats.completed}
        pending={taskStats.pending}
      />

      <section className="card-surface p-5 sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Search, Filter & Sort
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
          <input
            className="input-base lg:col-span-2"
            name="search"
            placeholder="Search tasks by title"
            value={filters.search}
            onChange={handleFilterChange}
          />

          <select
            className="input-base"
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
          >
            <option value="">All Status</option>
            {TASK_STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <select
            className="input-base"
            name="priority"
            value={filters.priority}
            onChange={handleFilterChange}
          >
            <option value="">All Priorities</option>
            {TASK_PRIORITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <select
            className="input-base"
            name="sort"
            value={filters.sort}
            onChange={handleFilterChange}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            className="input-base"
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
          >
            <option value="">All Categories</option>
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => setFilters(defaultFilters)}
          >
            Reset Filters
          </button>
        </div>
      </section>

      {isInitialLoading ? (
        <Spinner message="Loading tasks..." />
      ) : tasks.length === 0 ? (
        <EmptyState
          title="No tasks found"
          description="Add your first task or adjust filters to see results."
          action={
            <button
              type="button"
              className="btn-primary"
              onClick={openCreateModal}
            >
              Create First Task
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">Pending Tasks</h2>
            {pendingTasks.length === 0 ? (
              <EmptyState
                title="All done"
                description="You have no pending tasks right now."
              />
            ) : (
              pendingTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={openEditModal}
                  onDelete={setTaskToDelete}
                  onToggle={handleToggleTask}
                />
              ))
            )}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Completed Tasks
            </h2>
            {completedTasks.length === 0 ? (
              <EmptyState
                title="No completed tasks"
                description="Complete a task to see it here."
              />
            ) : (
              completedTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={openEditModal}
                  onDelete={setTaskToDelete}
                  onToggle={handleToggleTask}
                />
              ))
            )}
          </section>
        </div>
      )}

      <TaskFormModal
        isOpen={isModalOpen}
        initialTask={editingTask}
        isSubmitting={isFormSubmitting}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleModalSubmit}
      />

      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        title="Delete task"
        description="This action cannot be undone. Are you sure you want to continue?"
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isProcessing={isDeleteSubmitting}
      />
    </div>
  );
}
