package com.jobportal.controller;

import com.jobportal.dto.ApplicationDto;
import com.jobportal.entity.Application;
import com.jobportal.entity.User;
import com.jobportal.service.ApplicationService;
import com.jobportal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {
    
    @Autowired
    private ApplicationService applicationService;
    
    @Autowired
    private UserService userService;
    
    // Candidate endpoints
    @PostMapping("/candidate/apply")
    public ResponseEntity<?> applyForJob(@RequestParam Long jobId, 
                                         @RequestParam(required = false) String coverLetter,
                                         Authentication authentication) {
        try {
            String email = authentication.getName();
            User candidate = userService.findByEmail(email).orElseThrow();
            
            ApplicationDto application = applicationService.applyForJob(jobId, candidate.getId(), coverLetter);
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/candidate/my-applications")
    public ResponseEntity<List<ApplicationDto>> getMyApplications(Authentication authentication) {
        String email = authentication.getName();
        User candidate = userService.findByEmail(email).orElseThrow();
        
        return ResponseEntity.ok(applicationService.getApplicationsByCandidate(candidate.getId()));
    }
    
    @DeleteMapping("/candidate/{id}")
    public ResponseEntity<?> deleteApplication(@PathVariable Long id, Authentication authentication) {
        try {
            String email = authentication.getName();
            User candidate = userService.findByEmail(email).orElseThrow();
            
            applicationService.deleteApplication(id, candidate.getId());
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Employer endpoints
    @GetMapping("/employer/received")
    public ResponseEntity<List<ApplicationDto>> getReceivedApplications(Authentication authentication) {
        String email = authentication.getName();
        User employer = userService.findByEmail(email).orElseThrow();
        
        return ResponseEntity.ok(applicationService.getApplicationsByEmployer(employer.getId()));
    }
    
    @GetMapping("/employer/job/{jobId}")
    public ResponseEntity<List<ApplicationDto>> getApplicationsForJob(@PathVariable Long jobId) {
        return ResponseEntity.ok(applicationService.getApplicationsByJob(jobId));
    }
    
    @PutMapping("/employer/{id}/status")
    public ResponseEntity<?> updateApplicationStatus(@PathVariable Long id, 
                                                     @RequestParam Application.ApplicationStatus status,
                                                     Authentication authentication) {
        try {
            String email = authentication.getName();
            User employer = userService.findByEmail(email).orElseThrow();
            
            ApplicationDto updatedApplication = applicationService.updateApplicationStatus(id, status, employer.getId());
            return ResponseEntity.ok(updatedApplication);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Admin endpoints
    @GetMapping("/admin/all")
    public ResponseEntity<List<ApplicationDto>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }
    
    @GetMapping("/admin/{id}")
    public ResponseEntity<ApplicationDto> getApplicationById(@PathVariable Long id) {
        return applicationService.getApplicationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/admin/stats")
    public ResponseEntity<?> getApplicationStats() {
        return ResponseEntity.ok(new ApplicationStats(
            applicationService.getApplicationsCountByStatus(Application.ApplicationStatus.PENDING),
            applicationService.getApplicationsCountByStatus(Application.ApplicationStatus.REVIEWED),
            applicationService.getApplicationsCountByStatus(Application.ApplicationStatus.INTERVIEWED),
            applicationService.getApplicationsCountByStatus(Application.ApplicationStatus.ACCEPTED),
            applicationService.getApplicationsCountByStatus(Application.ApplicationStatus.REJECTED)
        ));
    }
    
    private static class ApplicationStats {
        private final long pending;
        private final long reviewed;
        private final long interviewed;
        private final long accepted;
        private final long rejected;
        
        public ApplicationStats(long pending, long reviewed, long interviewed, long accepted, long rejected) {
            this.pending = pending;
            this.reviewed = reviewed;
            this.interviewed = interviewed;
            this.accepted = accepted;
            this.rejected = rejected;
        }
        
        public long getPending() { return pending; }
        public long getReviewed() { return reviewed; }
        public long getInterviewed() { return interviewed; }
        public long getAccepted() { return accepted; }
        public long getRejected() { return rejected; }
    }
}