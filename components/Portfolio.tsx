import React from 'react';
import { Project } from '../types';
import { projects } from '../lib/data';

const ProjectCard: React.FC<{ project: Project, delay: number }> = ({ project, delay }) => {
  const href = `#/work/${project.id}`;
  
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.location.hash = href;
  };

  return (
    <a href={href} onClick={handleClick} className="group block overflow-hidden rounded-lg scroll-fade-in-up" style={{ transitionDelay: `${delay}ms` }}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute inset-0 flex flex-col items-start justify-end p-6 text-left transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
          <h3 className="text-xl font-serif text-white font-semibold">{project.title}</h3>
          <p className="text-white/80 mt-1">{project.client}</p>
          <p className="text-white mt-4 font-semibold border-b-2 border-accent opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100">View Case Study</p>
        </div>
      </div>
    </a>
  );
};


const Portfolio: React.FC<{ projectsToShow?: Project[] }> = ({ projectsToShow = projects }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {projectsToShow.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index * 100} />
        ))}
    </div>
  );
};

export default Portfolio;