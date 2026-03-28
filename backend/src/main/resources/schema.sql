-- Create Database
CREATE DATABASE IF NOT EXISTS invoice_generation_system;

USE invoice_generation_system;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS invoices;
DROP TABLE IF EXISTS estimates;

-- Create Estimates Table
CREATE TABLE estimates (
  estimate_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  company_name VARCHAR(255) NOT NULL,
  chain_id VARCHAR(100) NOT NULL,
  gst_number VARCHAR(50),
  services JSON NOT NULL,
  total_amount DECIMAL(15, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_company_name (company_name),
  INDEX idx_chain_id (chain_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Invoices Table
CREATE TABLE invoices (
  invoice_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  invoice_number VARCHAR(100) UNIQUE NOT NULL,
  estimate_id BIGINT NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  chain_id VARCHAR(100) NOT NULL,
  gst_number VARCHAR(50),
  services JSON NOT NULL,
  total_amount DECIMAL(15, 2) NOT NULL,
  email VARCHAR(255) NOT NULL,
  pdf_url VARCHAR(255),
  payment_status VARCHAR(50) DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (estimate_id) REFERENCES estimates(estimate_id) ON DELETE CASCADE,
  INDEX idx_invoice_number (invoice_number),
  INDEX idx_estimate_id (estimate_id),
  INDEX idx_chain_id (chain_id),
  INDEX idx_company_name (company_name),
  INDEX idx_payment_status (payment_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Sample Data for Testing

-- Sample Estimate 1
INSERT INTO estimates (company_name, chain_id, gst_number, services, total_amount)
VALUES (
  'Tech Solutions Ltd',
  'CHAIN-001',
  '18AABCT1234H1Z0',
  '[{"name": "Web Development", "quantity": 1, "amount": 50000}, {"name": "UI/UX Design", "quantity": 1, "amount": 25000}]',
  75000.00
);

-- Sample Estimate 2
INSERT INTO estimates (company_name, chain_id, gst_number, services, total_amount)
VALUES (
  'Digital Marketing Co',
  'CHAIN-002',
  '27AABCU1234H2Z0',
  '[{"name": "SEO Services", "quantity": 3, "amount": 15000}, {"name": "Content Marketing", "quantity": 1, "amount": 10000}]',
  55000.00
);

-- Sample Estimate 3
INSERT INTO estimates (company_name, chain_id, gst_number, services, total_amount)
VALUES (
  'Enterprise Solutions',
  'CHAIN-003',
  '09AABCE1234H3Z0',
  '[{"name": "Cloud Migration", "quantity": 1, "amount": 100000}, {"name": "Security Audit", "quantity": 1, "amount": 30000}]',
  130000.00
);

COMMIT;

-- Display tables
SHOW TABLES;
DESCRIBE estimates;
DESCRIBE invoices;
