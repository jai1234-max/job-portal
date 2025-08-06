package com.jobportal.dto;

import com.jobportal.entity.Job;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class JobDto {
    private Long id;
    private String title;
    private String description;
    private String requirements;
    private String location;
    private Job.JobType jobType;
    private Job.ExperienceLevel experienceLevel;
    private BigDecimal salaryMin;
    private BigDecimal salaryMax;
    private String salaryCurrency;
    private Long employerId;
    private String employerName;
    private String companyName;
    private LocalDateTime postedAt;
    private LocalDateTime deadline;
    private Boolean isActive;
    private Long applicationsCount;
    
    public JobDto() {}
    
    public JobDto(Job job) {
        this.id = job.getId();
        this.title = job.getTitle();
        this.description = job.getDescription();
        this.requirements = job.getRequirements();
        this.location = job.getLocation();
        this.jobType = job.getJobType();
        this.experienceLevel = job.getExperienceLevel();
        this.salaryMin = job.getSalaryMin();
        this.salaryMax = job.getSalaryMax();
        this.salaryCurrency = job.getSalaryCurrency();
        this.employerId = job.getEmployer().getId();
        this.employerName = job.getEmployer().getFirstName() + " " + job.getEmployer().getLastName();
        this.companyName = job.getEmployer().getCompanyName();
        this.postedAt = job.getPostedAt();
        this.deadline = job.getDeadline();
        this.isActive = job.getIsActive();
        this.applicationsCount = job.getApplications() != null ? (long) job.getApplications().size() : 0L;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getRequirements() { return requirements; }
    public void setRequirements(String requirements) { this.requirements = requirements; }
    
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    
    public Job.JobType getJobType() { return jobType; }
    public void setJobType(Job.JobType jobType) { this.jobType = jobType; }
    
    public Job.ExperienceLevel getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(Job.ExperienceLevel experienceLevel) { this.experienceLevel = experienceLevel; }
    
    public BigDecimal getSalaryMin() { return salaryMin; }
    public void setSalaryMin(BigDecimal salaryMin) { this.salaryMin = salaryMin; }
    
    public BigDecimal getSalaryMax() { return salaryMax; }
    public void setSalaryMax(BigDecimal salaryMax) { this.salaryMax = salaryMax; }
    
    public String getSalaryCurrency() { return salaryCurrency; }
    public void setSalaryCurrency(String salaryCurrency) { this.salaryCurrency = salaryCurrency; }
    
    public Long getEmployerId() { return employerId; }
    public void setEmployerId(Long employerId) { this.employerId = employerId; }
    
    public String getEmployerName() { return employerName; }
    public void setEmployerName(String employerName) { this.employerName = employerName; }
    
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    
    public LocalDateTime getPostedAt() { return postedAt; }
    public void setPostedAt(LocalDateTime postedAt) { this.postedAt = postedAt; }
    
    public LocalDateTime getDeadline() { return deadline; }
    public void setDeadline(LocalDateTime deadline) { this.deadline = deadline; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public Long getApplicationsCount() { return applicationsCount; }
    public void setApplicationsCount(Long applicationsCount) { this.applicationsCount = applicationsCount; }
}