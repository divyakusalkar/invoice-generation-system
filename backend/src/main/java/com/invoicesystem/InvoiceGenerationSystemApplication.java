package com.invoicesystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

/**
 * Main Spring Boot Application Entry Point
 * Invoice Generation System
 */
@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.invoicesystem.repository")
@ComponentScan(basePackages = "com.invoicesystem")
public class InvoiceGenerationSystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(InvoiceGenerationSystemApplication.class, args);
        System.out.println("========================================");
        System.out.println("Invoice Generation System Started");
        System.out.println("========================================");
    }
}
