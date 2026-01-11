import React from 'react';

const VeritasLogo: React.FC = () => (
    <svg width="140" height="40" viewBox="0 0 140 40" fill="currentColor" className="w-auto h-8 md:h-10">
        <path d="M20 0 L0 10 L20 20 L40 10 Z" opacity="0.8" />
        <path d="M20 20 L0 30 L20 40 L40 30 Z" />
        <text x="50" y="28" fontFamily="Poppins, serif" fontSize="24" fontWeight="600">Veritas</text>
    </svg>
);
const InnovateLogo: React.FC = () => (
    <svg width="150" height="40" viewBox="0 0 150 40" fill="currentColor" className="w-auto h-8 md:h-10">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M20 10 L30 20 L20 30" stroke="currentColor" strokeWidth="2" fill="none" />
        <text x="50" y="28" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" letterSpacing="1">INNOVATE</text>
    </svg>
);
const TerraLogo: React.FC = () => (
    <svg width="160" height="40" viewBox="0 0 160 40" fill="currentColor" className="w-auto h-8 md:h-10">
        <path d="M10 0 C 40 10, 40 30, 10 40" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M20 0 C 50 10, 50 30, 20 40" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6" />
        <text x="50" y="28" fontFamily="Poppins, serif" fontSize="24">Terra Collective</text>
    </svg>
);
const QuantumLogo: React.FC = () => (
    <svg width="140" height="40" viewBox="0 0 140 40" fill="currentColor" className="w-auto h-8 md:h-10">
        <circle cx="20" cy="20" r="5" />
        <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="4 2"/>
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
        <text x="50" y="28" fontFamily="monospace" fontSize="24" fontWeight="600">Quantum</text>
    </svg>
);
const CatalystLogo: React.FC = () => (
    <svg width="150" height="40" viewBox="0 0 150 40" fill="currentColor" className="w-auto h-8 md:h-10">
        <rect x="0" y="10" width="20" height="20" rx="10" />
        <rect x="15" y="10" width="20" height="20" rx="10" opacity="0.7" />
        <text x="50" y="28" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="500">Catalyst</text>
    </svg>
);
const ElysianLogo: React.FC = () => (
    <svg width="120" height="40" viewBox="0 0 120 40" fill="currentColor" className="w-auto h-8 md:h-10">
        <path d="M0 40 Q 20 0, 40 40" stroke="currentColor" strokeWidth="2" fill="none" />
        <text x="50" y="28" fontFamily="Poppins, serif" fontSize="24" fontStyle="italic">Elysian</text>
    </svg>
);

const partners = [
    <VeritasLogo />, <InnovateLogo />, <TerraLogo />, <QuantumLogo />, <CatalystLogo />, <ElysianLogo />
];

const PartnerMarquee: React.FC<{ logos: React.ReactNode[], reverse?: boolean }> = ({ logos, reverse = false }) => (
    <div className="flex animate-marquee whitespace-nowrap" style={{ animationName: reverse ? 'marquee-reverse' : 'marquee' }}>
        {logos.concat(logos).map((logo, index) => (
            <div key={index} className="mx-12 flex-shrink-0 text-secondary grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:text-accent transition-all duration-300">
                {logo}
            </div>
        ))}
    </div>
);

const Partners: React.FC = () => {
    const firstRow = partners.slice(0, partners.length / 2);
    const secondRow = partners.slice(partners.length / 2);

    return (
        <section className="py-20 md:py-24 bg-light border-y border-border overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12 scroll-fade-in-up">
                    <h2 className="text-base font-semibold text-secondary uppercase tracking-wider font-sans">Trusted By Innovative Brands Worldwide</h2>
                </div>
                <div className="relative flex flex-col gap-8 scroll-fade-in-up" style={{ transitionDelay: '200ms' }}>
                    <PartnerMarquee logos={firstRow} />
                    <PartnerMarquee logos={secondRow} reverse={true} />
                </div>
            </div>
        </section>
    );
};

export default Partners;
