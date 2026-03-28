import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ToastContainer from './components/Toast';
import EstimateDashboard from './pages/EstimateDashboard';
import CreateInvoice from './pages/CreateInvoice';
import InvoiceDashboard from './pages/InvoiceDashboard';
import UpdateInvoice from './pages/UpdateInvoice';
import { InvoiceProvider } from './context/InvoiceContext';

/**
 * Main App component with routing
 */
function App() {
  return (
    <InvoiceProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="flex h-screen bg-gray-100">
          <Sidebar />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<EstimateDashboard />} />
              <Route path="/create-invoice/:estimateId" element={<CreateInvoice />} />
              <Route path="/invoices" element={<InvoiceDashboard />} />
              <Route path="/update-invoice/:invoiceId" element={<UpdateInvoice />} />
            </Routes>
          </main>
        </div>
        <ToastContainer />
      </Router>
    </InvoiceProvider>
  );
}

export default App;
