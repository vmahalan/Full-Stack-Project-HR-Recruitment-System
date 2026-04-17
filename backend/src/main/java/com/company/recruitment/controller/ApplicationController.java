package com.company.recruitment.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.company.recruitment.dto.application.ApplicationResponse;
import com.company.recruitment.dto.application.ApplicationStatusUpdateRequest;
import com.company.recruitment.model.User;
import com.company.recruitment.service.ApplicationService;
import com.company.recruitment.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/applications")
public class ApplicationController {

    private final ApplicationService applicationService;
    private final UserService userService;

    public ApplicationController(ApplicationService applicationService, UserService userService) {
        this.applicationService = applicationService;
        this.userService = userService;
    }

    @PostMapping(value = "/jobs/{jobId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('CANDIDATE')")
    public ResponseEntity<ApplicationResponse> applyToJob(
            @PathVariable Long jobId,
            @RequestPart("resume") MultipartFile resume,
            Authentication authentication
    ) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.status(HttpStatus.CREATED).body(applicationService.applyToJob(jobId, resume, currentUser));
    }

    @GetMapping("/jobs/{jobId}")
    @PreAuthorize("hasRole('HR')")
    public ResponseEntity<List<ApplicationResponse>> getApplicationsForJob(
            @PathVariable Long jobId,
            Authentication authentication
    ) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(applicationService.getApplicationsForJob(jobId, currentUser));
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('CANDIDATE')")
    public ResponseEntity<List<ApplicationResponse>> getMyApplications(Authentication authentication) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(applicationService.getApplicationsForCandidate(currentUser));
    }

    @PatchMapping("/{applicationId}/status")
    @PreAuthorize("hasRole('HR')")
    public ResponseEntity<ApplicationResponse> updateStatus(
            @PathVariable Long applicationId,
            @Valid @RequestBody ApplicationStatusUpdateRequest request,
            Authentication authentication
    ) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(applicationService.updateStatus(applicationId, request.getStatus(), currentUser));
    }
}
