package com.invoicesystem.service;

import com.invoicesystem.entity.Estimate;
import com.invoicesystem.entity.Invoice;
import com.invoicesystem.repository.EstimateRepository;
import com.invoicesystem.repository.InvoiceRepository;
import com.invoicesystem.util.EmailService;
import com.invoicesystem.util.InvoiceNumberGenerator;
import com.invoicesystem.util.PDFGenerator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.itextpdf.text.DocumentException;
import com.fasterxml.jackson.core.JsonProcessingException;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for Invoice operations - handles invoice generation, management, and email
 */
@Service
public class InvoiceService {

    private static final Logger logger = LoggerFactory.getLogger(InvoiceService.class);

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private EstimateRepository estimateRepository;

    @Autowired
    private EmailService emailService;

    /**
     * Generate invoice from estimate
     */
    public Invoice generateInvoiceFromEstimate(Long estimateId, String email) throws RuntimeException {
        // Fetch the estimate
        Optional<Estimate> estimateOpt = estimateRepository.findById(estimateId);
        if (estimateOpt.isEmpty()) {
            throw new RuntimeException("Estimate not found with ID: " + estimateId);
        }

        // Validate email
        String normalizedEmail = email == null ? null : email.trim();
        if (normalizedEmail == null || !normalizedEmail.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$")) {
            throw new RuntimeException("Invalid email format");
        }

        Estimate estimate = estimateOpt.get();

        // Generate unique invoice number
        long nextSequence = invoiceRepository.count() + 1;
        String invoiceNumber = InvoiceNumberGenerator.generateInvoiceNumber(nextSequence);
        while (invoiceRepository.findByInvoiceNumber(invoiceNumber).isPresent()) {
            nextSequence++;
            invoiceNumber = InvoiceNumberGenerator.generateInvoiceNumber(nextSequence);
        }

        // Create invoice from estimate
        Invoice invoice = new Invoice(
            invoiceNumber,
            estimateId,
            estimate.getCompanyName(),
            estimate.getChainId(),
            estimate.getGstNumber(),
            estimate.getServicesJson(),
            estimate.getTotalAmount(),
            normalizedEmail
        );

        // Save invoice
        Invoice savedInvoice = invoiceRepository.save(invoice);

        // Generate PDF
        try {
            byte[] pdfContent = PDFGenerator.generateInvoicePDF(savedInvoice);
            // Here you would typically store the PDF in cloud storage (S3, Azure Blob, etc.)
            // For now, we'll set a placeholder URL
            savedInvoice.setPdfUrl("/api/invoices/" + savedInvoice.getInvoiceId() + "/pdf");
            invoiceRepository.save(savedInvoice);

            // Send email asynchronously (optional - can be moved to async task)
            boolean emailSent = emailService.sendInvoiceEmail(normalizedEmail, invoiceNumber, pdfContent);
            if (emailSent) {
                logger.info("Invoice email sent successfully for invoice: {}", invoiceNumber);
            } else {
                logger.warn("Failed to send email for invoice: {}", invoiceNumber);
            }
        } catch (DocumentException | JsonProcessingException e) {
            logger.error("Error generating PDF for invoice: {}", invoiceNumber, e);
            // Still return the invoice even if PDF generation fails
        }

        logger.info("Invoice generated successfully: {}", invoiceNumber);
        return savedInvoice;
    }

    /**
     * Get all invoices
     */
    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    /**
     * Get invoice by ID
     */
    public Optional<Invoice> getInvoiceById(Long invoiceId) {
        return invoiceRepository.findById(invoiceId);
    }

    /**
     * Search invoices by term
     */
    public List<Invoice> searchInvoices(String searchTerm) {
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            return getAllInvoices();
        }
        return invoiceRepository.searchInvoices(searchTerm.trim());
    }

    /**
     * Update invoice - only email can be updated
     */
    public Invoice updateInvoiceEmail(Long invoiceId, String newEmail) throws RuntimeException {
        Optional<Invoice> existing = invoiceRepository.findById(invoiceId);
        if (existing.isEmpty()) {
            throw new RuntimeException("Invoice not found with ID: " + invoiceId);
        }

        // Validate email
        if (newEmail == null || !newEmail.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$")) {
            throw new RuntimeException("Invalid email format");
        }

        Invoice invoice = existing.get();
        invoice.setEmail(newEmail);
        return invoiceRepository.save(invoice);
    }

    /**
     * Delete invoice
     */
    public void deleteInvoice(Long invoiceId) throws RuntimeException {
        Optional<Invoice> existing = invoiceRepository.findById(invoiceId);
        if (existing.isEmpty()) {
            throw new RuntimeException("Invoice not found with ID: " + invoiceId);
        }
        invoiceRepository.deleteById(invoiceId);
        logger.info("Invoice deleted: {}", invoiceId);
    }

    /**
     * Get invoice PDF content
     */
    public byte[] getInvoicePDF(Long invoiceId) throws RuntimeException {
        Optional<Invoice> invoiceOpt = invoiceRepository.findById(invoiceId);
        if (invoiceOpt.isEmpty()) {
            throw new RuntimeException("Invoice not found with ID: " + invoiceId);
        }

        try {
            return PDFGenerator.generateInvoicePDF(invoiceOpt.get());
        } catch (DocumentException | JsonProcessingException e) {
            logger.error("Error generating PDF for invoice: {}", invoiceId, e);
            throw new RuntimeException("Failed to generate PDF");
        }
    }

    /**
     * Get invoices by estimate ID
     */
    public List<Invoice> getInvoicesByEstimateId(Long estimateId) {
        return invoiceRepository.findByEstimateId(estimateId);
    }
}
