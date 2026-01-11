import React from 'react';

const PartnerLogo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="mx-12 flex-shrink-0 text-secondary hover:text-dark transition-colors duration-300 h-10 flex items-center">
        {children}
    </div>
);

// Abstract, stylized logos
const partners = [
    <PartnerLogo key="1">
      <svg width="110" height="24" viewBox="0 0 110 24" fill="currentColor">
        <circle cx="12" cy="12" r="12" />
        <path d="M30 0 H 110 V 24 H 30 Z" clipPath="url(#clip1)">
            <text x="35" y="18" fontFamily="serif" fontSize="20" fontWeight="bold">Vertex</text>
        </path>
      </svg>
    </PartnerLogo>,
    <PartnerLogo key="2">
        <svg width="120" height="24" viewBox="0 0 120 24" fill="currentColor">
            <path d="M0 4 l12 -4 l12 4 v16 l-12 4 l-12 -4Z" />
            <text x="35" y="18" fontFamily="sans-serif" fontSize="20" fontWeight="600">Quantum</text>
        </svg>
    </PartnerLogo>,
    <PartnerLogo key="3">
         <svg width="90" height="24" viewBox="0 0 90 24" fill="currentColor">
            <rect x="0" y="0" width="24" height="24" rx="4" />
            <text x="35" y="18" fontFamily="monospace" fontSize="20" letterSpacing="2">Aether</text>
         </svg>
    </PartnerLogo>,
    <PartnerLogo key="4">
        <svg width="110" height="24" viewBox="0 0 110 24" fill="currentColor">
            <path d="M12 0 L 24 20 H 0 Z" />
            <text x="35" y="18" fontFamily="serif" fontSize="20" fontStyle="italic">Elysian</text>
        </svg>
    </PartnerLogo>,
    <PartnerLogo key="5">
        <svg width="100" height="24" viewBox="0 0 100 24" fill="currentColor">
            <path d="M0 12 a 12 12 0 0 1 24 0 a 12 12 0 0 1 -24 0" />
            <text x="35" y="18" fontFamily="sans-serif" fontSize="18" fontWeight="bold">Momentum</text>
        </svg>
    </PartnerLogo>,
    <PartnerLogo key="6">
        <svg width="90" height="24" viewBox="0 0 90 24" fill="currentColor">
            <path d="M 0 0 L 12 12 L 0 24 Z M 12 0 L 24 12 L 12 24 Z" />
            <text x="35" y="18" fontFamily="sans-serif" fontSize="20" >Synergy</text>
        </svg>
    </PartnerLogo>
];

const Marquee: React.FC = () => {
  return (
    <section className="py-20 bg-light border-y border-border">
      <div className="container mx-auto px-6 text-center mb-12">
        <h2 className="text-base font-semibold text-secondary uppercase tracking-wider">Trusted By Forward-Thinking Organizations</h2>
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {partners.concat(partners).map((partner, index) => (
            <div key={index} className="flex items-center">{partner}</div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marquee;