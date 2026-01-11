import React, { useEffect } from 'react';
import About from '../components/About';
import Team from '../components/Team';
import CTA from '../components/CTA';
import { updateMetadata } from '../lib/seo';

const AboutPage: React.FC = () => {
    useEffect(() => {
        updateMetadata({
            title: 'About Us | Nova Studio',
            description: 'We are a results-driven social media agency passionate about growing brands and delivering real business results.'
        });
    }, []);
    
    return (
        <div className="pt-24">
            <About />
            <CTA />
        </div>
    );
};

export default AboutPage;