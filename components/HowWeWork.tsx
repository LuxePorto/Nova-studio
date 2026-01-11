import React from 'react';

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    description: 'We start by understanding your brand, audience, and goals. We analyze the market and craft a bespoke strategy for success.',
  },
  {
    step: '02',
    title: 'Create & Curate',
    description: 'Our creative team produces high-quality content, from eye-catching graphics to engaging videos, all tailored to your brand’s voice.',
  },
  {
    step: '03',
    title: 'Engage & Grow',
    description: 'We manage your channels, engage with your community, and run targeted campaigns to grow your audience and influence.',
  },
  {
    step: '04',
    title: 'Analyze & Refine',
    description: 'We track performance, analyze data, and provide detailed reports, continually refining our approach to maximize your ROI.',
  }
];

const ProcessStepCard: React.FC<{ step: string; title: string; description: string; delay: number }> = ({ step, title, description, delay }) => (
    <div className="p-8 bg-white rounded-2xl border border-border/50 transition-all duration-300 shadow-subtle hover:shadow-medium transform hover:-translate-y-1 scroll-fade-in-up" style={{ transitionDelay: `${delay}ms` }}>
        <span className="text-5xl font-serif text-accent/20 font-bold">{step}</span>
        <h3 className="text-2xl font-serif text-dark mb-4 mt-2">{title}</h3>
        <p className="text-secondary text-lg">{description}</p>
    </div>
);


const HowWeWork: React.FC = () => {
  return (
    <section id="how-we-work" className="py-20 md:py-32 bg-light-accent">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 scroll-fade-in-up">
           <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">Our Process</h2>
           <p className="text-3xl md:text-5xl text-dark font-serif">A Proven Path to Social Media Success</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((item, index) => (
            <ProcessStepCard key={index} {...item} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;