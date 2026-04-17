import { useEffect, useState } from "react";
import SlotCalendar from "../components/SlotCalendar";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { applicationService } from "../services/applicationService";
import { interviewService } from "../services/interviewService";
import { jobService } from "../services/jobService";

function InterviewsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [slots, setSlots] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [slotForm, setSlotForm] = useState({ jobId: "", slotTime: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const shortlistedApplications = applications.filter(
    (application) => application.status === "SHORTLISTED" && !application.interviewScheduled
  );

  const selectedApplication = shortlistedApplications.find(
    (application) => application.id === Number(selectedApplicationId)
  );

  const loadHrData = async () => {
    const [jobsResponse, slotsResponse, interviewsResponse] = await Promise.all([
      jobService.list(),
      interviewService.getSlotsForHr(),
      interviewService.getHrInterviews()
    ]);
    setJobs(jobsResponse.data.filter((job) => job.createdById === user.userId));
    setSlots(slotsResponse.data);
    setInterviews(interviewsResponse.data);
  };

  const loadCandidateData = async () => {
    const [applicationsResponse, interviewsResponse] = await Promise.all([
      applicationService.getMine(),
      interviewService.getCandidateInterviews()
    ]);
    const applicationData = applicationsResponse.data;
    setApplications(applicationData);
    setInterviews(interviewsResponse.data);

    const firstAvailable = applicationData.find(
      (application) => application.status === "SHORTLISTED" && !application.interviewScheduled
    );
    setSelectedApplicationId(firstAvailable ? String(firstAvailable.id) : "");
  };

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      if (user.role === "HR") {
        await loadHrData();
      } else {
        await loadCandidateData();
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load interviews");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user.role]);

  useEffect(() => {
    const loadSlots = async () => {
      if (!selectedApplication) {
        setSlots([]);
        setSelectedSlotId(null);
        return;
      }
      try {
        const { data } = await interviewService.getSlotsForJob(selectedApplication.jobId);
        setSlots(data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load available slots");
      }
    };

    if (user.role === "CANDIDATE") {
      loadSlots();
    }
  }, [selectedApplication, user.role]);

  const handleSlotFormChange = (event) => {
    setSlotForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleCreateSlot = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await interviewService.createSlot(slotForm);
      setSlotForm({ jobId: "", slotTime: "" });
      await loadHrData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create interview slot");
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookInterview = async () => {
    if (!selectedApplication || !selectedSlotId) {
      setError("Select an application and an available slot");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await interviewService.bookInterview({
        applicationId: selectedApplication.id,
        slotId: selectedSlotId
      });
      setSelectedSlotId(null);
      await loadCandidateData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to schedule interview");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="panel p-6 text-sm text-slate-500">Loading interview data...</div>;
  }

  if (user.role === "HR") {
    return (
      <div className="space-y-6">
        {error ? <div className="panel p-5 text-sm text-rose-700">{error}</div> : null}
        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="panel p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Slot Management</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">Create interview slots</h2>
            <form className="mt-8 space-y-5" onSubmit={handleCreateSlot}>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="jobId">
                  Select job
                </label>
                <select
                  id="jobId"
                  name="jobId"
                  value={slotForm.jobId}
                  onChange={handleSlotFormChange}
                  className="field"
                  required
                >
                  <option value="">Choose a job</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="slotTime">
                  Date and time
                </label>
                <input
                  id="slotTime"
                  name="slotTime"
                  type="datetime-local"
                  value={slotForm.slotTime}
                  onChange={handleSlotFormChange}
                  className="field"
                  required
                />
              </div>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? "Creating..." : "Create Slot"}
              </button>
            </form>
          </div>
          <div className="panel p-8">
            <h3 className="text-2xl font-semibold text-ink">Existing Slots</h3>
            <div className="mt-6 space-y-4">
              {slots.map((slot) => (
                <div key={slot.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-ink">{slot.jobTitle}</p>
                      <p className="text-sm text-slate-500">
                        {new Date(slot.slotTime).toLocaleString([], {
                          dateStyle: "medium",
                          timeStyle: "short"
                        })}
                      </p>
                    </div>
                    <StatusBadge status={slot.booked ? "SCHEDULED" : "PENDING"} />
                  </div>
                </div>
              ))}
              {!slots.length ? <p className="text-sm text-slate-500">No slots created yet.</p> : null}
            </div>
          </div>
        </section>
        <section className="panel p-8">
          <h3 className="text-2xl font-semibold text-ink">Scheduled Interviews</h3>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate-500">
                <tr>
                  <th className="pb-3">Candidate</th>
                  <th className="pb-3">Job</th>
                  <th className="pb-3">Time</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {interviews.map((interview) => (
                  <tr key={interview.id} className="border-t border-slate-100">
                    <td className="py-4">
                      <p className="font-semibold text-ink">{interview.candidateName}</p>
                      <p className="text-slate-500">{interview.candidateEmail}</p>
                    </td>
                    <td className="py-4 text-slate-600">{interview.jobTitle}</td>
                    <td className="py-4 text-slate-500">
                      {new Date(interview.slotTime).toLocaleString([], {
                        dateStyle: "medium",
                        timeStyle: "short"
                      })}
                    </td>
                    <td className="py-4">
                      <StatusBadge status={interview.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!interviews.length ? <p className="pt-4 text-sm text-slate-500">No interviews booked yet.</p> : null}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error ? <div className="panel p-5 text-sm text-rose-700">{error}</div> : null}
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="panel p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Interview Scheduler</p>
          <h2 className="mt-2 text-3xl font-semibold text-ink">Select an available slot</h2>
          <div className="mt-8">
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="applicationId">
              Shortlisted application
            </label>
            <select
              id="applicationId"
              value={selectedApplicationId}
              onChange={(event) => setSelectedApplicationId(event.target.value)}
              className="field"
            >
              <option value="">Choose an application</option>
              {shortlistedApplications.map((application) => (
                <option key={application.id} value={application.id}>
                  {application.jobTitle}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-6">
            <SlotCalendar slots={slots} selectedSlotId={selectedSlotId} onSelect={setSelectedSlotId} />
          </div>
          <div className="mt-6">
            <button type="button" className="btn-primary" onClick={handleBookInterview} disabled={submitting}>
              {submitting ? "Scheduling..." : "Confirm Interview"}
            </button>
          </div>
        </div>
        <div className="panel p-8">
          <h3 className="text-2xl font-semibold text-ink">Your Interviews</h3>
          <div className="mt-6 space-y-4">
            {interviews.map((interview) => (
              <div key={interview.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{interview.jobTitle}</p>
                    <p className="text-sm text-slate-500">
                      {new Date(interview.slotTime).toLocaleString([], {
                        dateStyle: "medium",
                        timeStyle: "short"
                      })}
                    </p>
                  </div>
                  <StatusBadge status={interview.status} />
                </div>
              </div>
            ))}
            {!interviews.length ? <p className="text-sm text-slate-500">No interview has been scheduled yet.</p> : null}
          </div>
        </div>
      </section>
    </div>
  );
}

export default InterviewsPage;
