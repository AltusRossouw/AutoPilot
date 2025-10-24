import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Onboarding
import Welcome from './components/Onboarding/Welcome';
import VehicleInput from './components/Onboarding/VehicleInput';
import Confirmation from './components/Onboarding/Confirmation';

// Main App
import Dashboard from './components/Dashboard/Dashboard';
import Maintenance from './components/Maintenance/Maintenance';
import Repair from './components/Repair/Repair';
import ProblemDetail from './components/Repair/ProblemDetail';
import AIChat from './components/AIChat/AIChat';
import Settings from './components/Settings/Settings';

import './App.css';

function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const currentVehicle = localStorage.getItem('currentVehicle');
    setHasCompletedOnboarding(!!currentVehicle);
  }, []);

  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Onboarding Routes */}
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/vehicle-input" element={<VehicleInput />} />
            <Route path="/confirmation" element={<Confirmation />} />

            {/* Main App Routes */}
            <Route 
              path="/dashboard" 
              element={hasCompletedOnboarding ? <Dashboard /> : <Navigate to="/welcome" />} 
            />
            <Route 
              path="/maintenance" 
              element={hasCompletedOnboarding ? <Maintenance /> : <Navigate to="/welcome" />} 
            />
            <Route 
              path="/repair" 
              element={hasCompletedOnboarding ? <Repair /> : <Navigate to="/welcome" />} 
            />
            <Route 
              path="/repair/:problemId" 
              element={hasCompletedOnboarding ? <ProblemDetail /> : <Navigate to="/welcome" />} 
            />
            <Route 
              path="/ai-chat" 
              element={hasCompletedOnboarding ? <AIChat /> : <Navigate to="/welcome" />} 
            />
            <Route 
              path="/settings" 
              element={hasCompletedOnboarding ? <Settings /> : <Navigate to="/welcome" />} 
            />

            {/* Default Route */}
            <Route 
              path="/" 
              element={hasCompletedOnboarding ? <Navigate to="/dashboard" /> : <Navigate to="/welcome" />} 
            />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
