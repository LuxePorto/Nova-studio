import React, { useEffect } from 'react';
import Portfolio from '../components/Portfolio';
import { updateMetadata } from '../lib/seo';

const WorkPage: React.FC = () => {
    useEffect(() => {
        updateMetadata({
            title: 'Our Work | Nova Studio',
            description: "A showcase of projects we're proud to have partnered on."
        });
    }, []);

    return (
        <section className="py-32 md:py-40 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                     <h1 className="text-5xl md:text-7xl font-serif text-dark">Our Work</h1>
                     <p className="text-xl text-secondary mt-4 max-w-2xl mx-auto">A showcase of projects we're proud to have partnered on.</p>
                </div>
                <Portfolio />
            </div>
        </section>
    );
};

export default WorkPage;