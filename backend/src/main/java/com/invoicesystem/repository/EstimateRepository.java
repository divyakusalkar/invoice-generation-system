package com.invoicesystem.repository;

import com.invoicesystem.entity.Estimate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for Estimate entity - handles database operations
 */
@Repository
public interface EstimateRepository extends JpaRepository<Estimate, Long> {
}
