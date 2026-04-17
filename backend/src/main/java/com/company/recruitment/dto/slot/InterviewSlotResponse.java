package com.company.recruitment.dto.slot;

import java.time.LocalDateTime;

public class InterviewSlotResponse {

    private Long id;
    private Long jobId;
    private String jobTitle;
    private LocalDateTime slotTime;
    private boolean booked;

    public InterviewSlotResponse(Long id, Long jobId, String jobTitle, LocalDateTime slotTime, boolean booked) {
        this.id = id;
        this.jobId = jobId;
        this.jobTitle = jobTitle;
        this.slotTime = slotTime;
        this.booked = booked;
    }

    public Long getId() {
        return id;
    }

    public Long getJobId() {
        return jobId;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public LocalDateTime getSlotTime() {
        return slotTime;
    }

    public boolean isBooked() {
        return booked;
    }
}
