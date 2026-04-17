import api from "./api";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const applicationService = {
  apply: (jobId, formData) =>
    api.post(`/applications/jobs/${jobId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        ...getAuthHeader(),
      },
    }),

  getMine: () =>
    api.get("/applications/me", {
      headers: getAuthHeader(),
    }),

  getByJob: (jobId) =>
    api.get(`/applications/jobs/${jobId}`, {
      headers: getAuthHeader(),
    }),

  updateStatus: (applicationId, status) =>
    api.patch(
      `/applications/${applicationId}/status`,
      { status },
      {
        headers: getAuthHeader(),
      }
    ),
};