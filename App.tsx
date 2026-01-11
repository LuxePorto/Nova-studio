import React, { useState, useEffect, useLayoutEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServicesPage from './pages/Services';
import WorkPage from './pages/Work';
import AboutPage from './pages/About';
import ContactPage from './pages/Contact';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import BackToTopButton from './components/BackToTopButton';
import CaseStudyPage from './pages/CaseStudy';
import InsightsPage from './pages/InsightsPage';
import ArticlePage from './pages/ArticlePage';
import JsonLd from './components/JsonLd';

const getCurrentPath = () => {
  const hash = window.location.hash;
  // Remove '#' or '#/' from the beginning
  return hash.replace(/^#\/?/, '');
};

const App: React.FC = () => {
  const [path, setPath] = useState(getCurrentPath());
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // One-time setup effects for preloader, device detection, and routing
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);
    if (!isTouch) {
        document.body.classList.add('no-touch');
    }

    const handleHashChange = () => {
      setPath(getCurrentPath());
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
  
  // Scroll to top when path changes, before the browser paints the new page
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  // Re-initialize scroll animations on new page elements after paint
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const elementsToAnimate = document.querySelectorAll('.scroll-fade-in-up');
    elementsToAnimate.forEach(el => observer.observe(el));
    
    return () => {
      elementsToAnimate.forEach(el => observer.unobserve(el));
    };
  }, [path]);

  const handleNav = (hash: string) => {
    window.location.hash = hash;
  };

  const renderPage = () => {
    const pathSegments = path.split('/');
    
    if (pathSegments[0] === 'work' && pathSegments[1]) {
        const projectId = parseInt(pathSegments[1], 10);
        if (!isNaN(projectId)) {
            return <CaseStudyPage projectId={projectId} handleNav={handleNav} />;
        }
    }
    
    if (pathSegments[0] === 'insights' && pathSegments[1]) {
        const articleId = parseInt(pathSegments[1], 10);
        if (!isNaN(articleId)) {
            return <ArticlePage articleId={articleId} />;
        }
    }
    
    switch (path) {
      case 'services':
        return <ServicesPage />;
      case 'work':
        return <WorkPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'insights':
        return <InsightsPage />;
      default:
        // Handles home (path === '') and any other unknown routes
        return <Home />;
    }
  };
  
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nova Studio",
    "url": "https://novastudio.example.com/",
    "logo": "https://novastudio.example.com/logo.svg", // Placeholder for your logo URL
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "hello@novastudio.com",
      "contactType": "customer service"
    },
    "sameAs": [
      // Placeholder URLs for your social media profiles
      "https://instagram.com/novastudio",
      "https://linkedin.com/company/novastudio",
      "https://x.com/novastudio"
    ]
  };

  return (
    <div className="bg-primary text-dark font-sans antialiased">
      <JsonLd data={organizationSchema} />
      <Preloader isLoading={isLoading} />
      {!isTouchDevice && <CustomCursor />}
      <div className={`relative z-10 transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Header handleNav={handleNav} />
        <main>
          {/* Using path as key ensures page transition animation triggers on route change */}
          <div key={path} className="page-transition">
            {renderPage()}
          </div>
        </main>
        <Footer handleNav={handleNav} />
      </div>
      <BackToTopButton />
    </div>
  );
};

export default App;