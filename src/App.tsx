/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useLocation, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import PracticeAreas from './pages/PracticeAreas';
import Cases from './pages/Cases';
import Contact from './pages/Contact';
import ServiceDetail from './pages/ServiceDetail';

import CaseDetail from './pages/CaseDetail';

export type Language = 'en' | 'zh';

export default function App() {
  const [lang, setLang] = useState<Language>('zh');
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 font-sans selection:bg-blue-900/20">
      <div className="relative z-10">
        <Navbar lang={lang} setLang={setLang} />
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/about" element={<AboutPage lang={lang} />} />
          <Route path="/practice-areas" element={<PracticeAreas lang={lang} />} />
          <Route path="/service/:id" element={<ServiceDetail lang={lang} />} />
          <Route path="/cases" element={<Cases lang={lang} />} />
          <Route path="/case/:id" element={<CaseDetail lang={lang} />} />
          <Route path="/contact" element={<Contact lang={lang} />} />
        </Routes>
        <Footer lang={lang} />
      </div>
    </div>
  );
}
