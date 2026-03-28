import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEstimateById, generateInvoice, downloadInvoicePDF } from '../api/services';
import { useInvoice } from '../context/InvoiceContext';
import ConfirmDialog from '../components/ConfirmDialog';

/**
 * Create Invoice page - Pre-filled form for invoice generation
 */
const CreateInvoice = () => {
  const { estimateId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useInvoice();

  const [estimate, setEstimate] = useState(null);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [generatedInvoice, setGeneratedInvoice] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchEstimate();
  }, [estimateId]);

  const fetchEstimate = async () => {
    try {
      const data = await getEstimateById(estimateId);
      setEstimate(data);
      setLoading(false);
    } catch (err) {
      addToast('Failed to load estimate', 'error');
      setLoading(false);
    }
  };

  const validateEmail = (email) => {
    return /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/.test(email);
  };

  const handleGenerateClick = () => {
    const trimmedEmail = email.trim();
    const newErrors = {};
    if (!trimmedEmail) newErrors.email = 'Email is required';
    if (trimmedEmail && !validateEmail(trimmedEmail)) newErrors.email = 'Invalid email format';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      addToast('Please fix the errors', 'error');
      return;
    }

    setShowConfirm(true);
  };

  const handleConfirmGenerate = async () => {
    setShowConfirm(false);
    setGenerating(true);

    try {
      const invoice = await generateInvoice(estimateId, email.trim());
      setGeneratedInvoice(invoice);
      addToast('Invoice generated successfully!', 'success');
    } catch (err) {
      addToast('Failed to generate invoice', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      const pdfBlob = await downloadInvoicePDF(generatedInvoice.invoiceId);
      const url = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice_${generatedInvoice.invoiceNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      addToast('PDF downloaded successfully', 'success');
    } catch (err) {
      addToast('Failed to download PDF', 'error');
    }
  };

  const handleBackToDashboard = () => {
    navigate('/');
  };

  const handleBackToInvoices = () => {
    navigate('/invoices');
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
          <p className="text-gray-600">Loading estimate...</p>
        </div>
      </div>
    );
  }

  if (!estimate) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          Estimate not found
        </div>
      </div>
    );
  }

  const services = parseServices(estimate.servicesJson);

  if (generatedInvoice) {
    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
            <div className="text-center">
              <div className="text-4xl text-green-500 mb-2">✓</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Invoice Generated Successfully!</h2>
              <p className="text-gray-600">
                Invoice Number: <span className="font-semibold">{generatedInvoice.invoiceNumber}</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Invoice Details</h3>
            <div className="grid gap-3">
              <p><span className="font-semibold text-gray-700">Invoice ID:</span> {generatedInvoice.invoiceId}</p>
              <p><span className="font-semibold text-gray-700">Invoice Number:</span> {generatedInvoice.invoiceNumber}</p>
              <p><span className="font-semibold text-gray-700">Company:</span> {generatedInvoice.companyName}</p>
              <p><span className="font-semibold text-gray-700">Email:</span> {generatedInvoice.email}</p>
              <p><span className="font-semibold text-gray-700">Total Amount:</span> ₹{generatedInvoice.totalAmount.toFixed(2)}</p>
              <p><span className="font-semibold text-gray-700">Status:</span> {generatedInvoice.paymentStatus}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleDownloadPDF}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
            >
              📥 Download PDF
            </button>
            <button
              onClick={handleBackToInvoices}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
            >
              View All Invoices
            </button>
            <button
              onClick={handleBackToDashboard}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Back to Estimates
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Invoice</h1>
        <p className="text-gray-600 mb-8">Generate invoice from estimate</p>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Estimate Details</h2>

          <div className="grid gap-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Company Name</label>
              <input
                type="text"
                value={estimate.companyName}
                disabled
                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Chain ID</label>
                <input
                  type="text"
                  value={estimate.chainId}
                  disabled
                  className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">GST Number</label>
                <input
                  type="text"
                  value={estimate.gstNumber || 'N/A'}
                  disabled
                  className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Services</label>
              <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                {services.length > 0 ? (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 px-2 text-sm font-semibold text-gray-700">Service</th>
                        <th className="text-right py-2 px-2 text-sm font-semibold text-gray-700">Qty</th>
                        <th className="text-right py-2 px-2 text-sm font-semibold text-gray-700">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((service, idx) => (
                        <tr key={idx} className="border-b last:border-b-0">
                          <td className="py-2 px-2 text-sm text-gray-600">{service.name}</td>
                          <td className="text-right py-2 px-2 text-sm text-gray-600">{service.quantity}</td>
                          <td className="text-right py-2 px-2 text-sm font-semibold text-gray-600">₹{service.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-gray-600">No services</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Total Amount</label>
              <input
                type="text"
                value={`₹${estimate.totalAmount.toFixed(2)}`}
                disabled
                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed font-bold text-lg"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Invoice Information</h2>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors({ ...errors, email: null });
                }
              }}
              placeholder="Enter email address"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            <p className="text-gray-600 text-sm mt-1">Invoice will be sent to this email</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleGenerateClick}
            disabled={generating}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition disabled:cursor-not-allowed"
          >
            {generating ? 'Generating...' : 'Generate Invoice'}
          </button>
          <button
            onClick={handleBackToDashboard}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Cancel
          </button>
        </div>

        <ConfirmDialog
          isOpen={showConfirm}
          title="Confirm Invoice Generation"
          message={`Generate invoice for ${estimate.companyName} and send to ${email}?`}
          confirmText="Generate"
          onConfirm={handleConfirmGenerate}
          onCancel={() => setShowConfirm(false)}
        />
      </div>
    </div>
  );
};

export default CreateInvoice;
