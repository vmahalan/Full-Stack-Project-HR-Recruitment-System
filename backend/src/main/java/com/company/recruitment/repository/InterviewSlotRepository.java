package com.company.recruitment.repository;

import com.company.recruitment.model.InterviewSlot;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewSlotRepository extends JpaRepository<InterviewSlot, Long> {

    List<InterviewSlot> findAllByJobIdOrderBySlotTimeAsc(Long jobId);

    List<InterviewSlot> findAllByJobCreatedByIdOrderBySlotTimeAsc(Long hrId);

    boolean existsByJobIdAndSlotTime(Long jobId, LocalDateTime slotTime);
}
