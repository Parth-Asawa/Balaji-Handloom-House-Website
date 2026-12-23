import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { EnquiryProvider } from './context/EnquiryContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryDrawer } from './components/EnquiryDrawer';
import Home from './pages/Home';
import Collections from './pages/Collections';
import RoomVisualizer from './pages/RoomVisualizer';
import Lookbook from './pages/Lookbook';
import About from './pages/About';
import Privacy from './pages/Privacy';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function CommunityRedirect() {
  useEffect(() => {
    window.location.replace('https://chat.whatsapp.com/C7SBQkQTN342DzkWGWNNV2');
  }, []);
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-lg font-semibold text-[#2B1B17]">Opening Balaji Handloom House WhatsApp Community...</p>
      <a
        href="https://chat.whatsapp.com/C7SBQkQTN342DzkWGWNNV2"
        className="mt-4 px-5 py-2.5 rounded-full bg-[#25D366] text-white font-semibold text-sm"
      >
        Tap here if not redirected
      </a>
    </div>
  );
}

function App() {
  return (
    <EnquiryProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAF6F0]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/collections/:category" element={<Collections />} />
              <Route path="/room-visualizer" element={<RoomVisualizer />} />
              <Route path="/lookbook" element={<Lookbook />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/community" element={<CommunityRedirect />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <EnquiryDrawer />
        </div>
      </Router>
    </EnquiryProvider>
  );
}

export default App;
