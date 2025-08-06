package com.jobportal.service;

import com.jobportal.dto.ApplicationDto;
import com.jobportal.entity.Application;
import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.repository.ApplicationRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ApplicationService {
    
    @Autowired
    private ApplicationRepository applicationRepository;
    
    @Autowired
    private JobRepository jobRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public ApplicationDto applyForJob(Long jobId, Long candidateId, String coverLetter) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        
        User candidate = userRepository.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Candidate not found"));
        
        if (candidate.getRole() != User.Role.CANDIDATE) {
            throw new RuntimeException("Only candidates can apply for jobs");
        }
        
        if (!job.getIsActive()) {
            throw new RuntimeException("This job is no longer active");
        }
        
        if (applicationRepository.existsByCandidateAndJob(candidate, job)) {
            throw new RuntimeException("You have already applied for this job");
        }
        
        Application application = new Application(job, candidate, coverLetter);
        Application savedApplication = applicationRepository.save(application);
        
        return new ApplicationDto(savedApplication);
    }
    
    public List<ApplicationDto> getApplicationsByCandidate(Long candidateId) {
        User candidate = userRepository.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Candidate not found"));
        
        return applicationRepository.findByCandidate(candidate).stream()
                .map(ApplicationDto::new)
                .collect(Collectors.toList());
    }
    
    public List<ApplicationDto> getApplicationsByEmployer(Long employerId) {
        User employer = userRepository.findById(employerId)
                .orElseThrow(() -> new RuntimeException("Employer not found"));
        
        return applicationRepository.findByEmployer(employer).stream()
                .map(ApplicationDto::new)
                .collect(Collectors.toList());
    }
    
    public List<ApplicationDto> getApplicationsByJob(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        
        return applicationRepository.findByJob(job).stream()
                .map(ApplicationDto::new)
                .collect(Collectors.toList());
    }
    
    public List<ApplicationDto> getAllApplications() {
        return applicationRepository.findAll().stream()
                .map(ApplicationDto::new)
                .collect(Collectors.toList());
    }
    
    public Optional<ApplicationDto> getApplicationById(Long id) {
        return applicationRepository.findById(id)
                .map(ApplicationDto::new);
    }
    
    public ApplicationDto updateApplicationStatus(Long applicationId, Application.ApplicationStatus status, Long employerId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        if (!application.getJob().getEmployer().getId().equals(employerId)) {
            throw new RuntimeException("You can only update applications for your own jobs");
        }
        
        application.setStatus(status);
        Application updatedApplication = applicationRepository.save(application);
        
        return new ApplicationDto(updatedApplication);
    }
    
    public void deleteApplication(Long id, Long candidateId) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        if (!application.getCandidate().getId().equals(candidateId)) {
            throw new RuntimeException("You can only delete your own applications");
        }
        
        applicationRepository.deleteById(id);
    }
    
    public long getApplicationsCountByCandidate(Long candidateId) {
        User candidate = userRepository.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Candidate not found"));
        return applicationRepository.countByCandidate(candidate);
    }
    
    public long getApplicationsCountByEmployer(Long employerId) {
        User employer = userRepository.findById(employerId)
                .orElseThrow(() -> new RuntimeException("Employer not found"));
        return applicationRepository.countByEmployer(employer);
    }
    
    public long getApplicationsCountByStatus(Application.ApplicationStatus status) {
        return applicationRepository.countByStatus(status);
    }
}