import { Link } from "react-router-dom";

function JobCard({ job, isHr, hasApplied, onDelete }) {
  return (
    <article className="panel flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Position</p>
          <h3 className="mt-2 text-2xl font-semibold text-ink">{job.title}</h3>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {job.createdByName}
        </span>
      </div>
      <p className="mt-4 flex-1 whitespace-pre-line text-sm leading-7 text-slate-600">{job.description}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {isHr ? (
          <>
            <Link className="btn-primary" to={`/jobs/${job.id}/edit`}>
              Edit Job
            </Link>
            <Link className="btn-secondary" to={`/jobs/${job.id}/applications`}>
              View Applicants
            </Link>
            <button type="button" className="btn-secondary" onClick={() => onDelete(job.id)}>
              Delete
            </button>
          </>
        ) : (
          <Link
            className={`btn-primary ${hasApplied ? "pointer-events-none opacity-60" : ""}`}
            to={hasApplied ? "#" : `/jobs/${job.id}/apply`}
          >
            {hasApplied ? "Applied" : "Apply"}
          </Link>
        )}
      </div>
    </article>
  );
}

export default JobCard;
