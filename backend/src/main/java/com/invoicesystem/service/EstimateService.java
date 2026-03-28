package com.invoicesystem.service;

import com.invoicesystem.entity.Estimate;
import com.invoicesystem.repository.EstimateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

/**
 * Service layer for Estimate operations
 */
@Service
public class EstimateService {

    @Autowired
    private EstimateRepository estimateRepository;

    /**
     * Get all estimates
     */
    public List<Estimate> getAllEstimates() {
        return estimateRepository.findAll();
    }

    /**
     * Get estimate by ID
     */
    public Optional<Estimate> getEstimateById(Long estimateId) {
        return estimateRepository.findById(estimateId);
    }

    /**
     * Create a new estimate
     */
    public Estimate createEstimate(Estimate estimate) {
        return estimateRepository.save(estimate);
    }

    /**
     * Update an estimate
     */
    public Estimate updateEstimate(Long estimateId, Estimate estimateDetails) {
        Optional<Estimate> existing = estimateRepository.findById(estimateId);
        if (existing.isPresent()) {
            Estimate estimate = existing.get();
            estimate.setCompanyName(estimateDetails.getCompanyName());
            estimate.setChainId(estimateDetails.getChainId());
            estimate.setGstNumber(estimateDetails.getGstNumber());
            estimate.setServicesJson(estimateDetails.getServicesJson());
            estimate.setTotalAmount(estimateDetails.getTotalAmount());
            return estimateRepository.save(estimate);
        }
        return null;
    }

    /**
     * Delete an estimate
     */
    public void deleteEstimate(Long estimateId) {
        estimateRepository.deleteById(estimateId);
    }
}
