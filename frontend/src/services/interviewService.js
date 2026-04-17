import api from "./api";

export const interviewService = {
  getHrDashboard: () => api.get("/dashboard/hr"),
  getCandidateDashboard: () => api.get("/dashboard/candidate"),
  createSlot: (payload) => api.post("/slots", payload),
  getSlotsForJob: (jobId) => api.get(`/slots/jobs/${jobId}`),
  getSlotsForHr: () => api.get("/slots/hr"),
  bookInterview: (payload) => api.post("/interviews/book", payload),
  getCandidateInterviews: () => api.get("/interviews/me"),
  getHrInterviews: () => api.get("/interviews/hr")
};
