import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllEstimates } from '../api/services';
import { useInvoice } from '../context/InvoiceContext';

/**
 * Estimate Dashboard - Display all estimates with option to generate invoices
 */
const EstimateDashboard = () => {
  const navigate = useNavigate();
  const { addToast } = useInvoice();
  const [estimates, setEstimates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEstimates();
  }, []);

  const fetchEstimates = async () => {
    try {
      setLoading(true);
      const data = await getAllEstimates();
      setEstimates(data);
      setError(null);
    } catch (err) {
      setError('Failed to load estimates');
      addToast('Failed to load estimates', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateInvoice = (estimateId) => {
    navigate(`/create-invoice/${estimateId}`);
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
          <p className="text-gray-600">Loading estimates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Estimate Dashboard</h1>
        <p className="text-gray-600">Manage estimates and generate invoices</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {estimates.length === 0 ? (
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <p className="text-gray-600 text-lg mb-2">No estimates found</p>
          <p className="text-gray-500">Create an estimate to get started</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {estimates.map(estimate => {
            const services = parseServices(estimate.servicesJson);
            return (
              <div
                key={estimate.estimateId}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border-l-4 border-blue-500"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {estimate.companyName}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Chain ID: <span className="font-semibold">{estimate.chainId}</span>
                  </p>
                </div>

                {estimate.gstNumber && (
                  <p className="text-sm text-gray-600 mb-3">
                    GST: {estimate.gstNumber}
                  </p>
                )}

                <div className="mb-4 bg-gray-50 p-3 rounded">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Services:</p>
                  {services.length > 0 ? (
                    <ul className="text-sm space-y-1">
                      {services.map((service, idx) => (
                        <li key={idx} className="text-gray-600 flex justify-between">
                          <span>{service.name}</span>
                          <span className="font-semibold">₹{service.amount}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500">No services</p>
                  )}
                </div>

                <div className="border-t pt-4 mb-4">
                  <p className="text-lg font-bold text-gray-800">
                    Total: ₹{estimate.totalAmount.toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() => handleGenerateInvoice(estimate.estimateId)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
                >
                  Generate Invoice
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default EstimateDashboard;
