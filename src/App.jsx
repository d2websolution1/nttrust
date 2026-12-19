import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProgramsPage from './pages/ProgramsPage';
import ImpactPage from './pages/ImpactPage';
import TeamPage from './pages/TeamPage';
import VolunteerPage from './pages/VolunteerPage';
import DonatePage from './pages/DonatePage';
import ContactPage from './pages/ContactPage';
import EducationPage from './pages/services/EducationPage';
import WomenEmpowermentPage from './pages/services/WomenEmpowermentPage';
import HealthcarePage from './pages/services/HealthcarePage';
import FoodSecurityPage from './pages/services/FoodSecurityPage';
import GreenWarriorsPage from './pages/services/GreenWarriorsPage';
import CommunityWelfarePage from './pages/services/CommunityWelfarePage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-cream text-text-primary">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/services/education" element={<EducationPage />} />
            <Route path="/services/women-empowerment" element={<WomenEmpowermentPage />} />
            <Route path="/services/healthcare" element={<HealthcarePage />} />
            <Route path="/services/food-security" element={<FoodSecurityPage />} />
            <Route path="/services/green-warriors" element={<GreenWarriorsPage />} />
            <Route path="/services/community-welfare" element={<CommunityWelfarePage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/volunteer" element={<VolunteerPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <Footer />
        <WhatsAppFloat />
      </div>
    </BrowserRouter>
  );
}
