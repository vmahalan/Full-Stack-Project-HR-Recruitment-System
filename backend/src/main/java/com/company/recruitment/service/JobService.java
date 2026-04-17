package com.company.recruitment.service;

import com.company.recruitment.dto.job.JobRequest;
import com.company.recruitment.dto.job.JobResponse;
import com.company.recruitment.exception.ResourceNotFoundException;
import com.company.recruitment.model.Job;
import com.company.recruitment.model.User;
import com.company.recruitment.repository.JobRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class JobService {

    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public List<JobResponse> getAllJobs() {
        return jobRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::mapToResponse)
                .toList();
    }

    public JobResponse getJobById(Long id) {
        return mapToResponse(getJobEntity(id));
    }

    public JobResponse createJob(JobRequest request, User currentUser) {
        Job job = new Job();
        job.setTitle(request.getTitle().trim());
        job.setDescription(request.getDescription().trim());
        job.setCreatedBy(currentUser);
        return mapToResponse(jobRepository.save(job));
    }

    public JobResponse updateJob(Long id, JobRequest request, User currentUser) {
        Job job = getJobEntity(id);
        validateOwner(job, currentUser);
        job.setTitle(request.getTitle().trim());
        job.setDescription(request.getDescription().trim());
        return mapToResponse(jobRepository.save(job));
    }

    public void deleteJob(Long id, User currentUser) {
        Job job = getJobEntity(id);
        validateOwner(job, currentUser);
        jobRepository.delete(job);
    }

    public Job getJobEntity(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));
    }

    public JobResponse mapToResponse(Job job) {
        return new JobResponse(
                job.getId(),
                job.getTitle(),
                job.getDescription(),
                job.getCreatedBy().getId(),
                job.getCreatedBy().getName(),
                job.getCreatedAt(),
                job.getUpdatedAt()
        );
    }

    private void validateOwner(Job job, User currentUser) {
        if (!job.getCreatedBy().getId().equals(currentUser.getId())) {
            throw new ResourceNotFoundException("Job not found");
        }
    }
}
