import React from 'react';
import { TargetIcon, SparkleIcon, ChartIcon, UsersIcon } from './Icons';

const features = [
  {
    icon: <TargetIcon />,
    title: 'Bespoke Strategies',
    description: 'We don’t do one-size-fits-all. Every strategy is meticulously crafted to align with your unique brand identity and business objectives.',
  },
  {
    icon: <SparkleIcon />,
    title: 'Creative Excellence',
    description: 'Our team of creatives, writers, and strategists are experts at producing scroll-stopping content that captivates and converts.',
  },
  {
    icon: <ChartIcon />,
    title: 'Measurable Results',
    description: 'We are obsessed with data. Through transparent reporting, we focus on delivering a clear return on your investment.',
  },
  {
    icon: <UsersIcon />,
    title: 'True Partnership',
    description: 'We integrate seamlessly with your team, acting as a dedicated partner invested in your long-term success and growth.',
  }
];

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; delay: number }> = ({ icon, title, description, delay }) => (
    <div className="text-center md:text-left scroll-fade-in-up" style={{ transitionDelay: `${delay}ms` }}>
        {icon}
        <h3 className="text-2xl font-serif text-dark mb-3">{title}</h3>
        <p className="text-secondary text-lg">{description}</p>
    </div>
);

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 text-center mx-auto scroll-fade-in-up">
           <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">Why Partner With Nova</h2>
           <p className="text-3xl md:text-5xl text-dark font-serif">An Agency That Feels Like an Extension of Your Team</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;