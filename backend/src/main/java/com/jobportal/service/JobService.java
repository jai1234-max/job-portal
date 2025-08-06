package com.jobportal.service;

import com.jobportal.dto.JobDto;
import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.repository.ApplicationRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class JobService {
    
    @Autowired
    private JobRepository jobRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ApplicationRepository applicationRepository;
    
    public JobDto createJob(JobDto jobDto, Long employerId) {
        User employer = userRepository.findById(employerId)
                .orElseThrow(() -> new RuntimeException("Employer not found"));
        
        if (employer.getRole() != User.Role.EMPLOYER) {
            throw new RuntimeException("Only employers can create jobs");
        }
        
        Job job = new Job();
        job.setTitle(jobDto.getTitle());
        job.setDescription(jobDto.getDescription());
        job.setRequirements(jobDto.getRequirements());
        job.setLocation(jobDto.getLocation());
        job.setJobType(jobDto.getJobType());
        job.setExperienceLevel(jobDto.getExperienceLevel());
        job.setSalaryMin(jobDto.getSalaryMin());
        job.setSalaryMax(jobDto.getSalaryMax());
        job.setSalaryCurrency(jobDto.getSalaryCurrency());
        job.setDeadline(jobDto.getDeadline());
        job.setEmployer(employer);
        
        Job savedJob = jobRepository.save(job);
        return new JobDto(savedJob);
    }
    
    public List<JobDto> getAllJobs() {
        return jobRepository.findAll().stream()
                .map(job -> {
                    JobDto dto = new JobDto(job);
                    dto.setApplicationsCount(applicationRepository.countByJob(job));
                    return dto;
                })
                .collect(Collectors.toList());
    }
    
    public List<JobDto> getActiveJobs() {
        return jobRepository.findByIsActiveTrue().stream()
                .map(job -> {
                    JobDto dto = new JobDto(job);
                    dto.setApplicationsCount(applicationRepository.countByJob(job));
                    return dto;
                })
                .collect(Collectors.toList());
    }
    
    public Page<JobDto> getActiveJobsWithPagination(Pageable pageable) {
        return jobRepository.findByIsActiveTrue(pageable)
                .map(job -> {
                    JobDto dto = new JobDto(job);
                    dto.setApplicationsCount(applicationRepository.countByJob(job));
                    return dto;
                });
    }
    
    public Page<JobDto> searchJobs(String search, Pageable pageable) {
        return jobRepository.findActiveJobsBySearch(search, pageable)
                .map(job -> {
                    JobDto dto = new JobDto(job);
                    dto.setApplicationsCount(applicationRepository.countByJob(job));
                    return dto;
                });
    }
    
    public Page<JobDto> filterJobs(String title, String location, Job.JobType jobType, 
                                   Job.ExperienceLevel experienceLevel, BigDecimal minSalary, 
                                   Pageable pageable) {
        return jobRepository.findJobsWithFilters(title, location, jobType, experienceLevel, minSalary, pageable)
                .map(job -> {
                    JobDto dto = new JobDto(job);
                    dto.setApplicationsCount(applicationRepository.countByJob(job));
                    return dto;
                });
    }
    
    public List<JobDto> getJobsByEmployer(Long employerId) {
        User employer = userRepository.findById(employerId)
                .orElseThrow(() -> new RuntimeException("Employer not found"));
        
        return jobRepository.findByEmployer(employer).stream()
                .map(job -> {
                    JobDto dto = new JobDto(job);
                    dto.setApplicationsCount(applicationRepository.countByJob(job));
                    return dto;
                })
                .collect(Collectors.toList());
    }
    
    public Optional<JobDto> getJobById(Long id) {
        return jobRepository.findById(id)
                .map(job -> {
                    JobDto dto = new JobDto(job);
                    dto.setApplicationsCount(applicationRepository.countByJob(job));
                    return dto;
                });
    }
    
    public JobDto updateJob(Long id, JobDto jobDto, Long employerId) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        
        if (!job.getEmployer().getId().equals(employerId)) {
            throw new RuntimeException("You can only update your own jobs");
        }
        
        job.setTitle(jobDto.getTitle());
        job.setDescription(jobDto.getDescription());
        job.setRequirements(jobDto.getRequirements());
        job.setLocation(jobDto.getLocation());
        job.setJobType(jobDto.getJobType());
        job.setExperienceLevel(jobDto.getExperienceLevel());
        job.setSalaryMin(jobDto.getSalaryMin());
        job.setSalaryMax(jobDto.getSalaryMax());
        job.setSalaryCurrency(jobDto.getSalaryCurrency());
        job.setDeadline(jobDto.getDeadline());
        job.setIsActive(jobDto.getIsActive());
        
        Job updatedJob = jobRepository.save(job);
        JobDto dto = new JobDto(updatedJob);
        dto.setApplicationsCount(applicationRepository.countByJob(updatedJob));
        return dto;
    }
    
    public void deleteJob(Long id, Long employerId) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        
        if (!job.getEmployer().getId().equals(employerId)) {
            throw new RuntimeException("You can only delete your own jobs");
        }
        
        jobRepository.deleteById(id);
    }
    
    public long getActiveJobsCount() {
        return jobRepository.countActiveJobs();
    }
    
    public long getJobsCountByEmployer(Long employerId) {
        User employer = userRepository.findById(employerId)
                .orElseThrow(() -> new RuntimeException("Employer not found"));
        return jobRepository.countByEmployer(employer);
    }
}