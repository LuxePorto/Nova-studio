import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Partners from '../components/Partners';
import Insights from '../components/Insights';
import CTA from '../components/CTA';
import Button from '../components/Button';
import HowWeWork from '../components/HowWeWork';
import Testimonials from '../components/Testimonials';
import WhyChooseUs from '../components/WhyChooseUs';
import { projects, articles } from '../lib/data';
import { updateMetadata } from '../lib/seo';

const Home: React.FC = () => {
  useEffect(() => {
    updateMetadata({
      title: 'Nova Studio | Social Media Marketing Agency',
      description: 'A creative social media marketing agency for Nova Studio, focusing on growing brands, creating engaging content, and driving digital results.',
      imageUrl: 'https://images.unsplash.com/photo-1554672408-730436b60dde?q=80&w=1200&auto=format&fit=crop'
    });
  }, []);
  
  return (
    <>
      <Hero />
      <Services />
      
      <section id="featured-work" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-16 scroll-fade-in-up">
            <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">Featured Work</h2>
            <p className="text-3xl md:text-5xl text-dark font-serif">A glimpse into our creative universe.</p>
          </div>
          <Portfolio projectsToShow={projects.slice(0, 4)} />
          <div className="text-center mt-16 scroll-fade-in-up">
            <Button href="#/work">
              View All Work
            </Button>
          </div>
        </div>
      </section>

      <HowWeWork />
      <WhyChooseUs />
      <Testimonials />

      <section id="insights" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-16 scroll-fade-in-up">
             <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">Latest Insights</h2>
             <p className="text-3xl md:text-5xl text-dark font-serif">Trends, tips, and thoughts on the ever-evolving world of social media marketing.</p>
          </div>
          <Insights articlesToShow={articles.slice(0, 3)} />
           <div className="text-center mt-16 scroll-fade-in-up">
            <Button href="#/insights">
              View All Insights
            </Button>
          </div>
        </div>
      </section>

      <CTA />
      <Partners />
    </>
  );
};

export default Home;