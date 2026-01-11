import React, { useState, useEffect } from 'react';

const NovaLogo: React.FC = () => (
  <div className="flex items-center space-x-2">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-dark">
      <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
    <span className="font-bold text-xl text-dark font-serif">Nova</span>
  </div>
);

const AnimatedHamburger: React.FC<{ isOpen: boolean; onClick: () => void }> = ({ isOpen, onClick }) => (
    <button onClick={onClick} className={`hamburger ${isOpen ? 'is-active' : ''} z-50`} aria-label="Menu" aria-controls="navigation">
        <div className="hamburger-box">
            <div className="hamburger-inner"></div>
        </div>
    </button>
);

const FullScreenMenu: React.FC<{ isOpen: boolean; handleNav: (path: string) => void; closeMenu: () => void }> = ({ isOpen, handleNav, closeMenu }) => {
    const navLinks = [
        { name: 'Services', path: '#/services' },
        { name: 'Work', path: '#/work' },
        { name: 'About', path: '#/about' },
        { name: 'Insights', path: '#/insights' },
        { name: 'Contact', path: '#/contact' },
    ];

    const onLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        handleNav(path);
        closeMenu();
    };

    return (
        <div className={`fixed inset-0 bg-white/95 backdrop-blur-lg z-40 transform transition-transform duration-500 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
            <div className="container mx-auto px-6 h-full flex flex-col justify-center items-center">
                <nav id="navigation" className="flex flex-col space-y-8 text-center">
                    {navLinks.map((link, index) => (
                        <a key={link.name} href={link.path} onClick={(e) => onLinkClick(e, link.path)}
                           className="text-5xl md:text-7xl font-serif text-dark hover:text-accent-secondary transition-all duration-300 transform hover:scale-105 opacity-0"
                           style={{ animation: isOpen ? `fadeInUp 0.5s ease ${index * 0.1 + 0.3}s forwards` : '' }}>
                            {link.name}
                        </a>
                    ))}
                </nav>
            </div>
        </div>
    );
};


const Header: React.FC<{ handleNav: (path: string) => void }> = ({ handleNav }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    handleNav(path);
  };
  
  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 p-4 md:p-6 transition-all duration-300 ease-in-out ${isScrolled ? 'bg-white/80 backdrop-blur-sm border-b border-border/50' : 'bg-transparent'}`}>
        <div className="container mx-auto flex justify-between items-center">
          <a href="#" aria-label="Nova Studio Home" onClick={(e) => onNavClick(e, '#')} className="text-dark">
            <NovaLogo />
          </a>
          <div className="flex items-center space-x-4">
            <a href="#/contact" onClick={(e) => onNavClick(e, '#/contact')} className="hidden md:inline-block border border-accent text-accent px-6 py-3 rounded-full font-semibold hover:bg-accent hover:text-white transition-colors duration-300">
              Get In Touch
            </a>
            <AnimatedHamburger isOpen={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} />
          </div>
        </div>
      </header>
      <FullScreenMenu isOpen={isMenuOpen} handleNav={handleNav} closeMenu={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Header;