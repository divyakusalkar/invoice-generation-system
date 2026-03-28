package com.invoicesystem.util;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Service for sending emails with PDF attachments
 */
@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    @Autowired
    private JavaMailSender mailSender;

    /**
     * Send invoice PDF via email
     */
    public boolean sendInvoiceEmail(String toEmail, String invoiceNumber, byte[] pdfContent) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setTo(toEmail);
            helper.setSubject("Invoice: " + invoiceNumber);
            helper.setText("Please find your invoice attached below.\n\n" +
                          "Invoice Number: " + invoiceNumber + "\n\n" +
                          "Thank you for your business!");

            // Attach PDF
            helper.addAttachment("invoice_" + invoiceNumber + ".pdf",
                               new ByteArrayResource(pdfContent));

            mailSender.send(message);
            logger.info("Invoice email sent successfully to: {}", toEmail);
            return true;
        } catch (MessagingException e) {
            logger.error("Failed to send invoice email to: {}", toEmail, e);
            return false;
        }
    }

    /**
     * Resource class for handling byte array attachments
     */
    public static class ByteArrayResource extends org.springframework.core.io.ByteArrayResource {
        private final String filename;

        public ByteArrayResource(byte[] byteArray) {
            super(byteArray);
            this.filename = "invoice.pdf";
        }

        public ByteArrayResource(byte[] byteArray, String filename) {
            super(byteArray);
            this.filename = filename;
        }

        @Override
        public String getFilename() {
            return filename;
        }
    }
}
