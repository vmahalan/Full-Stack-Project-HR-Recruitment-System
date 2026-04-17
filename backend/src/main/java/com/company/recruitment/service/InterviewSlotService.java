package com.company.recruitment.service;

import com.company.recruitment.dto.slot.InterviewSlotRequest;
import com.company.recruitment.dto.slot.InterviewSlotResponse;
import com.company.recruitment.exception.BadRequestException;
import com.company.recruitment.exception.ResourceNotFoundException;
import com.company.recruitment.model.InterviewSlot;
import com.company.recruitment.model.Job;
import com.company.recruitment.model.User;
import com.company.recruitment.repository.InterviewSlotRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class InterviewSlotService {

    private final InterviewSlotRepository interviewSlotRepository;
    private final JobService jobService;

    public InterviewSlotService(InterviewSlotRepository interviewSlotRepository, JobService jobService) {
        this.interviewSlotRepository = interviewSlotRepository;
        this.jobService = jobService;
    }

    public InterviewSlotResponse createSlot(InterviewSlotRequest request, User hrUser) {
        Job job = jobService.getJobEntity(request.getJobId());
        if (!job.getCreatedBy().getId().equals(hrUser.getId())) {
            throw new ResourceNotFoundException("Job not found");
        }
        if (interviewSlotRepository.existsByJobIdAndSlotTime(job.getId(), request.getSlotTime())) {
            throw new BadRequestException("A slot already exists for the selected date and time");
        }

        InterviewSlot slot = new InterviewSlot();
        slot.setJob(job);
        slot.setSlotTime(request.getSlotTime());
        slot.setBooked(false);
        return mapToResponse(interviewSlotRepository.save(slot));
    }

    public List<InterviewSlotResponse> getSlotsForJob(Long jobId) {
        jobService.getJobEntity(jobId);
        return interviewSlotRepository.findAllByJobIdOrderBySlotTimeAsc(jobId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<InterviewSlotResponse> getSlotsForHr(User hrUser) {
        return interviewSlotRepository.findAllByJobCreatedByIdOrderBySlotTimeAsc(hrUser.getId()).stream()
                .map(this::mapToResponse)
                .toList();
    }

    public InterviewSlot getSlotEntity(Long slotId) {
        return interviewSlotRepository.findById(slotId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview slot not found"));
    }

    public InterviewSlotResponse mapToResponse(InterviewSlot slot) {
        return new InterviewSlotResponse(
                slot.getId(),
                slot.getJob().getId(),
                slot.getJob().getTitle(),
                slot.getSlotTime(),
                slot.isBooked()
        );
    }
}
