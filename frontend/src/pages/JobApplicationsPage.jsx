import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import api from "../services/api";
import { applicationService } from "../services/applicationService";
import { jobService } from "../services/jobService";

function JobApplicationsPage() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [jobResponse, applicationsResponse] = await Promise.all([
        jobService.getById(jobId),
        applicationService.getByJob(jobId),
      ]);

      setJob(jobResponse.data);
      setApplications(applicationsResponse.data);
    } catch (err) {
      console.error("LOAD ERROR:", err);
      setError(err.response?.data?.message || "Unable to load applicants");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [jobId]);

  const handleStatusUpdate = async (applicationId, status) => {
    try {
      console.log("Updating:", applicationId, status);

      await applicationService.updateStatus(applicationId, status);

      // instant UI update (better UX)
      setApplications((prev) =>
        prev.map((app) =>
          app.id === applicationId ? { ...app, status } : app
        )
      );
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      setError(err.response?.data?.message || "Unable to update application");
    }
  };

  const handleResumeDownload = async (resumeUrl) => {
    try {
      const response = await api.get(resumeUrl, { responseType: "blob" });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;

      // actual filename extract
      const filename = resumeUrl.split("/").pop();
      link.download = filename;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("DOWNLOAD ERROR:", err);
      setError(err.response?.data?.message || "Unable to download resume");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
          Applications
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-ink">
          {job?.title || "Applicant pipeline"}
        </h2>
      </div>

      {error ? (
        <div className="panel p-5 text-sm text-rose-700">{error}</div>
      ) : null}

      {loading ? (
        <div className="panel p-6 text-sm text-slate-500">
          Loading applications...
        </div>
      ) : (
        <div className="panel overflow-x-auto p-6">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Candidate</th>
                <th className="pb-3">Applied On</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Resume</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr key={application.id} className="border-t border-slate-100">
                  <td className="py-4">
                    <p className="font-semibold text-ink">
                      {application.candidateName}
                    </p>
                    <p className="text-slate-500">
                      {application.candidateEmail}
                    </p>
                  </td>

                  <td className="py-4 text-slate-500">
                    {new Date(application.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-4">
                    <StatusBadge status={application.status} />
                  </td>

                  <td className="py-4">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() =>
                        handleResumeDownload(application.resumeUrl)
                      }
                    >
                      Download
                    </button>
                  </td>

                  <td className="py-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() =>
                          handleStatusUpdate(application.id, "PENDING")
                        }
                      >
                        Pending
                      </button>

                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() =>
                          handleStatusUpdate(application.id, "SHORTLISTED")
                        }
                      >
                        Shortlist
                      </button>

                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() =>
                          handleStatusUpdate(application.id, "REJECTED")
                        }
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!applications.length ? (
            <p className="pt-4 text-sm text-slate-500">
              No applications submitted for this job yet.
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}

export default JobApplicationsPage;