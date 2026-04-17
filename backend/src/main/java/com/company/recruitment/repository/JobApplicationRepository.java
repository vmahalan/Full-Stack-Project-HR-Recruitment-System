package com.company.recruitment.repository;

import com.company.recruitment.model.ApplicationStatus;
import com.company.recruitment.model.JobApplication;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    List<JobApplication> findAllByJobIdOrderByCreatedAtDesc(Long jobId);

    List<JobApplication> findAllByCandidateIdOrderByCreatedAtDesc(Long candidateId);

    Optional<JobApplication> findByCandidateIdAndJobId(Long candidateId, Long jobId);

    long countByJobCreatedById(Long hrId);

    long countByCandidateId(Long candidateId);

    long countByCandidateIdAndStatus(Long candidateId, ApplicationStatus status);
}
