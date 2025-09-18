import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BuyerDashboard from './pages/BuyerDashboard';
import SellerDashboard from './pages/SellerDashboard';
import InspectorDashboard from './pages/InspectorDashboard';
import LandsPage from './pages/LandsPage';
import LandDetailsPage from './pages/LandDetailsPage';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in (in a real app, this would check localStorage or make an API call)
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header user={user} onLogout={handleLogout} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="/register" element={<RegisterPage onLogin={handleLogin} />} />
            <Route path="/lands" element={<LandsPage user={user} />} />
            <Route path="/land/:id" element={<LandDetailsPage user={user} />} />
            
            {/* Protected routes */}
            <Route 
              path="/buyer/dashboard" 
              element={<BuyerDashboard user={user} />} 
            />
            <Route 
              path="/seller/dashboard" 
              element={<SellerDashboard user={user} />} 
            />
            <Route 
              path="/inspector/dashboard" 
              element={<InspectorDashboard user={user} />} 
            />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
