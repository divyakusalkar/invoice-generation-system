package com.invoicesystem.repository;

import com.invoicesystem.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * Repository for Invoice entity - handles database operations
 */
@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    // Find invoice by invoice number
    Optional<Invoice> findByInvoiceNumber(String invoiceNumber);

    // Find invoices by estimate ID
    List<Invoice> findByEstimateId(Long estimateId);

    // Search invoices by invoice number
    List<Invoice> findByInvoiceNumberContainingIgnoreCase(String invoiceNumber);

    // Search invoices by chain ID
    List<Invoice> findByChainIdContainingIgnoreCase(String chainId);

    // Search invoices by company name
    List<Invoice> findByCompanyNameContainingIgnoreCase(String companyName);

    // Custom query for complex search
    @Query("SELECT i FROM Invoice i WHERE " +
           "LOWER(i.invoiceNumber) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(i.chainId) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(i.companyName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "CAST(i.estimateId AS string) LIKE CONCAT('%', :searchTerm, '%')")
    List<Invoice> searchInvoices(@Param("searchTerm") String searchTerm);
}
