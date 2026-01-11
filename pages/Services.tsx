import React, { useEffect } from 'react';
import Services from '../components/Services';
import { updateMetadata } from '../lib/seo';

const ServicesPage: React.FC = () => {
    useEffect(() => {
        updateMetadata({
            title: 'Our Services | Nova Studio',
            description: 'From strategy to execution, we provide a full suite of services to elevate your social media presence.'
        });
    }, []);

    return (
        <div className="pt-24">
            <Services />
        </div>
    );
};

export default ServicesPage;