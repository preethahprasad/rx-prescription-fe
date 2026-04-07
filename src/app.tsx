import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppContext } from './shared/context/app-context';
import LoginPage from './features/auth/components/login-page';
import PrescriptionsPage from './features/prescriptions/components/prescriptions-page';
import AddressPage from './features/cart/components/address-page';
import CheckoutPage from './features/cart/components/checkout-page';

interface ProtectedRouteProps {
  readonly children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAppContext();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const CartRequiredRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, cartItems } = useAppContext();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  if (cartItems.length === 0) {
    return <Navigate to="/prescriptions" replace />;
  }
  return <>{children}</>;
};

const AddressRequiredRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, cartItems, address } = useAppContext();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  if (cartItems.length === 0) {
    return <Navigate to="/prescriptions" replace />;
  }
  if (!address) {
    return <Navigate to="/address" replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route
        path="/prescriptions"
        element={
          <ProtectedRoute>
            <PrescriptionsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/address"
        element={
          <CartRequiredRoute>
            <AddressPage />
          </CartRequiredRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <AddressRequiredRoute>
            <CheckoutPage />
          </AddressRequiredRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);

export default App;
