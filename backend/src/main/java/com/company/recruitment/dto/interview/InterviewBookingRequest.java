package com.company.recruitment.dto.interview;

import jakarta.validation.constraints.NotNull;

public class InterviewBookingRequest {

    @NotNull
    private Long applicationId;

    @NotNull
    private Long slotId;

    public Long getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }

    public Long getSlotId() {
        return slotId;
    }

    public void setSlotId(Long slotId) {
        this.slotId = slotId;
    }
}
