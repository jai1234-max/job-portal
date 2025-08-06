package com.jobportal.controller;

import com.jobportal.dto.JobDto;
import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.service.JobService;
import com.jobportal.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*")
public class JobController {
    
    @Autowired
    private JobService jobService;
    
    @Autowired
    private UserService userService;
    
    // Public endpoints (no authentication required)
    @GetMapping("/public")
    public ResponseEntity<Page<JobDto>> getActiveJobs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "postedAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        return ResponseEntity.ok(jobService.getActiveJobsWithPagination(pageable));
    }
    
    @GetMapping("/public/{id}")
    public ResponseEntity<JobDto> getJobById(@PathVariable Long id) {
        return jobService.getJobById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/public/search")
    public ResponseEntity<Page<JobDto>> searchJobs(
            @RequestParam String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size, Sort.by("postedAt").descending());
        return ResponseEntity.ok(jobService.searchJobs(query, pageable));
    }
    
    @GetMapping("/public/filter")
    public ResponseEntity<Page<JobDto>> filterJobs(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) Job.JobType jobType,
            @RequestParam(required = false) Job.ExperienceLevel experienceLevel,
            @RequestParam(required = false) BigDecimal minSalary,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size, Sort.by("postedAt").descending());
        return ResponseEntity.ok(jobService.filterJobs(title, location, jobType, experienceLevel, minSalary, pageable));
    }
    
    // Employer endpoints
    @PostMapping("/employer")
    public ResponseEntity<?> createJob(@Valid @RequestBody JobDto jobDto, Authentication authentication) {
        try {
            String email = authentication.getName();
            User employer = userService.findByEmail(email).orElseThrow();
            
            JobDto createdJob = jobService.createJob(jobDto, employer.getId());
            return ResponseEntity.ok(createdJob);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/employer/my-jobs")
    public ResponseEntity<List<JobDto>> getMyJobs(Authentication authentication) {
        String email = authentication.getName();
        User employer = userService.findByEmail(email).orElseThrow();
        
        return ResponseEntity.ok(jobService.getJobsByEmployer(employer.getId()));
    }
    
    @PutMapping("/employer/{id}")
    public ResponseEntity<?> updateJob(@PathVariable Long id, @Valid @RequestBody JobDto jobDto, 
                                       Authentication authentication) {
        try {
            String email = authentication.getName();
            User employer = userService.findByEmail(email).orElseThrow();
            
            JobDto updatedJob = jobService.updateJob(id, jobDto, employer.getId());
            return ResponseEntity.ok(updatedJob);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @DeleteMapping("/employer/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Long id, Authentication authentication) {
        try {
            String email = authentication.getName();
            User employer = userService.findByEmail(email).orElseThrow();
            
            jobService.deleteJob(id, employer.getId());
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Admin endpoints
    @GetMapping("/admin/all")
    public ResponseEntity<List<JobDto>> getAllJobs() {
        return ResponseEntity.ok(jobService.getAllJobs());
    }
    
    @GetMapping("/admin/stats")
    public ResponseEntity<?> getJobStats() {
        return ResponseEntity.ok(new JobStats(jobService.getActiveJobsCount()));
    }
    
    private static class JobStats {
        private final long activeJobs;
        
        public JobStats(long activeJobs) {
            this.activeJobs = activeJobs;
        }
        
        public long getActiveJobs() { return activeJobs; }
    }
}