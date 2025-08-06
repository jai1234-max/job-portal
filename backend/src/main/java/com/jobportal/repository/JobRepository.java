package com.jobportal.repository;

import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findByEmployer(User employer);
    
    List<Job> findByIsActiveTrue();
    
    Page<Job> findByIsActiveTrue(Pageable pageable);
    
    @Query("SELECT j FROM Job j WHERE j.isActive = true AND " +
           "(LOWER(j.title) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(j.description) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Job> findActiveJobsBySearch(@Param("search") String search, Pageable pageable);
    
    @Query("SELECT j FROM Job j WHERE j.isActive = true AND " +
           "(:title IS NULL OR LOWER(j.title) LIKE LOWER(CONCAT('%', :title, '%'))) AND " +
           "(:location IS NULL OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
           "(:jobType IS NULL OR j.jobType = :jobType) AND " +
           "(:experienceLevel IS NULL OR j.experienceLevel = :experienceLevel) AND " +
           "(:minSalary IS NULL OR j.salaryMin >= :minSalary)")
    Page<Job> findJobsWithFilters(
        @Param("title") String title,
        @Param("location") String location,
        @Param("jobType") Job.JobType jobType,
        @Param("experienceLevel") Job.ExperienceLevel experienceLevel,
        @Param("minSalary") BigDecimal minSalary,
        Pageable pageable
    );
    
    @Query("SELECT COUNT(j) FROM Job j WHERE j.isActive = true")
    long countActiveJobs();
    
    @Query("SELECT COUNT(j) FROM Job j WHERE j.employer = :employer")
    long countByEmployer(@Param("employer") User employer);
}