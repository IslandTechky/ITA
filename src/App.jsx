import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProtectedRoute from '@/components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

import Home from '@/pages/Home';
import InvoiceView from '@/pages/InvoiceView';
import PaymentSuccess from '@/pages/PaymentSuccess';

// Payments admin
import PaymentsLogin from '@/pages/payments/Login';
import Dashboard from '@/pages/payments/Dashboard';
import CreateRequest from '@/pages/payments/CreateRequest';
import InvoiceList from '@/pages/payments/InvoiceList';
import PaymentSettings from '@/pages/payments/Settings';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#020617]">
        <div className="w-8 h-8 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') return <UserNotRegisteredError />;
    if (authError.type === 'auth_required') { navigateToLogin(); return null; }
  }

  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/invoice/:id" element={<InvoiceView />} />
      <Route path="/payment-success" element={<PaymentSuccess />} />

      {/* Auth */}
      <Route path="/payments/login" element={<PaymentsLogin />} />

      {/* Protected Admin */}
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/payments/login" replace />} />}>
        <Route path="/payments/admin" element={<Dashboard />} />
        <Route path="/payments/admin/create" element={<CreateRequest />} />
        <Route path="/payments/admin/invoices" element={<InvoiceList title="All Invoices" />} />
        <Route path="/payments/admin/paid" element={<InvoiceList filter="deposit_paid" title="Paid Invoices" />} />
        <Route path="/payments/admin/outstanding" element={<InvoiceList filter="unpaid" title="Outstanding" />} />
        <Route path="/payments/admin/cancelled" element={<InvoiceList filter="cancelled" title="Cancelled" />} />
        <Route path="/payments/admin/settings" element={<PaymentSettings />} />
      </Route>

      {/* Legacy redirect */}
      <Route path="/admin/invoices" element={<Navigate to="/payments/admin/invoices" replace />} />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App