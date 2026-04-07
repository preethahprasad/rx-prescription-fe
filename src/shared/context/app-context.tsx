import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Prescription } from '../../features/prescriptions/models/prescription.model';
import { VALID_EMAIL, VALID_PASSWORD } from '../constants/app.constants';

export interface AddressData {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone: string;
  readonly addressLine1: string;
  readonly addressLine2: string;
  readonly city: string;
  readonly state: string;
  readonly zip: string;
}

interface AppState {
  readonly isAuthenticated: boolean;
  readonly cartItems: ReadonlyArray<Prescription>;
  readonly address: AddressData | null;
}

interface AppContextValue extends AppState {
  readonly login: (email: string, password: string) => boolean;
  readonly logout: () => void;
  readonly addToCart: (items: ReadonlyArray<Prescription>) => void;
  readonly removeFromCart: (id: number) => void;
  readonly clearCart: () => void;
  readonly saveAddress: (data: AddressData) => void;
  readonly clearAddress: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cartItems, setCartItems] = useState<ReadonlyArray<Prescription>>([]);
  const [address, setAddress] = useState<AddressData | null>(null);

  const login = useCallback((email: string, password: string): boolean => {
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setCartItems([]);
    setAddress(null);
  }, []);

  const addToCart = useCallback((items: ReadonlyArray<Prescription>) => {
    setCartItems(items);
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const saveAddress = useCallback((data: AddressData) => {
    setAddress(data);
  }, []);

  const clearAddress = useCallback(() => {
    setAddress(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        cartItems,
        address,
        login,
        logout,
        addToCart,
        removeFromCart,
        clearCart,
        saveAddress,
        clearAddress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
