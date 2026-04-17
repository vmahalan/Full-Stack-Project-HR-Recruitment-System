package com.company.recruitment.service;

import com.company.recruitment.dto.application.ApplicationResponse;
import com.company.recruitment.dto.dashboard.CandidateDashboardResponse;
import com.company.recruitment.dto.dashboard.HrDashboardResponse;
import com.company.recruitment.dto.interview.InterviewResponse;
import com.company.recruitment.model.ApplicationStatus;
import com.company.recruitment.model.User;
import com.company.recruitment.repository.InterviewRepository;
import com.company.recruitment.repository.JobApplicationRepository;
import com.company.recruitment.repository.JobRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;
    private final InterviewRepository interviewRepository;
    private final ApplicationService applicationService;
    private final InterviewService interviewService;

    public DashboardService(
            JobRepository jobRepository,
            JobApplicationRepository applicationRepository,
            InterviewRepository interviewRepository,
            ApplicationService applicationService,
            InterviewService interviewService
    ) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.interviewRepository = interviewRepository;
        this.applicationService = applicationService;
        this.interviewService = interviewService;
    }

    public HrDashboardResponse getHrDashboard(User hrUser) {
        List<ApplicationResponse> recentApplications = applicationRepository.findAll().stream()
                .filter(application -> application.getJob().getCreatedBy().getId().equals(hrUser.getId()))
                .sorted((left, right) -> right.getCreatedAt().compareTo(left.getCreatedAt()))
                .limit(5)
                .map(applicationService::mapToResponse)
                .toList();

        List<InterviewResponse> upcomingInterviews = interviewService.getInterviewsForHr(hrUser).stream()
                .limit(5)
                .toList();

        return new HrDashboardResponse(
                jobRepository.countByCreatedById(hrUser.getId()),
                applicationRepository.countByJobCreatedById(hrUser.getId()),
                interviewRepository.countByApplicationJobCreatedById(hrUser.getId()),
                recentApplications,
                upcomingInterviews
        );
    }

    public CandidateDashboardResponse getCandidateDashboard(User candidate) {
        List<ApplicationResponse> applications = applicationService.getApplicationsForCandidate(candidate);
        List<InterviewResponse> interviews = interviewService.getInterviewsForCandidate(candidate);

        return new CandidateDashboardResponse(
                applicationRepository.countByCandidateId(candidate.getId()),
                interviewRepository.countByApplicationCandidateId(candidate.getId()),
                applicationRepository.countByCandidateIdAndStatus(candidate.getId(), ApplicationStatus.SHORTLISTED),
                applications,
                interviews
        );
    }
}
