import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Loader from './components/Loader';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import { AnimatePresence, motion } from 'framer-motion';

// Scroll to top on every route change
const ScrollToTopOnNavigate = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Route wrapper for animated entry/exit
const AnimatedRouteWrapper = ({ children }) => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="flex-grow w-full"
    >
      {children}
    </motion.main>
  );
};

const AppContent = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-main-theme text-txt-main relative transition-colors duration-300">
      <ScrollToTopOnNavigate />
      <Navbar />
      
      {/* Route Animation Wrapper */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <AnimatedRouteWrapper>
                <Home />
              </AnimatedRouteWrapper>
            }
          />
          <Route
            path="/projects"
            element={
              <AnimatedRouteWrapper>
                <Projects />
              </AnimatedRouteWrapper>
            }
          />
          <Route
            path="/experience"
            element={
              <AnimatedRouteWrapper>
                <Experience />
              </AnimatedRouteWrapper>
            }
          />
          <Route
            path="/contact"
            element={
              <AnimatedRouteWrapper>
                <Contact />
              </AnimatedRouteWrapper>
            }
          />
        </Routes>
      </AnimatePresence>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <Loader />
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
