import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { jobService } from "../services/jobService";

function JobFormPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(Boolean(jobId));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJob = async () => {
      if (!jobId) {
        return;
      }
      try {
        const { data } = await jobService.getById(jobId);
        setForm({ title: data.title, description: data.description });
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load job");
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [jobId]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (jobId) {
        await jobService.update(jobId, form);
      } else {
        await jobService.create(form);
      }
      navigate("/jobs");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save job");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="panel p-6 text-sm text-slate-500">Loading job details...</div>;
  }

  return (
    <div className="panel mx-auto max-w-4xl p-8">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Job Form</p>
      <h2 className="mt-2 text-3xl font-semibold text-ink">{jobId ? "Update job" : "Create new job"}</h2>
      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="title">
            Job title
          </label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="field"
            placeholder="Senior Java Developer"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="field min-h-56"
            placeholder="Outline responsibilities, qualifications, and process details."
            required
          />
        </div>
        {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save Job"}
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate("/jobs")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default JobFormPage;
