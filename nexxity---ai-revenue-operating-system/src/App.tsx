import { Canvas } from '@react-three/fiber';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Loader } from './components/Loader';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Features } from './pages/Features';
import { WHATSAPP_LINK } from './constants';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleGetStarted = () => {
    window.open(WHATSAPP_LINK, '_blank');
  };

  return (
    <Router>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="loader" />}
      </AnimatePresence>

      <div className="relative bg-background overflow-x-hidden">
        <Navbar onGetStarted={handleGetStarted} />
        
        <Routes>
          <Route path="/" element={<Home onGetStarted={handleGetStarted} />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
