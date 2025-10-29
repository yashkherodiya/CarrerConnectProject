import React, { useState } from "react";
import { Navigate } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Context
import { AuthProvider } from "./context/AuthContext";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthModal from "./components/AuthModal";

// Pages
import Internships from "./pages/Internships";
import Placements from "./pages/Placements";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const openAuthModal = () => {
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const handleAuthRequired = () => {
    openAuthModal();
  };

  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar onAuthRequired={openAuthModal} />
          
          <Routes>
            {/* Home page - Public */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Stats />
                  <Features />
                  <HowItWorks />
                  <Testimonials />
                  <CTA />
                </>
              }
            />

            {/* Protected Routes - Show auth modal when not logged in */}
            <Route 
              path="/internships" 
              element={
                <ProtectedRoute onAuthRequired={handleAuthRequired}>
                  <Internships />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/placements" 
              element={
                <ProtectedRoute onAuthRequired={handleAuthRequired}>
                  <Placements />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/about" 
              element={
                <ProtectedRoute onAuthRequired={handleAuthRequired}>
                  <About />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/contact" 
              element={
                <ProtectedRoute onAuthRequired={handleAuthRequired}>
                  <Contact />
                </ProtectedRoute>
              } 
            />

            {/* Catch all route - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer />

          {/* Auth Modal */}
          <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;