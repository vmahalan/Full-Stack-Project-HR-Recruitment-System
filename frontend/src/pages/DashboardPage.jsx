import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { interviewService } from "../services/interviewService";

function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError("");
      try {
        const response =
          user.role === "HR"
            ? await interviewService.getHrDashboard()
            : await interviewService.getCandidateDashboard();
        setData(response.data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [user.role]);

  if (loading) {
    return <div className="panel p-8 text-sm text-slate-500">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="panel p-8 text-sm text-rose-700">{error}</div>;
  }

  if (user.role === "HR") {
    return (
      <div className="space-y-6">
        <section className="grid gap-4 md:grid-cols-3">
          <StatCard label="Open Jobs" value={data.totalJobs} />
          <StatCard label="Applicants" value={data.totalApplicants} tone="bg-emerald-50" />
          <StatCard label="Scheduled Interviews" value={data.scheduledInterviews} tone="bg-amber-50" />
        </section>
        <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="panel p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-ink">Recent Applications</h2>
              <p className="text-sm text-slate-500">Latest submissions across your jobs</p>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="text-slate-500">
                  <tr>
                    <th className="pb-3">Candidate</th>
                    <th className="pb-3">Job</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Applied</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentApplications.map((application) => (
                    <tr key={application.id} className="border-t border-slate-100">
                      <td className="py-4">
                        <p className="font-semibold text-ink">{application.candidateName}</p>
                        <p className="text-slate-500">{application.candidateEmail}</p>
                      </td>
                      <td className="py-4 text-slate-600">{application.jobTitle}</td>
                      <td className="py-4">
                        <StatusBadge status={application.status} />
                      </td>
                      <td className="py-4 text-slate-500">
                        {new Date(application.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!data.recentApplications.length ? (
                <p className="py-6 text-sm text-slate-500">No applications received yet.</p>
              ) : null}
            </div>
          </div>
          <div className="panel p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-ink">Upcoming Interviews</h2>
            </div>
            <div className="mt-6 space-y-4">
              {data.upcomingInterviews.map((interview) => (
                <div key={interview.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="font-semibold text-ink">{interview.candidateName}</p>
                  <p className="mt-1 text-sm text-slate-600">{interview.jobTitle}</p>
                  <p className="mt-2 text-sm text-slate-500">
                    {new Date(interview.slotTime).toLocaleString([], {
                      dateStyle: "medium",
                      timeStyle: "short"
                    })}
                  </p>
                </div>
              ))}
              {!data.upcomingInterviews.length ? (
                <p className="text-sm text-slate-500">No interviews have been scheduled yet.</p>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Applied Jobs" value={data.appliedJobs} />
        <StatCard label="Scheduled Interviews" value={data.interviewsScheduled} tone="bg-emerald-50" />
        <StatCard label="Shortlisted" value={data.shortlistedApplications} tone="bg-amber-50" />
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="panel p-6">
          <h2 className="text-xl font-semibold text-ink">Applications</h2>
          <div className="mt-6 space-y-4">
            {data.applications.map((application) => (
              <div key={application.id} className="rounded-2xl border border-slate-100 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{application.jobTitle}</p>
                    <p className="text-sm text-slate-500">
                      Submitted on {new Date(application.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <StatusBadge status={application.status} />
                </div>
              </div>
            ))}
            {!data.applications.length ? <p className="text-sm text-slate-500">You have not applied to any jobs yet.</p> : null}
          </div>
        </div>
        <div className="panel p-6">
          <h2 className="text-xl font-semibold text-ink">Scheduled Interviews</h2>
          <div className="mt-6 space-y-4">
            {data.interviews.map((interview) => (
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
            {!data.interviews.length ? <p className="text-sm text-slate-500">No interviews scheduled yet.</p> : null}
          </div>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
