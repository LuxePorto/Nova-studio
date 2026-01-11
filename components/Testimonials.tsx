import React from 'react';
import { testimonials } from '../lib/data';

const QuoteIcon: React.FC = () => (
    <svg className="absolute top-0 left-0 w-16 h-16 text-accent/10 transform -translate-x-4 -translate-y-4" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M9.333 8h-4.666v-4h4.666v4zM27.333 8h-4.666v-4h4.666v4zM29.333 12v11.333h-11.333v-11.333h5.333c0-4.667-1.333-8-5.333-8v-2.667c5.333 0 8 4 8 10.667h3.333zM11.333 12v11.333h-11.333v-11.333h5.333c0-4.667-1.333-8-5.333-8v-2.667c5.333 0 8 4 8 10.667h3.333z"></path>
    </svg>
);

const TestimonialCard: React.FC<{ quote: string, name: string, title: string, company: string }> = ({ quote, name, title, company }) => (
    <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 p-4 snap-center">
        <div className="relative h-full p-8 bg-white rounded-2xl border border-border/50 shadow-subtle flex flex-col justify-between">
            <QuoteIcon />
            <blockquote className="relative z-10 text-lg text-secondary mb-6 flex-grow">
                <p>"{quote}"</p>
            </blockquote>
            <footer className="relative z-10">
                <p className="font-semibold text-dark">{name}</p>
                <p className="text-secondary">{title}, {company}</p>
            </footer>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="py-20 md:py-32 bg-light-accent">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mb-16 text-center mx-auto scroll-fade-in-up">
                    <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">What Our Clients Say</h2>
                    <p className="text-3xl md:text-5xl text-dark font-serif">We're more than an agency; we're a partner in our clients' success.</p>
                </div>

                <div className="relative scroll-fade-in-up" style={{ transitionDelay: `200ms` }}>
                    {/* Fix: Changed '-ms-overflow-style' to 'msOverflowStyle' to comply with React's camelCase style property names. */}
                    <div className="flex overflow-x-auto snap-x snap-mandatory pb-6 -mx-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        {testimonials.map((testimonial, index) => (
                            <TestimonialCard key={index} {...testimonial} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;