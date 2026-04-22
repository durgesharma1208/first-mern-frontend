import api from "./api";

const removeEmptyValues = (object) => {
  return Object.fromEntries(
    Object.entries(object).filter(
      ([, value]) => value !== "" && value !== null && value !== undefined,
    ),
  );
};

export const taskService = {
  async getTasks(filters = {}) {
    const params = removeEmptyValues(filters);
    const response = await api.get("/tasks", { params });
    return response.data;
  },

  async getTaskById(taskId) {
    const response = await api.get(`/tasks/${taskId}`);
    return response.data;
  },

  async createTask(payload) {
    const response = await api.post("/tasks", payload);
    return response.data;
  },

  async updateTask(taskId, payload) {
    const response = await api.put(`/tasks/${taskId}`, payload);
    return response.data;
  },

  async deleteTask(taskId) {
    const response = await api.delete(`/tasks/${taskId}`);
    return response.data;
  },
};
