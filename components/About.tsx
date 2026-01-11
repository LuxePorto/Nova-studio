import React from 'react';

const CheckIcon: React.FC = () => (
    <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-xl">
            <div className="scroll-fade-in-up">
              <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">About us</h2>
              <p className="text-3xl md:text-5xl text-dark font-serif">
                We are a results-driven social media agency passionate about growing brands.
              </p>
              <p className="mt-6 text-lg text-secondary">
                We believe that a strong social media presence is built on authentic storytelling and strategic engagement. We combine creativity with data to build and execute strategies that deliver real business results.
              </p>
            </div>
            <ul className="mt-8 space-y-4 text-lg text-secondary scroll-fade-in-up" style={{transitionDelay: '200ms'}}>
                <li className="flex items-start">
                    <CheckIcon />
                    <span><strong className="text-dark">Data-Driven Strategy:</strong> We put your mission at the heart of everything we create.</span>
                </li>
                <li className="flex items-start">
                    <CheckIcon />
                    <span><strong className="text-dark">Compelling Content:</strong> We work with you, not for you, to achieve the best results.</span>
                </li>
                <li className="flex items-start">
                    <CheckIcon />
                    <span><strong className="text-dark">Transparent Reporting:</strong> We see ourselves as an extension of your team.</span>
                </li>
            </ul>
          </div>
          <div className="w-full aspect-square max-w-md mx-auto lg:max-w-none group overflow-hidden rounded-lg scroll-fade-in-up" style={{transitionDelay: '100ms'}}>
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop" 
              alt="Nova Studio Team collaborating" 
              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ease-in-out"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;