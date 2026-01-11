import React from 'react';

const CTA: React.FC = () => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.location.hash = '#/contact';
  };

  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-accent to-accent-secondary">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto scroll-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">
            Ready to Grow Your Social Presence?
          </h2>
          <p className="mt-6 text-lg md:text-xl text-white/80">
            Let's talk about how we can elevate your brand on social media. Schedule a free consultation with our experts today.
          </p>
          <div className="mt-10">
            <a 
              href="#/contact"
              onClick={handleClick}
              className="inline-block px-10 py-4 bg-white text-accent font-semibold rounded-full transition-all duration-300 hover:bg-light transform hover:-translate-y-1 hover:shadow-medium text-lg"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
