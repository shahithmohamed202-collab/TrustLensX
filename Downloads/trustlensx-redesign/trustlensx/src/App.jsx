import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './styles/globals.css';

import AnimatedBackground from './components/layout/AnimatedBackground.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import Navbar from './components/layout/Navbar.jsx';

import Dashboard from './pages/Dashboard.jsx';
import URLDetector from './pages/URLDetector.jsx';
import DeepfakeDetector from './pages/DeepfakeDetector.jsx';
import CursorGlow from "./components/layout/CursorGlow";
import {
  JobDetector,
  TrustPassport,
  ScamTimeline,
  AIAssistant,
  Analytics,
} from './pages/OtherPages.jsx';

const PAGE_MAP = {
  'dashboard': Dashboard,
  'url-detector': URLDetector,
  'deepfake': DeepfakeDetector,
  'job-detector': JobDetector,
  'trust-passport': TrustPassport,
  'scam-timeline': ScamTimeline,
  'ai-assistant': AIAssistant,
  'analytics': Analytics,
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const PageComponent = PAGE_MAP[activePage] || Dashboard;

  return (
    <div style={{ minHeight: '100vh', background: '#050816', position: 'relative' }}>
      {/* Animated canvas background */}
      <AnimatedBackground />

      {/* Cursor glow effect */}
      <CursorGlow />

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Top Navbar */}
      <Navbar
        activePage={activePage}
        onMobileMenuOpen={() => setMobileOpen(true)}
      />

      {/* Main content area */}
      <div style={{
        marginLeft: '292px',
        marginTop: '92px',
        marginRight: '16px',
        marginBottom: '32px',
        position: 'relative',
        zIndex: 1,
      }} className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <PageComponent onNavigate={setActivePage} />
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .main-content {
            margin-left: 16px !important;
          }
          .desktop-sidebar {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
