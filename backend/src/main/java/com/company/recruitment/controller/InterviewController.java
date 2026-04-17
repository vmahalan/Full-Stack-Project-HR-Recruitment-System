package com.company.recruitment.controller;

import com.company.recruitment.dto.interview.InterviewBookingRequest;
import com.company.recruitment.dto.interview.InterviewResponse;
import com.company.recruitment.model.User;
import com.company.recruitment.service.InterviewService;
import com.company.recruitment.service.UserService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/interviews")
public class InterviewController {

    private final InterviewService interviewService;
    private final UserService userService;

    public InterviewController(InterviewService interviewService, UserService userService) {
        this.interviewService = interviewService;
        this.userService = userService;
    }

    @PostMapping("/book")
    @PreAuthorize("hasRole('CANDIDATE')")
    public ResponseEntity<InterviewResponse> bookInterview(
            @Valid @RequestBody InterviewBookingRequest request,
            Authentication authentication
    ) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.status(HttpStatus.CREATED).body(interviewService.bookInterview(request, currentUser));
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('CANDIDATE')")
    public ResponseEntity<List<InterviewResponse>> getMyInterviews(Authentication authentication) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(interviewService.getInterviewsForCandidate(currentUser));
    }

    @GetMapping("/hr")
    @PreAuthorize("hasRole('HR')")
    public ResponseEntity<List<InterviewResponse>> getHrInterviews(Authentication authentication) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(interviewService.getInterviewsForHr(currentUser));
    }
}
