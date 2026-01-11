import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  const headingWords = "Amplify Your Brand's Voice".split(" ");

  return (
    <section className="relative min-h-[75vh] md:min-h-[80vh] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1554672408-730436b60dde?q=80&w=2671&auto=format&fit=crop"
          alt="Social media marketing creative workspace"
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-24">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-dark">
            {headingWords.map((word, index) => (
                <span key={index} className="inline-block overflow-hidden py-2">
                    <span
                        className="animate-word-reveal"
                        style={{ animationDelay: `${0.2 + index * 0.15}s` }}
                    >
                        {word}
                    </span>
                </span>
            )).reduce((prev, curr) => <>{prev} {curr}</>)}
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-secondary animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          We craft data-driven social media strategies that build communities, drive engagement, and deliver measurable results for your brand.
        </p>
        <div className="mt-10 animate-fade-in-up" style={{ animationDelay: '1.0s' }}>
          <Button href="#/services">Explore Our Services</Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;