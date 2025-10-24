import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [currentVehicle, setCurrentVehicle] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [maintenanceRecords, setMaintenanceRecords] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedVehicle = localStorage.getItem('currentVehicle');
    const storedVehicles = localStorage.getItem('vehicles');
    const storedMaintenance = localStorage.getItem('maintenanceRecords');
    const storedChat = localStorage.getItem('chatHistory');

    if (storedVehicle) setCurrentVehicle(JSON.parse(storedVehicle));
    if (storedVehicles) setVehicles(JSON.parse(storedVehicles));
    if (storedMaintenance) setMaintenanceRecords(JSON.parse(storedMaintenance));
    if (storedChat) setChatHistory(JSON.parse(storedChat));
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (currentVehicle) {
      localStorage.setItem('currentVehicle', JSON.stringify(currentVehicle));
    }
  }, [currentVehicle]);

  useEffect(() => {
    localStorage.setItem('vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('maintenanceRecords', JSON.stringify(maintenanceRecords));
  }, [maintenanceRecords]);

  useEffect(() => {
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
  }, [chatHistory]);

  const addVehicle = (vehicle) => {
    const newVehicle = { ...vehicle, id: Date.now() };
    setVehicles([...vehicles, newVehicle]);
    setCurrentVehicle(newVehicle);
    return newVehicle;
  };

  const updateVehicle = (vehicleId, updates) => {
    setVehicles(vehicles.map(v => v.id === vehicleId ? { ...v, ...updates } : v));
    if (currentVehicle?.id === vehicleId) {
      setCurrentVehicle({ ...currentVehicle, ...updates });
    }
  };

  const deleteVehicle = (vehicleId) => {
    setVehicles(vehicles.filter(v => v.id !== vehicleId));
    if (currentVehicle?.id === vehicleId) {
      setCurrentVehicle(vehicles[0] || null);
    }
  };

  const addMaintenanceRecord = (record) => {
    setMaintenanceRecords([...maintenanceRecords, { ...record, id: Date.now() }]);
  };

  const addChatMessage = (message) => {
    setChatHistory([...chatHistory, { ...message, timestamp: Date.now() }]);
  };

  const clearChatHistory = () => {
    setChatHistory([]);
  };

  const value = {
    currentVehicle,
    setCurrentVehicle,
    vehicles,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    maintenanceRecords,
    addMaintenanceRecord,
    chatHistory,
    addChatMessage,
    clearChatHistory
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
