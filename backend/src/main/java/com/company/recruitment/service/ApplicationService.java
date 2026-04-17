package com.company.recruitment.service;

import com.company.recruitment.dto.application.ApplicationResponse;
import com.company.recruitment.exception.BadRequestException;
import com.company.recruitment.exception.ResourceNotFoundException;
import com.company.recruitment.model.ApplicationStatus;
import com.company.recruitment.model.Job;
import com.company.recruitment.model.JobApplication;
import com.company.recruitment.model.User;
import com.company.recruitment.repository.InterviewRepository;
import com.company.recruitment.repository.JobApplicationRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final JobService jobService;
    private final FileStorageService fileStorageService;
    private final EmailNotificationService emailNotificationService;
    private final InterviewRepository interviewRepository;

    public ApplicationService(
            JobApplicationRepository applicationRepository,
            JobService jobService,
            FileStorageService fileStorageService,
            EmailNotificationService emailNotificationService,
            InterviewRepository interviewRepository
    ) {
        this.applicationRepository = applicationRepository;
        this.jobService = jobService;
        this.fileStorageService = fileStorageService;
        this.emailNotificationService = emailNotificationService;
        this.interviewRepository = interviewRepository;
    }

    public ApplicationResponse applyToJob(Long jobId, MultipartFile resume, User candidate) {
        Job job = jobService.getJobEntity(jobId);
        applicationRepository.findByCandidateIdAndJobId(candidate.getId(), jobId)
                .ifPresent(existing -> {
                    throw new BadRequestException("You have already applied to this job");
                });

        JobApplication application = new JobApplication();
        application.setCandidate(candidate);
        application.setJob(job);
        application.setStatus(ApplicationStatus.PENDING);
        application.setResumeUrl("/files/" + fileStorageService.storeResume(resume));

        JobApplication savedApplication = applicationRepository.save(application);
        emailNotificationService.sendApplicationSubmitted(savedApplication);
        return mapToResponse(savedApplication);
    }

    public List<ApplicationResponse> getApplicationsForJob(Long jobId, User hrUser) {
        Job job = jobService.getJobEntity(jobId);
        if (!job.getCreatedBy().getId().equals(hrUser.getId())) {
            throw new ResourceNotFoundException("Job not found");
        }
        return applicationRepository.findAllByJobIdOrderByCreatedAtDesc(jobId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<ApplicationResponse> getApplicationsForCandidate(User candidate) {
        return applicationRepository.findAllByCandidateIdOrderByCreatedAtDesc(candidate.getId()).stream()
                .map(this::mapToResponse)
                .toList();
    }

public ApplicationResponse updateStatus(Long applicationId, ApplicationStatus status, User hrUser) {
    JobApplication application = getApplicationEntity(applicationId);

    if (!application.getJob().getCreatedBy().getId().equals(hrUser.getId())) {
        throw new ResourceNotFoundException("Application not found");
    }

    application.setStatus(status);
    JobApplication savedApplication = applicationRepository.save(application);

    // 🔥 YE LINE ADD KAR
    emailNotificationService.sendStatusUpdate(savedApplication);

    return mapToResponse(savedApplication);
}

    public JobApplication getApplicationEntity(Long applicationId) {
        return applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));
    }

    public ApplicationResponse mapToResponse(JobApplication application) {
        boolean interviewScheduled = interviewRepository.findByApplicationId(application.getId()).isPresent();
        return new ApplicationResponse(
                application.getId(),
                application.getCandidate().getId(),
                application.getCandidate().getName(),
                application.getCandidate().getEmail(),
                application.getJob().getId(),
                application.getJob().getTitle(),
                application.getStatus(),
                application.getResumeUrl(),
                application.getCreatedAt(),
                interviewScheduled
        );
    }
}
