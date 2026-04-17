import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import { useAuth } from "../context/AuthContext";
import { applicationService } from "../services/applicationService";
import { jobService } from "../services/jobService";

function JobsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [jobsResponse, applicationsResponse] = await Promise.all([
        jobService.list(),
        user.role === "CANDIDATE" ? applicationService.getMine() : Promise.resolve({ data: [] })
      ]);
      setJobs(jobsResponse.data);
      setApplications(applicationsResponse.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user.role]);

  const handleDelete = async (jobId) => {
    if (!window.confirm("Delete this job posting?")) {
      return;
    }
    try {
      await jobService.remove(jobId);
      await loadData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete job");
    }
  };

  const visibleJobs =
    user.role === "HR" ? jobs.filter((job) => job.createdById === user.userId) : jobs;

  const appliedJobIds = new Set(applications.map((application) => application.jobId));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Jobs</p>
          <h2 className="mt-2 text-3xl font-semibold text-ink">
            {user.role === "HR" ? "Manage job openings" : "Available opportunities"}
          </h2>
        </div>
        {user.role === "HR" ? (
          <Link className="btn-primary" to="/jobs/new">
            Create Job
          </Link>
        ) : null}
      </div>

      {error ? <div className="panel p-5 text-sm text-rose-700">{error}</div> : null}
      {loading ? <div className="panel p-6 text-sm text-slate-500">Loading jobs...</div> : null}

      {!loading ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {visibleJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isHr={user.role === "HR"}
              hasApplied={appliedJobIds.has(job.id)}
              onDelete={handleDelete}
            />
          ))}
          {!visibleJobs.length ? <div className="panel p-6 text-sm text-slate-500">No job postings available.</div> : null}
        </div>
      ) : null}
    </div>
  );
}

export default JobsPage;
