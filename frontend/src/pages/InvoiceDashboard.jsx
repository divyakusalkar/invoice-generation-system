import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllInvoices, searchInvoices, deleteInvoice, downloadInvoicePDF } from '../api/services';
import { useInvoice } from '../context/InvoiceContext';
import ConfirmDialog from '../components/ConfirmDialog';

/**
 * Invoice Dashboard - Display all invoices with search, edit, and delete options
 */
const InvoiceDashboard = () => {
  const navigate = useNavigate();
  const { addToast } = useInvoice();

  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const data = await getAllInvoices();
      setInvoices(data);
    } catch (err) {
      addToast('Failed to load invoices', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (!term.trim()) {
      fetchInvoices();
      return;
    }

    try {
      const results = await searchInvoices(term);
      setInvoices(results);
    } catch (err) {
      addToast('Search failed', 'error');
    }
  };

  const handleEdit = (invoiceId) => {
    navigate(`/update-invoice/${invoiceId}`);
  };

  const handleDeleteClick = (invoice) => {
    setSelectedInvoice(invoice);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    setShowDeleteConfirm(false);
    try {
      await deleteInvoice(selectedInvoice.invoiceId);
      setInvoices(invoices.filter(inv => inv.invoiceId !== selectedInvoice.invoiceId));
      addToast('Invoice deleted successfully', 'success');
      setSelectedInvoice(null);
    } catch (err) {
      addToast('Failed to delete invoice', 'error');
    }
  };

  const handleDownloadPDF = async (invoiceId, invoiceNumber) => {
    try {
      const pdfBlob = await downloadInvoicePDF(invoiceId);
      const url = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice_${invoiceNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      addToast('PDF downloaded successfully', 'success');
    } catch (err) {
      addToast('Failed to download PDF', 'error');
    }
  };

  const parseServices = (servicesJson) => {
    try {
      return JSON.parse(servicesJson);
    } catch {
      return [];
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading invoices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Invoice Dashboard</h1>
        <p className="text-gray-600">Manage and track all invoices</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <input
          type="text"
          placeholder="Search by Invoice Number, Estimate ID, Chain ID, or Company Name..."
          value={searchTerm}
          onChange={handleSearch}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {invoices.length === 0 ? (
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <p className="text-gray-600 text-lg mb-2">No invoices found</p>
          <p className="text-gray-500">Generate an invoice from estimate dashboard to get started</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <tr>
                <th className="px-6 py-4 text-left font-semibold">Invoice Number</th>
                <th className="px-6 py-4 text-left font-semibold">Estimate ID</th>
                <th className="px-6 py-4 text-left font-semibold">Company Name</th>
                <th className="px-6 py-4 text-left font-semibold">Chain ID</th>
                <th className="px-6 py-4 text-right font-semibold">Total Amount</th>
                <th className="px-6 py-4 text-left font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice, idx) => (
                <tr
                  key={invoice.invoiceId}
                  className={`border-b hover:bg-blue-50 transition ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                >
                  <td className="px-6 py-4 font-semibold text-blue-600">
                    {invoice.invoiceNumber}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {invoice.estimateId}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {invoice.companyName}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {invoice.chainId}
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-gray-800">
                    ₹{invoice.totalAmount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      invoice.paymentStatus === 'PAID'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {invoice.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => handleDownloadPDF(invoice.invoiceId, invoice.invoiceNumber)}
                        className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-sm rounded transition"
                        title="Download PDF"
                      >
                        📥
                      </button>
                      <button
                        onClick={() => handleEdit(invoice.invoiceId)}
                        className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded transition"
                        title="Edit Email"
                      >
                        ✎
                      </button>
                      <button
                        onClick={() => handleDeleteClick(invoice)}
                        className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition"
                        title="Delete"
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Delete Invoice"
        message={`Are you sure you want to delete invoice ${selectedInvoice?.invoiceNumber}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        isDanger={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setShowDeleteConfirm(false);
          setSelectedInvoice(null);
        }}
      />
    </div>
  );
};

export default InvoiceDashboard;
