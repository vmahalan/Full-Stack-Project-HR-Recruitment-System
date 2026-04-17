import api from "./api";

export const jobService = {
  list: () => api.get("/jobs"),
  getById: (jobId) => api.get(`/jobs/${jobId}`),
  create: (payload) => api.post("/jobs", payload),
  update: (jobId, payload) => api.put(`/jobs/${jobId}`, payload),
  remove: (jobId) => api.delete(`/jobs/${jobId}`)
};
