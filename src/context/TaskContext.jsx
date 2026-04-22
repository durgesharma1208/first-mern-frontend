import { createContext, useCallback, useMemo, useState } from "react";

import { taskService } from "../services/taskService";

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [isTaskLoading, setIsTaskLoading] = useState(false);

  const fetchTasks = useCallback(async (filters = {}) => {
    setIsTaskLoading(true);
    try {
      const data = await taskService.getTasks(filters);
      setTasks(data.tasks || []);
      return data.tasks || [];
    } finally {
      setIsTaskLoading(false);
    }
  }, []);

  const createTask = async (payload) => {
    const data = await taskService.createTask(payload);
    return data.task;
  };

  const updateTask = async (taskId, payload) => {
    const data = await taskService.updateTask(taskId, payload);
    return data.task;
  };

  const deleteTask = async (taskId) => {
    await taskService.deleteTask(taskId);
  };

  const getTaskById = async (taskId) => {
    const data = await taskService.getTaskById(taskId);
    return data.task;
  };

  const clearTasks = () => {
    setTasks([]);
  };

  const value = useMemo(
    () => ({
      tasks,
      isTaskLoading,
      fetchTasks,
      createTask,
      updateTask,
      deleteTask,
      getTaskById,
      clearTasks,
    }),
    [tasks, isTaskLoading, fetchTasks],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
