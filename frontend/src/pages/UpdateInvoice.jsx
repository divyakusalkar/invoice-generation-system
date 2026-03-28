import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getInvoiceById, updateInvoiceEmail } from '../api/services';
import { useInvoice } from '../context/InvoiceContext';

/**
 * Update Invoice page - Edit invoice email
 */
const UpdateInvoice = () => {
  const { invoiceId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useInvoice();

  const [invoice, setInvoice] = useState(null);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchInvoice();
  }, [invoiceId]);

  const fetchInvoice = async () => {
    try {
      const data = await getInvoiceById(invoiceId);
      setInvoice(data);
      setEmail(data.email);
      setLoading(false);
    } catch (err) {
      addToast('Failed to load invoice', 'error');
      setLoading(false);
    }
  };

  const validateEmail = (email) => {
    return /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!email.trim()) newErrors.email = 'Email is required';
    if (email && !validateEmail(email)) newErrors.email = 'Invalid email format';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      addToast('Please fix the errors', 'error');
      return;
    }

    setUpdating(true);
    try {
      await updateInvoiceEmail(invoiceId, email);
      addToast('Invoice updated successfully', 'success');
      navigate('/invoices');
    } catch (err) {
      addToast('Failed to update invoice', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const handleCancel = () => {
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
          <p className="text-gray-600">Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          Invoice not found
        </div>
      </div>
    );
  }

  const services = parseServices(invoice.servicesJson);

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Edit Invoice</h1>
        <p className="text-gray-600 mb-8">Update invoice email address</p>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Invoice Details</h2>

          <div className="grid gap-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Invoice Number</label>
              <input
                type="text"
                value={invoice.invoiceNumber}
                disabled
                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={invoice.companyName}
                  disabled
                  className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Chain ID</label>
                <input
                  type="text"
                  value={invoice.chainId}
                  disabled
                  className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Services</label>
              <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                {services.length > 0 ? (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 px-2 font-semibold text-gray-700">Service</th>
                        <th className="text-right py-2 px-2 font-semibold text-gray-700">Qty</th>
                        <th className="text-right py-2 px-2 font-semibold text-gray-700">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((service, idx) => (
                        <tr key={idx} className="border-b last:border-b-0">
                          <td className="py-2 px-2 text-gray-600">{service.name}</td>
                          <td className="text-right py-2 px-2 text-gray-600">{service.quantity}</td>
                          <td className="text-right py-2 px-2 font-semibold text-gray-600">₹{service.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-gray-600 text-sm">No services</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Total Amount</label>
              <input
                type="text"
                value={`₹${invoice.totalAmount.toFixed(2)}`}
                disabled
                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed font-bold text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Status</label>
              <input
                type="text"
                value={invoice.paymentStatus}
                disabled
                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Update Email Address</h3>
            {/* Note: Only email can be edited per requirements */}
            <p className="text-sm text-gray-600 mb-4">
              To modify other invoice details, please update the estimate and regenerate the invoice.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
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
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={updating}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition disabled:cursor-not-allowed"
                >
                  {updating ? 'Updating...' : 'Update Email'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateInvoice;
