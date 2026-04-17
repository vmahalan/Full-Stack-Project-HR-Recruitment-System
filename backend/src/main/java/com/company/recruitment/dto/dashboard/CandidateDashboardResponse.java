package com.company.recruitment.dto.dashboard;

import com.company.recruitment.dto.application.ApplicationResponse;
import com.company.recruitment.dto.interview.InterviewResponse;
import java.util.List;

public class CandidateDashboardResponse {

    private long appliedJobs;
    private long interviewsScheduled;
    private long shortlistedApplications;
    private List<ApplicationResponse> applications;
    private List<InterviewResponse> interviews;

    public CandidateDashboardResponse(
            long appliedJobs,
            long interviewsScheduled,
            long shortlistedApplications,
            List<ApplicationResponse> applications,
            List<InterviewResponse> interviews
    ) {
        this.appliedJobs = appliedJobs;
        this.interviewsScheduled = interviewsScheduled;
        this.shortlistedApplications = shortlistedApplications;
        this.applications = applications;
        this.interviews = interviews;
    }

    public long getAppliedJobs() {
        return appliedJobs;
    }

    public long getInterviewsScheduled() {
        return interviewsScheduled;
    }

    public long getShortlistedApplications() {
        return shortlistedApplications;
    }

    public List<ApplicationResponse> getApplications() {
        return applications;
    }

    public List<InterviewResponse> getInterviews() {
        return interviews;
    }
}
