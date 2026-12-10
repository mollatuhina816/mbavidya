import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import HomePage from './pages/HomePage';
import IemLandingPage from './pages/IemLandingPage';
import BibsLandingPage from './pages/BibsLandingPage';
import EiilmLandingPage from './pages/EiilmLandingPage';
import CounsellorApplicationPage from './pages/CounsellorApplicationPage';
import ThankYouPage from './pages/ThankYouPage';
import AdminDashboard from './pages/AdminDashboard';
import IntroSplash from './components/IntroSplash';
import FloatingContactToggle from './components/FloatingContactToggle';
import FloatingShortsWidget from './components/FloatingShortsWidget';

function AppShell() {
  const location = useLocation();
  const [introFinished, setIntroFinished] = useState(() => location.pathname !== '/');

  const isAdminRoute = location.pathname.startsWith('/admin');
  const isThankYouRoute = location.pathname.startsWith('/thank-you');
  const isHomePage = location.pathname === '/';

  return (
    <>
      {!introFinished && isHomePage && (
        <IntroSplash onComplete={() => setIntroFinished(true)} />
      )}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/iem" element={<IemLandingPage />} />
        <Route path="/iem/" element={<IemLandingPage />} />
        <Route path="/bibs" element={<BibsLandingPage />} />
        <Route path="/bibs/" element={<BibsLandingPage />} />
        <Route path="/eiilm" element={<EiilmLandingPage />} />
        <Route path="/eiilm/" element={<EiilmLandingPage />} />
        <Route path="/counsellor-application" element={<CounsellorApplicationPage />} />
        <Route path="/counsellor-application/" element={<CounsellorApplicationPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Real Dynamic URLs for All Subpages & College Detail Pages */}
        <Route path="/colleges" element={<HomePage initialSubpage="colleges-directory" />} />
        <Route path="/colleges/:slug" element={<HomePage isCollegeDetail />} />
        <Route path="/pgdm-executive" element={<HomePage initialSubpage="pgdm-executive" />} />
        <Route path="/gd-pi-prep" element={<HomePage initialSubpage="gd-pi-prep" />} />
        <Route path="/interview-suite" element={<HomePage initialSubpage="interview-suite" />} />
        <Route path="/management-times" element={<HomePage initialSubpage="management-times" />} />
        <Route path="/teachers-on-board" element={<HomePage initialSubpage="teachers-on-board" />} />
        <Route path="/our-pride" element={<HomePage initialSubpage="our-pride" />} />
        <Route path="/global-mba" element={<HomePage initialSubpage="global-mba" />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Floating Shorts only on Homepage (/); Call & WhatsApp visible on all public pages */}
      {!isAdminRoute && !isThankYouRoute && (
        <>
          {isHomePage && <FloatingShortsWidget />}
          <FloatingContactToggle />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </SiteDataProvider>
  );
}
