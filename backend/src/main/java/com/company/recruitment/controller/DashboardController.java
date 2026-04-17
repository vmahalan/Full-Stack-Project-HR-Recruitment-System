package com.company.recruitment.controller;

import com.company.recruitment.dto.dashboard.CandidateDashboardResponse;
import com.company.recruitment.dto.dashboard.HrDashboardResponse;
import com.company.recruitment.model.User;
import com.company.recruitment.service.DashboardService;
import com.company.recruitment.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;
    private final UserService userService;

    public DashboardController(DashboardService dashboardService, UserService userService) {
        this.dashboardService = dashboardService;
        this.userService = userService;
    }

    @GetMapping("/hr")
    @PreAuthorize("hasRole('HR')")
    public ResponseEntity<HrDashboardResponse> getHrDashboard(Authentication authentication) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(dashboardService.getHrDashboard(currentUser));
    }

    @GetMapping("/candidate")
    @PreAuthorize("hasRole('CANDIDATE')")
    public ResponseEntity<CandidateDashboardResponse> getCandidateDashboard(Authentication authentication) {
        User currentUser = userService.getCurrentUser(authentication);
        return ResponseEntity.ok(dashboardService.getCandidateDashboard(currentUser));
    }
}
