import React from 'react';
import { StrategyIcon, ContentCreationIcon, CommunityManagementIcon } from './Icons';

const services = [
  {
    icon: <StrategyIcon />,
    title: 'Social Media Strategy',
    description: 'We develop a tailored roadmap to define your brand’s voice, identify your target audience, and set achievable goals.'
  },
  {
    icon: <ContentCreationIcon />,
    title: 'Content Creation',
    description: 'Creating stunning visuals, compelling copy, and viral-worthy videos that stop the scroll and tell your brand\'s story.'
  },
  {
    icon: <CommunityManagementIcon />,
    title: 'Community Management',
    description: 'Engaging with your audience, building loyal communities, and turning followers into dedicated brand advocates.'
  }
];

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; description: string; delay: number }> = ({ icon, title, description, delay }) => (
  <div className="group p-8 bg-white rounded-2xl border border-transparent hover:border-border/50 transition-all duration-300 hover:shadow-medium transform hover:-translate-y-1 scroll-fade-in-up" style={{ transitionDelay: `${delay}ms` }}>
    {icon}
    <h3 className="text-2xl font-serif text-dark mb-3">{title}</h3>
    <p className="text-secondary text-lg">{description}</p>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-light-accent">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 scroll-fade-in-up">
           <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">What We Do</h2>
           <p className="text-3xl md:text-5xl text-dark font-serif">From strategy to execution, we provide a full suite of services to elevate your social media presence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;