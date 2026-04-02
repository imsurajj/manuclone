import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import AgentsPage from './pages/AgentsPage';
import PricingPage from './pages/PricingPage';
import FeaturesPage from './pages/FeaturesPage';
import MemoryPage from './pages/MemoryPage';
import IntegrationsPage from './pages/IntegrationsPage';
import AppMemoryPage from './pages/AppMemoryPage';
import AppIntegrationsPage from './pages/AppIntegrationsPage';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/memory" element={<MemoryPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/app" element={<Dashboard />} />
          <Route path="/app/agents" element={<AgentsPage />} />
          <Route path="/app/memory" element={<AppMemoryPage />} />
          <Route path="/app/integrations" element={<AppIntegrationsPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
