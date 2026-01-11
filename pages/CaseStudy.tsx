import React, { useEffect } from 'react';
import { projects } from '../lib/data';
import Button from '../components/Button';
import { updateMetadata } from '../lib/seo';
import JsonLd from '../components/JsonLd';

interface CaseStudyPageProps {
  projectId: number;
  handleNav: (path: string) => void;
}

const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ projectId, handleNav }) => {
  const project = projects.find(p => p.id === projectId);
  
  useEffect(() => {
    if (project) {
      updateMetadata({
        title: `${project.title} - Case Study | Nova Studio`,
        description: project.tagline,
        imageUrl: project.imageUrl
      });
    }
  }, [project]);
  
  if (!project) {
    return (
      <div className="py-40 text-center">
        <h1 className="text-4xl font-serif">Project Not Found</h1>
        <p className="text-secondary mt-4">Sorry, we couldn't find the project you were looking for.</p>
        <div className="mt-8">
            <Button href="#/work">Back to Our Work</Button>
        </div>
      </div>
    );
  }

  const nextProjectId = (project.id % projects.length) + 1;
  const nextProject = projects.find(p => p.id === nextProjectId);

  const onNextClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    handleNav(path);
  };
  
  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": project.title,
    "author": {
      "@type": "Organization",
      "name": "Nova Studio"
    },
    "publisher": {
        "@type": "Organization",
        "name": "Nova Studio",
        "logo": {
            "@type": "ImageObject",
            "url": "https://novastudio.example.com/logo.svg"
        }
    },
    "description": project.tagline,
    "image": project.imageUrl
  };
  
  return (
    <article className="bg-white">
      <JsonLd data={caseStudySchema} />
      {/* Hero */}
      <header className="relative h-[60vh] md:h-[80vh] w-full">
        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-6 text-center text-white">
            <p className="text-lg font-semibold uppercase tracking-wider animate-fade-in-up">{project.client}</p>
            <h1 className="text-4xl md:text-7xl font-serif mt-4 animate-fade-in-up" style={{animationDelay: '0.2s'}}>{project.title}</h1>
          </div>
        </div>
      </header>
      
      {/* Content */}
      <div className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Tagline */}
            <div className="mb-16 text-center scroll-fade-in-up">
              <p className="text-2xl md:text-4xl font-serif text-dark leading-snug">{project.tagline}</p>
            </div>
            
            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-lg">
              <div className="md:col-span-1 scroll-fade-in-up" style={{transitionDelay: '100ms'}}>
                <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">The Challenge</h2>
                <p className="text-secondary">{project.challenge}</p>
              </div>
              <div className="md:col-span-1 scroll-fade-in-up" style={{transitionDelay: '200ms'}}>
                <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">The Solution</h2>
                <p className="text-secondary">{project.solution}</p>
              </div>
              <div className="md:col-span-1 scroll-fade-in-up" style={{transitionDelay: '300ms'}}>
                <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">The Impact</h2>
                <p className="text-secondary">{project.impact}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="pb-20 md:pb-32">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.gallery.map((image, index) => (
                <div key={index} className="overflow-hidden rounded-lg scroll-fade-in-up" style={{transitionDelay: `${index * 100}ms`}}>
                  <img src={image} alt={`Gallery image ${index + 1} for ${project.title}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Next Project */}
      {nextProject && (
        <div className="bg-light border-t border-border py-20 text-center">
            <div className="container mx-auto px-6 scroll-fade-in-up">
                <h3 className="text-secondary font-semibold uppercase tracking-wider">Next Project</h3>
                <a 
                    href={`#/work/${nextProject.id}`} 
                    onClick={(e) => onNextClick(e, `#/work/${nextProject.id}`)}
                    className="text-4xl md:text-6xl font-serif text-dark mt-4 inline-block hover:text-accent transition-colors"
                >
                    {nextProject.title} &rarr;
                </a>
            </div>
        </div>
      )}
    </article>
  );
};

export default CaseStudyPage;