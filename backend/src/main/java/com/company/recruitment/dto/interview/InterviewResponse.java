package com.company.recruitment.dto.interview;

import com.company.recruitment.model.InterviewStatus;
import java.time.LocalDateTime;

public class InterviewResponse {

    private Long id;
    private Long applicationId;
    private Long slotId;
    private Long jobId;
    private String jobTitle;
    private String candidateName;
    private String candidateEmail;
    private LocalDateTime slotTime;
    private InterviewStatus status;

    public InterviewResponse(
            Long id,
            Long applicationId,
            Long slotId,
            Long jobId,
            String jobTitle,
            String candidateName,
            String candidateEmail,
            LocalDateTime slotTime,
            InterviewStatus status
    ) {
        this.id = id;
        this.applicationId = applicationId;
        this.slotId = slotId;
        this.jobId = jobId;
        this.jobTitle = jobTitle;
        this.candidateName = candidateName;
        this.candidateEmail = candidateEmail;
        this.slotTime = slotTime;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public Long getSlotId() {
        return slotId;
    }

    public Long getJobId() {
        return jobId;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public String getCandidateName() {
        return candidateName;
    }

    public String getCandidateEmail() {
        return candidateEmail;
    }

    public LocalDateTime getSlotTime() {
        return slotTime;
    }

    public InterviewStatus getStatus() {
        return status;
    }
}
