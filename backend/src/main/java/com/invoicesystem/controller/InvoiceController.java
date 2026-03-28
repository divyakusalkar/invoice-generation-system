package com.invoicesystem.controller;

import com.invoicesystem.entity.Invoice;
import com.invoicesystem.service.InvoiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

/**
 * REST Controller for Invoice endpoints
 */
@RestController
@RequestMapping("/api/invoices")
@CrossOrigin(origins = "*")
public class InvoiceController {

    @Autowired
    private InvoiceService invoiceService;

    /**
     * POST - Generate invoice from estimate
     */
    @PostMapping("/generate/{estimateId}")
    public ResponseEntity<?> generateInvoice(
            @PathVariable Long estimateId,
            @RequestParam String email) {
        try {
            Invoice invoice = invoiceService.generateInvoiceFromEstimate(estimateId, email);
            return ResponseEntity.status(HttpStatus.CREATED).body(invoice);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse("Error generating invoice: " + e.getMessage()));
        }
    }

    /**
     * GET - Fetch all invoices (with optional search)
     */
    @GetMapping
    public ResponseEntity<List<Invoice>> getAllInvoices(
            @RequestParam(required = false) String search) {
        List<Invoice> invoices;
        if (search != null && !search.isEmpty()) {
            invoices = invoiceService.searchInvoices(search);
        } else {
            invoices = invoiceService.getAllInvoices();
        }
        return ResponseEntity.ok(invoices);
    }

    /**
     * GET - Fetch invoice by ID
     */
    @GetMapping("/{invoiceId}")
    public ResponseEntity<?> getInvoiceById(@PathVariable Long invoiceId) {
        Optional<Invoice> invoice = invoiceService.getInvoiceById(invoiceId);
        if (invoice.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse("Invoice not found with ID: " + invoiceId));
        }
        return ResponseEntity.ok(invoice.get());
    }

    /**
     * GET - Download invoice PDF
     */
    @GetMapping("/{invoiceId}/pdf")
    public ResponseEntity<?> downloadInvoicePDF(@PathVariable Long invoiceId) {
        try {
            byte[] pdfContent = invoiceService.getInvoicePDF(invoiceId);
            return ResponseEntity.ok()
                    .contentType(MediaType.APPLICATION_PDF)
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=invoice_" + invoiceId + ".pdf")
                    .body(pdfContent);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse("Error downloading PDF: " + e.getMessage()));
        }
    }

    /**
     * PUT - Update invoice (only email can be updated)
     */
    @PutMapping("/{invoiceId}")
    public ResponseEntity<?> updateInvoiceEmail(
            @PathVariable Long invoiceId,
            @RequestBody UpdateEmailRequest request) {
        try {
            Invoice updated = invoiceService.updateInvoiceEmail(invoiceId, request.getEmail());
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse("Error updating invoice: " + e.getMessage()));
        }
    }

    /**
     * DELETE - Delete invoice
     */
    @DeleteMapping("/{invoiceId}")
    public ResponseEntity<?> deleteInvoice(@PathVariable Long invoiceId) {
        try {
            invoiceService.deleteInvoice(invoiceId);
            return ResponseEntity.ok(new SuccessResponse("Invoice deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse("Error deleting invoice: " + e.getMessage()));
        }
    }

    /**
     * GET - Fetch invoices by estimate ID
     */
    @GetMapping("/by-estimate/{estimateId}")
    public ResponseEntity<List<Invoice>> getInvoicesByEstimateId(@PathVariable Long estimateId) {
        List<Invoice> invoices = invoiceService.getInvoicesByEstimateId(estimateId);
        return ResponseEntity.ok(invoices);
    }

    // Helper classes
    public static class ErrorResponse {
        public String error;
        public ErrorResponse(String error) {
            this.error = error;
        }
    }

    public static class SuccessResponse {
        public String message;
        public SuccessResponse(String message) {
            this.message = message;
        }
    }

    public static class UpdateEmailRequest {
        private String email;
        public String getEmail() {
            return email;
        }
        public void setEmail(String email) {
            this.email = email;
        }
    }
}
