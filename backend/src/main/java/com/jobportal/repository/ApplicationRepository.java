package com.jobportal.repository;

import com.jobportal.entity.Application;
import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByCandidate(User candidate);
    
    List<Application> findByJob(Job job);
    
    @Query("SELECT a FROM Application a WHERE a.job.employer = :employer")
    List<Application> findByEmployer(@Param("employer") User employer);
    
    Optional<Application> findByCandidateAndJob(User candidate, Job job);
    
    boolean existsByCandidateAndJob(User candidate, Job job);
    
    @Query("SELECT COUNT(a) FROM Application a WHERE a.job = :job")
    long countByJob(@Param("job") Job job);
    
    @Query("SELECT COUNT(a) FROM Application a WHERE a.candidate = :candidate")
    long countByCandidate(@Param("candidate") User candidate);
    
    @Query("SELECT COUNT(a) FROM Application a WHERE a.job.employer = :employer")
    long countByEmployer(@Param("employer") User employer);
    
    @Query("SELECT COUNT(a) FROM Application a WHERE a.status = :status")
    long countByStatus(@Param("status") Application.ApplicationStatus status);
}