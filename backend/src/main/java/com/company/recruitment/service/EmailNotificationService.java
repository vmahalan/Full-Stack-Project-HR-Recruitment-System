package com.company.recruitment.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.company.recruitment.model.JobApplication;

@Service
public class EmailNotificationService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendApplicationSubmitted(JobApplication application) {
        String to = application.getCandidate().getEmail();
        String subject = "Application Submitted";

        String text = "Hello " + application.getCandidate().getName() + ",\n\n"
                + "You have successfully applied for "
                + application.getJob().getTitle() + ".\n\n"
                + "Regards,\nHR Team";

        sendEmail(to, subject, text);
    }

    public void sendStatusUpdate(JobApplication application) {
        String to = application.getCandidate().getEmail();
        String subject = "Application Status Update";

        String text = "Hello " + application.getCandidate().getName() + ",\n\n"
                + "Your application for "
                + application.getJob().getTitle()
                + " is now: " + application.getStatus() + ".\n\n"
                + "Regards,\nHR Team";

        sendEmail(to, subject, text);
    }

    private void sendEmail(String to, String subject, String text) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);

            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Failed to send email to " + to + ": " + e.getMessage());
            // We log the error but don't throw it, so the calling service can finish its database transaction
        }
    }
    public void sendInterviewScheduled(JobApplication application, Object slotTime) {
    String to = application.getCandidate().getEmail();
    String subject = "Interview Scheduled";

    String text = "Hello " + application.getCandidate().getName() + ",\n\n"
            + "Your interview for "
            + application.getJob().getTitle()
            + " has been scheduled.\n\n"
            + "Time: " + slotTime + "\n\n"
            + "Best of luck!\nHR Team";

    sendEmail(to, subject, text);
}
}