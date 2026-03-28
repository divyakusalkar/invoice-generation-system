package com.invoicesystem.util;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.PdfWriter;
import com.invoicesystem.entity.Invoice;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.JsonProcessingException;
import java.io.ByteArrayOutputStream;
import java.util.List;
import java.util.Map;

/**
 * Utility class for generating PDF invoices
 */
public class PDFGenerator {

    /**
     * Generate PDF from invoice details
     */
    public static byte[] generateInvoicePDF(Invoice invoice) throws DocumentException, JsonProcessingException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, baos);
        document.open();

        // Parse services JSON
        ObjectMapper objectMapper = new ObjectMapper();
        List<Map<String, Object>> services = objectMapper.readValue(invoice.getServicesJson(),
            new com.fasterxml.jackson.core.type.TypeReference<List<Map<String, Object>>>(){});

        // Title
        Font titleFont = new Font(Font.FontFamily.HELVETICA, 24, Font.BOLD);
        Paragraph title = new Paragraph("INVOICE", titleFont);
        title.setAlignment(Element.ALIGN_CENTER);
        document.add(title);
        document.add(new Paragraph("\n"));

        // Company and Invoice Details
        Font headerFont = new Font(Font.FontFamily.HELVETICA, 11, Font.BOLD);
        Font normalFont = new Font(Font.FontFamily.HELVETICA, 11);

        document.add(new Paragraph("Invoice Number: " + invoice.getInvoiceNumber(), headerFont));
        document.add(new Paragraph("Estimate ID: " + invoice.getEstimateId(), normalFont));
        document.add(new Paragraph("Date: " + invoice.getCreatedAt().toLocalDate(), normalFont));
        document.add(new Paragraph("\n"));

        // Company Details
        document.add(new Paragraph("COMPANY DETAILS", headerFont));
        document.add(new Paragraph("Company Name: " + invoice.getCompanyName(), normalFont));
        document.add(new Paragraph("Chain ID: " + invoice.getChainId(), normalFont));
        if (invoice.getGstNumber() != null && !invoice.getGstNumber().isEmpty()) {
            document.add(new Paragraph("GST Number: " + invoice.getGstNumber(), normalFont));
        }
        document.add(new Paragraph("Email: " + invoice.getEmail(), normalFont));
        document.add(new Paragraph("\n"));

        // Services Table
        document.add(new Paragraph("SERVICES", headerFont));
        PdfTable table = new PdfTable(services);
        document.add(table.createTable());
        document.add(new Paragraph("\n"));

        // Total Amount
        Font totalFont = new Font(Font.FontFamily.HELVETICA, 12, Font.BOLD);
        document.add(new Paragraph("Total Amount: ₹" + invoice.getTotalAmount(), totalFont));
        document.add(new Paragraph("Payment Status: " + invoice.getPaymentStatus(), normalFont));
        document.add(new Paragraph("\n"));

        // Footer
        Font footerFont = new Font(Font.FontFamily.HELVETICA, 9);
        Paragraph footer = new Paragraph("This is an automatically generated invoice. No signature required.", footerFont);
        footer.setAlignment(Element.ALIGN_CENTER);
        document.add(footer);

        document.close();
        return baos.toByteArray();
    }

    /**
     * Helper class to create a table from services list
     */
    private static class PdfTable {
        private final List<Map<String, Object>> services;

        public PdfTable(List<Map<String, Object>> services) {
            this.services = services;
        }

        public com.itextpdf.text.pdf.PdfPTable createTable() {
            com.itextpdf.text.pdf.PdfPTable table = new com.itextpdf.text.pdf.PdfPTable(3);
            table.setWidthPercentage(100);

            // Headers
            Font headerFont = new Font(Font.FontFamily.HELVETICA, 11, Font.BOLD);
            com.itextpdf.text.pdf.PdfPCell cell;

            cell = new com.itextpdf.text.pdf.PdfPCell(new Phrase("Service Name", headerFont));
            cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
            table.addCell(cell);

            cell = new com.itextpdf.text.pdf.PdfPCell(new Phrase("Quantity", headerFont));
            cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
            table.addCell(cell);

            cell = new com.itextpdf.text.pdf.PdfPCell(new Phrase("Amount", headerFont));
            cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
            table.addCell(cell);

            // Data rows
            Font dataFont = new Font(Font.FontFamily.HELVETICA, 10);
            for (Map<String, Object> service : services) {
                table.addCell(new Phrase(service.getOrDefault("name", "").toString(), dataFont));
                table.addCell(new Phrase(service.getOrDefault("quantity", "").toString(), dataFont));
                table.addCell(new Phrase("₹" + service.getOrDefault("amount", "").toString(), dataFont));
            }

            return table;
        }
    }
}
