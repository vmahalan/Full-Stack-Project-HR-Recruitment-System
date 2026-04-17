import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { applicationService } from "../services/applicationService";
import { jobService } from "../services/jobService";

function ApplyPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJob = async () => {
      try {
        const { data } = await jobService.getById(jobId);
        setJob(data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load job details");
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [jobId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!resume) {
      setError("Please upload your resume");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("jobId", jobId);
      await applicationService.apply(jobId, formData);
      navigate("/jobs");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to submit application");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="panel p-6 text-sm text-slate-500">Loading job details...</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <section className="panel p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Application Form</p>
        <h2 className="mt-2 text-3xl font-semibold text-ink">{job?.title}</h2>
        <p className="mt-6 whitespace-pre-line text-sm leading-7 text-slate-600">{job?.description}</p>
      </section>
      <section className="panel p-8">
        <h3 className="text-2xl font-semibold text-ink">Submit your resume</h3>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="resume">
              Resume file
            </label>
            <input
              id="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResume(e.target.files[0])}
              className="field file:mr-4 file:rounded-xl file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            />
          </div>
          {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate("/jobs")}>
              Cancel
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ApplyPage;
