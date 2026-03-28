package com.invoicesystem.util;

import java.time.YearMonth;
import java.time.format.DateTimeFormatter;

/**
 * Utility class for generating unique invoice numbers
 */
public class InvoiceNumberGenerator {

    /**
     * Generate invoice number in format: INV-YYYY-MM-{sequence}
     * Example: INV-2026-03-00001
     */
    public static String generateInvoiceNumber(long sequenceNumber) {
        YearMonth currentYearMonth = YearMonth.now();
        String yearMonth = currentYearMonth.format(DateTimeFormatter.ofPattern("yyyy-MM"));
        String sequence = String.format("%05d", sequenceNumber);
        return String.format("INV-%s-%s", yearMonth, sequence);
    }
}
