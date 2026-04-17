package com.company.recruitment.repository;

import com.company.recruitment.model.Job;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findAllByOrderByCreatedAtDesc();

    long countByCreatedById(Long userId);
}
