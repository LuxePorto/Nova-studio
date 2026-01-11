import React, { useEffect } from 'react';
import Insights from '../components/Insights';
import { updateMetadata } from '../lib/seo';

const InsightsPage: React.FC = () => {
    useEffect(() => {
        updateMetadata({
            title: 'Insights & Articles | Nova Studio',
            description: 'Our latest thoughts on social media trends, marketing strategies, and brand building.'
        });
    }, []);

    return (
        <section className="py-32 md:py-40 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                     <h1 className="text-5xl md:text-7xl font-serif text-dark">Insights & Articles</h1>
                     <p className="text-xl text-secondary mt-4 max-w-2xl mx-auto">Our latest thoughts on social media trends, marketing strategies, and brand building.</p>
                </div>
                <Insights />
            </div>
        </section>
    );
};

export default InsightsPage;