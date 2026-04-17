package com.company.recruitment.repository;

import com.company.recruitment.model.Interview;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findAllByApplicationCandidateIdOrderBySlotSlotTimeAsc(Long candidateId);

    List<Interview> findAllByApplicationJobCreatedByIdOrderBySlotSlotTimeAsc(Long hrId);

    Optional<Interview> findByApplicationId(Long applicationId);

    long countByApplicationJobCreatedById(Long hrId);

    long countByApplicationCandidateId(Long candidateId);
}
