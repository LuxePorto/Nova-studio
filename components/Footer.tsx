import React from 'react';
import { InstagramIcon, LinkedInIcon, XIcon } from './Icons';

const Footer: React.FC<{ handleNav: (path: string) => void }> = ({ handleNav }) => {
  const year = new Date().getFullYear();

  const onLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    handleNav(path);
  };

  const socialLinks = [
    { name: 'Instagram', icon: <InstagramIcon />, href: '#' },
    { name: 'LinkedIn', icon: <LinkedInIcon />, href: '#' },
    { name: 'X / Twitter', icon: <XIcon />, href: '#' },
  ];
  
  const menuLinks = [
      { name: 'Services', path: '#/services' },
      { name: 'Work', path: '#/work' },
      { name: 'About', path: '#/about' },
      { name: 'Insights', path: '#/insights' },
      { name: 'Contact', path: '#/contact' },
  ];

  return (
    <footer className="bg-light-accent border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <a href="#" onClick={(e) => onLinkClick(e, '#')} className="flex items-center space-x-2 mb-4 text-dark">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                </svg>
                <span className="font-bold text-xl text-dark font-serif">Nova Studio</span>
              </a>
              <p className="text-secondary max-w-sm">A social media marketing agency dedicated to amplifying your brand's voice and driving digital growth.</p>
            </div>
            <div>
              <h4 className="font-semibold text-dark mb-4 uppercase tracking-wider text-sm font-sans">Menu</h4>
              <nav className="flex flex-col space-y-2 text-secondary">
                {menuLinks.map(link => (
                    <a key={link.name} href={link.path} onClick={(e) => onLinkClick(e, link.path)} className="hover:text-accent transition-colors">{link.name}</a>
                ))}
              </nav>
            </div>
             <div>
              <h4 className="font-semibold text-dark mb-4 uppercase tracking-wider text-sm font-sans">Contact</h4>
              <address className="not-italic text-secondary space-y-2">
                <p>123 Purpose Lane<br/>Social Good City, 10101</p>
                <a href="mailto:hello@novastudio.com" className="hover:text-accent transition-colors block">hello@novastudio.com</a>
              </address>
              <div className="flex space-x-4 text-secondary mt-4">
                  {socialLinks.map(link => (
                      <a key={link.name} href={link.href} aria-label={link.name} className="hover:text-accent transition-colors">
                          {link.icon}
                      </a>
                  ))}
              </div>
            </div>
        </div>

        <div className="mt-16 border-t border-border pt-8 text-center md:text-left">
          <p className="text-secondary">&copy; {year} Nova Studio. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;