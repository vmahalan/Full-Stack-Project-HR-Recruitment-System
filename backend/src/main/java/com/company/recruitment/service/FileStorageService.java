package com.company.recruitment.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.company.recruitment.exception.BadRequestException;

import jakarta.annotation.PostConstruct;


@Service
public class FileStorageService {

    @Value("${app.file.upload-dir}")
    private String uploadDir;

    private Path storagePath;

    @PostConstruct
    public void init() {
        try {
            storagePath = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(storagePath);
        } catch (IOException ex) {
            throw new IllegalStateException("Could not initialize file storage", ex);
        }
    }

   public String storeResume(MultipartFile file) {
    if (file == null || file.isEmpty()) {
        throw new BadRequestException("Resume file is required");
    }

    String originalName = file.getOriginalFilename();

    if (originalName == null || originalName.isBlank()) {
        originalName = "resume.pdf";
    }

    String cleanName = originalName.replaceAll("[^a-zA-Z0-9.-]", "_");
    String filename = UUID.randomUUID() + "_" + cleanName;

    try {
        Files.copy(file.getInputStream(), storagePath.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
    } catch (IOException ex) {
        throw new IllegalStateException("Unable to store resume file", ex);
    }

    return filename;
}

    public Resource loadAsResource(String filename) {
        try {
            Path file = storagePath.resolve(filename).normalize();
            Resource resource = new UrlResource(file.toUri());
            if (!resource.exists()) {
                throw new BadRequestException("Requested file does not exist");
            }
            return resource;
        } catch (IOException ex) {
            throw new IllegalStateException("Could not read file", ex);
        }
    }
}
