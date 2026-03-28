package com.invoicesystem.controller;

import com.invoicesystem.entity.Estimate;
import com.invoicesystem.service.EstimateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

/**
 * REST Controller for Estimate endpoints
 */
@RestController
@RequestMapping("/api/estimates")
@CrossOrigin(origins = "*")
public class EstimateController {

    @Autowired
    private EstimateService estimateService;

    /**
     * GET - Fetch all estimates
     */
    @GetMapping
    public ResponseEntity<List<Estimate>> getAllEstimates() {
        List<Estimate> estimates = estimateService.getAllEstimates();
        return ResponseEntity.ok(estimates);
    }

    /**
     * GET - Fetch estimate by ID
     */
    @GetMapping("/{estimateId}")
    public ResponseEntity<?> getEstimateById(@PathVariable Long estimateId) {
        Optional<Estimate> estimate = estimateService.getEstimateById(estimateId);
        if (estimate.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse("Estimate not found with ID: " + estimateId));
        }
        return ResponseEntity.ok(estimate.get());
    }

    /**
     * POST - Create a new estimate
     */
    @PostMapping
    public ResponseEntity<?> createEstimate(@RequestBody Estimate estimate) {
        try {
            Estimate created = estimateService.createEstimate(estimate);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse("Error creating estimate: " + e.getMessage()));
        }
    }

    /**
     * PUT - Update an estimate
     */
    @PutMapping("/{estimateId}")
    public ResponseEntity<?> updateEstimate(@PathVariable Long estimateId, @RequestBody Estimate estimateDetails) {
        Estimate updated = estimateService.updateEstimate(estimateId, estimateDetails);
        if (updated == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse("Estimate not found with ID: " + estimateId));
        }
        return ResponseEntity.ok(updated);
    }

    /**
     * DELETE - Delete an estimate
     */
    @DeleteMapping("/{estimateId}")
    public ResponseEntity<?> deleteEstimate(@PathVariable Long estimateId) {
        try {
            estimateService.deleteEstimate(estimateId);
            return ResponseEntity.ok(new SuccessResponse("Estimate deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse("Error deleting estimate: " + e.getMessage()));
        }
    }

    // Helper classes for responses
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
}
