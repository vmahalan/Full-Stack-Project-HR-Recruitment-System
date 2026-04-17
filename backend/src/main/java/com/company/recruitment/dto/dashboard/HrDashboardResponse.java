package com.company.recruitment.dto.dashboard;

import com.company.recruitment.dto.application.ApplicationResponse;
import com.company.recruitment.dto.interview.InterviewResponse;
import java.util.List;

public class HrDashboardResponse {

    private long totalJobs;
    private long totalApplicants;
    private long scheduledInterviews;
    private List<ApplicationResponse> recentApplications;
    private List<InterviewResponse> upcomingInterviews;

    public HrDashboardResponse(
            long totalJobs,
            long totalApplicants,
            long scheduledInterviews,
            List<ApplicationResponse> recentApplications,
            List<InterviewResponse> upcomingInterviews
    ) {
        this.totalJobs = totalJobs;
        this.totalApplicants = totalApplicants;
        this.scheduledInterviews = scheduledInterviews;
        this.recentApplications = recentApplications;
        this.upcomingInterviews = upcomingInterviews;
    }

    public long getTotalJobs() {
        return totalJobs;
    }

    public long getTotalApplicants() {
        return totalApplicants;
    }

    public long getScheduledInterviews() {
        return scheduledInterviews;
    }

    public List<ApplicationResponse> getRecentApplications() {
        return recentApplications;
    }

    public List<InterviewResponse> getUpcomingInterviews() {
        return upcomingInterviews;
    }
}
