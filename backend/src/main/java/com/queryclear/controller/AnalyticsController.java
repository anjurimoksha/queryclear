package com.queryclear.controller;

import com.queryclear.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*")
public class AnalyticsController {
    
    @Autowired
    private AnalyticsService analyticsService;
    
    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<Map<String, Object>> getTeacherDashboard() {
        Map<String, Object> analytics = analyticsService.getTeacherDashboardAnalytics();
        return ResponseEntity.ok(analytics);
    }
    
    @GetMapping("/trends")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<Map<String, Object>> getQueryTrends() {
        Map<String, Object> trends = analyticsService.getQueryTrends();
        return ResponseEntity.ok(trends);
    }
}
