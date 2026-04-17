package com.company.recruitment.dto.application;

import com.company.recruitment.model.ApplicationStatus;
import java.time.LocalDateTime;

public class ApplicationResponse {

    private Long id;
    private Long candidateId;
    private String candidateName;
    private String candidateEmail;
    private Long jobId;
    private String jobTitle;
    private ApplicationStatus status;
    private String resumeUrl;
    private LocalDateTime createdAt;
    private boolean interviewScheduled;

    public ApplicationResponse(
            Long id,
            Long candidateId,
            String candidateName,
            String candidateEmail,
            Long jobId,
            String jobTitle,
            ApplicationStatus status,
            String resumeUrl,
            LocalDateTime createdAt,
            boolean interviewScheduled
    ) {
        this.id = id;
        this.candidateId = candidateId;
        this.candidateName = candidateName;
        this.candidateEmail = candidateEmail;
        this.jobId = jobId;
        this.jobTitle = jobTitle;
        this.status = status;
        this.resumeUrl = resumeUrl;
        this.createdAt = createdAt;
        this.interviewScheduled = interviewScheduled;
    }

    public Long getId() {
        return id;
    }

    public Long getCandidateId() {
        return candidateId;
    }

    public String getCandidateName() {
        return candidateName;
    }

    public String getCandidateEmail() {
        return candidateEmail;
    }

    public Long getJobId() {
        return jobId;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public ApplicationStatus getStatus() {
        return status;
    }

    public String getResumeUrl() {
        return resumeUrl;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public boolean isInterviewScheduled() {
        return interviewScheduled;
    }
}
