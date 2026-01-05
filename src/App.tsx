import React, { useState } from 'react';
import { Home } from './components/Home';
import { About } from './components/About';
import { Academics } from './components/Academics';
import { Programs } from './components/Programs';
import { Admissions } from './components/Admissions';
import { Facilities } from './components/Facilities';
import { Contact } from './components/Contact';
import { Navigation } from './components/Navigation';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'academics':
        return <Academics />;
      case 'programs':
        return <Programs />;
      case 'admissions':
        return <Admissions />;
      case 'facilities':
        return <Facilities />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <BackToTop />
    </div>
  );
}