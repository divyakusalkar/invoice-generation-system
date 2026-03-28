import React, { createContext, useState, useCallback } from 'react';

/**
 * InvoiceContext - Global state management for invoice data
 */
export const InvoiceContext = createContext();

export const InvoiceProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(false);

  /**
   * Add a toast notification
   */
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);

    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  /**
   * Remove a specific toast
   */
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  /**
   * Clear all toasts
   */
  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const values = {
    toasts,
    addToast,
    removeToast,
    clearToasts,
    loading,
    setLoading
  };

  return (
    <InvoiceContext.Provider value={values}>
      {children}
    </InvoiceContext.Provider>
  );
};

/**
 * Custom hook to use InvoiceContext
 */
export const useInvoice = () => {
  const context = React.useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoice must be used within InvoiceProvider');
  }
  return context;
};
