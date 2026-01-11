import React, { useEffect } from 'react';
import Contact from '../components/Contact';
import { updateMetadata } from '../lib/seo';

const ContactPage: React.FC = () => {
    useEffect(() => {
        updateMetadata({
            title: 'Contact Us | Nova Studio',
            description: 'Have a project in mind? Tell us about it. We’d love to hear from you and see how we can help bring your ideas to life.'
        });
    }, []);

    return (
        <>
            <Contact />
        </>
    );
};

export default ContactPage;