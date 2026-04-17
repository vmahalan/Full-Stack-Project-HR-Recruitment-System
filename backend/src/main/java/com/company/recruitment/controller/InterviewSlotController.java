package com.company.recruitment.controller;

import com.company.recruitment.dto.slot.InterviewSlotRequest;
import com.company.recruitment.dto.slot.InterviewSlotResponse;
import com.company.recruitment.model.User;
import com.company.recruitment.service.InterviewSlotService;
import com.company.recruitment.service.UserService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/slots")
public class InterviewSlotController {

    private final InterviewSlotService interviewSlotService;
    private final UserService userService;

    public InterviewSlotController(InterviewSlotService interviewSlotService, UserService userService) {
        this.interviewSlotService = interviewSlotService;
        this.userService = userService;
    }

    @PostMapping
    @PreAuthorize("hasRole('HR')")
    public ResponseEntity<InterviewSlotResponse> createSlot(
            @Valid @RequestBody InterviewSlotRequest request,
            Authentication authentication
    ) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.status(HttpStatus.CREATED).body(interviewSlotService.createSlot(request, currentUser));
    }

    @GetMapping("/jobs/{jobId}")
    public ResponseEntity<List<InterviewSlotResponse>> getSlotsForJob(@PathVariable Long jobId) {
        return ResponseEntity.ok(interviewSlotService.getSlotsForJob(jobId));
    }

    @GetMapping("/hr")
    @PreAuthorize("hasRole('HR')")
    public ResponseEntity<List<InterviewSlotResponse>> getSlotsForHr(Authentication authentication) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(interviewSlotService.getSlotsForHr(currentUser));
    }
}
