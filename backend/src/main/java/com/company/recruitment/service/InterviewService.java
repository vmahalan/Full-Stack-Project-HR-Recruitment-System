package com.company.recruitment.service;

import com.company.recruitment.dto.interview.InterviewBookingRequest;
import com.company.recruitment.dto.interview.InterviewResponse;
import com.company.recruitment.exception.BadRequestException;
import com.company.recruitment.exception.ResourceNotFoundException;
import com.company.recruitment.model.ApplicationStatus;
import com.company.recruitment.model.Interview;
import com.company.recruitment.model.InterviewSlot;
import com.company.recruitment.model.JobApplication;
import com.company.recruitment.model.User;
import com.company.recruitment.repository.InterviewRepository;
import com.company.recruitment.repository.InterviewSlotRepository;
import jakarta.transaction.Transactional;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final InterviewSlotRepository interviewSlotRepository;
    private final ApplicationService applicationService;
    private final EmailNotificationService emailNotificationService;

    public InterviewService(
            InterviewRepository interviewRepository,
            InterviewSlotRepository interviewSlotRepository,
            ApplicationService applicationService,
            EmailNotificationService emailNotificationService
    ) {
        this.interviewRepository = interviewRepository;
        this.interviewSlotRepository = interviewSlotRepository;
        this.applicationService = applicationService;
        this.emailNotificationService = emailNotificationService;
    }

    @Transactional
    public InterviewResponse bookInterview(InterviewBookingRequest request, User candidate) {
        JobApplication application = applicationService.getApplicationEntity(request.getApplicationId());
        if (!application.getCandidate().getId().equals(candidate.getId())) {
            throw new ResourceNotFoundException("Application not found");
        }
        if (application.getStatus() != ApplicationStatus.SHORTLISTED) {
            throw new BadRequestException("Only shortlisted applications can schedule interviews");
        }
        if (interviewRepository.findByApplicationId(application.getId()).isPresent()) {
            throw new BadRequestException("Interview has already been scheduled for this application");
        }

        InterviewSlot slot = interviewSlotRepository.findById(request.getSlotId())
                .orElseThrow(() -> new ResourceNotFoundException("Interview slot not found"));
        if (!slot.getJob().getId().equals(application.getJob().getId())) {
            throw new BadRequestException("Selected slot does not belong to this job");
        }
        if (slot.isBooked()) {
            throw new BadRequestException("Selected slot has already been booked");
        }

        slot.setBooked(true);
        interviewSlotRepository.save(slot);

        Interview interview = new Interview();
        interview.setApplication(application);
        interview.setSlot(slot);
        Interview savedInterview = interviewRepository.save(interview);
        emailNotificationService.sendInterviewScheduled(application, slot.getSlotTime());
        return mapToResponse(savedInterview);
    }

    public List<InterviewResponse> getInterviewsForCandidate(User candidate) {
        return interviewRepository.findAllByApplicationCandidateIdOrderBySlotSlotTimeAsc(candidate.getId()).stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<InterviewResponse> getInterviewsForHr(User hrUser) {
        return interviewRepository.findAllByApplicationJobCreatedByIdOrderBySlotSlotTimeAsc(hrUser.getId()).stream()
                .map(this::mapToResponse)
                .toList();
    }

    public InterviewResponse mapToResponse(Interview interview) {
        return new InterviewResponse(
                interview.getId(),
                interview.getApplication().getId(),
                interview.getSlot().getId(),
                interview.getApplication().getJob().getId(),
                interview.getApplication().getJob().getTitle(),
                interview.getApplication().getCandidate().getName(),
                interview.getApplication().getCandidate().getEmail(),
                interview.getSlot().getSlotTime(),
                interview.getStatus()
        );
    }
}
