import React from 'react';
import { useInvoice } from '../context/InvoiceContext';

/**
 * Toast notification component
 */
const Toast = ({ id, message, type, onRemove }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => onRemove(id), 4000);
    return () => clearTimeout(timer);
  }, [id, onRemove]);

  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500'
  }[type] || 'bg-blue-500';

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  return (
    <div className={`${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-fade-in`}>
      <span className="text-xl font-bold">{icons[type] || '•'}</span>
      <span>{message}</span>
      <button
        onClick={() => onRemove(id)}
        className="ml-auto font-bold hover:opacity-75"
      >
        ✕
      </button>
    </div>
  );
};

/**
 * Toast Container component
 */
const ToastContainer = () => {
  const { toasts, removeToast } = useInvoice();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-md">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onRemove={removeToast}
        />
      ))}
    </div>
  );
};

export default ToastContainer;
