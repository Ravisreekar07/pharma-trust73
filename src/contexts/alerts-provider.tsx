
'use client';

import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import type { Alert } from '@/lib/types';

interface AlertsContextType {
  alerts: Alert[];
  addAlert: (alert: Alert) => void;
  removeAlert: (alertId: string) => void;
  clearAlerts: () => void;
}

const AlertsContext = createContext<AlertsContextType | undefined>(undefined);

export function AlertsProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const addAlert = useCallback((newAlert: Alert) => {
    setAlerts((prevAlerts) => {
      const existingAlertIndex = prevAlerts.findIndex((alert) => alert.id === newAlert.id);
      if (existingAlertIndex > -1) {
        const updatedAlerts = [...prevAlerts];
        updatedAlerts[existingAlertIndex] = newAlert;
        return updatedAlerts;
      }
      return [newAlert, ...prevAlerts];
    });
  }, []);

  const removeAlert = useCallback((alertId: string) => {
    setAlerts((prevAlerts) => prevAlerts.filter((alert) => alert.id !== alertId));
  }, []);

  const clearAlerts = useCallback(() => {
    setAlerts([]);
  }, []);

  return (
    <AlertsContext.Provider value={{ alerts, addAlert, removeAlert, clearAlerts }}>
      {children}
    </AlertsContext.Provider>
  );
}

export const useAlerts = () => {
  const context = useContext(AlertsContext);
  if (context === undefined) {
    throw new Error('useAlerts must be used within an AlertsProvider');
  }
  return context;
};
