import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

// ==================== ESTIMATE API CALLS ====================

/**
 * Get all estimates
 */
export const getAllEstimates = async () => {
  try {
    const response = await api.get('/estimates');
    return response.data;
  } catch (error) {
    console.error('Error fetching estimates:', error);
    throw error;
  }
};

/**
 * Get estimate by ID
 */
export const getEstimateById = async (estimateId) => {
  try {
    const response = await api.get(`/estimates/${estimateId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching estimate:', error);
    throw error;
  }
};

/**
 * Create a new estimate
 */
export const createEstimate = async (estimateData) => {
  try {
    const response = await api.post('/estimates', estimateData);
    return response.data;
  } catch (error) {
    console.error('Error creating estimate:', error);
    throw error;
  }
};

// ==================== INVOICE API CALLS ====================

/**
 * Generate invoice from estimate
 */
export const generateInvoice = async (estimateId, email) => {
  try {
    const response = await api.post(`/invoices/generate/${estimateId}`, null, {
      params: {
        email: email.trim(),
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error generating invoice:', error);
    throw error;
  }
};

/**
 * Get all invoices
 */
export const getAllInvoices = async () => {
  try {
    const response = await api.get('/invoices');
    return response.data;
  } catch (error) {
    console.error('Error fetching invoices:', error);
    throw error;
  }
};

/**
 * Get invoice by ID
 */
export const getInvoiceById = async (invoiceId) => {
  try {
    const response = await api.get(`/invoices/${invoiceId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching invoice:', error);
    throw error;
  }
};

/**
 * Search invoices
 */
export const searchInvoices = async (searchTerm) => {
  try {
    const response = await api.get(`/invoices?search=${encodeURIComponent(searchTerm)}`);
    return response.data;
  } catch (error) {
    console.error('Error searching invoices:', error);
    throw error;
  }
};

/**
 * Download invoice PDF
 */
export const downloadInvoicePDF = async (invoiceId) => {
  try {
    const response = await api.get(`/invoices/${invoiceId}/pdf`, {
      responseType: 'blob'
    });
    return response.data;
  } catch (error) {
    console.error('Error downloading PDF:', error);
    throw error;
  }
};

/**
 * Update invoice email
 */
export const updateInvoiceEmail = async (invoiceId, email) => {
  try {
    const response = await api.put(`/invoices/${invoiceId}`, { email });
    return response.data;
  } catch (error) {
    console.error('Error updating invoice:', error);
    throw error;
  }
};

/**
 * Delete invoice
 */
export const deleteInvoice = async (invoiceId) => {
  try {
    const response = await api.delete(`/invoices/${invoiceId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting invoice:', error);
    throw error;
  }
};

/**
 * Get invoices by estimate ID
 */
export const getInvoicesByEstimateId = async (estimateId) => {
  try {
    const response = await api.get(`/invoices/by-estimate/${estimateId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching invoices by estimate:', error);
    throw error;
  }
};

export default api;
