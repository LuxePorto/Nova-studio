import React from 'react';
import { teamMembers } from '../lib/data';
import { TeamMember } from '../types';
import { LinkedInIcon } from './Icons';

const TeamMemberCard: React.FC<{ member: TeamMember, delay: number }> = ({ member, delay }) => {
    return (
        <div className="group text-center scroll-fade-in-up" style={{ transitionDelay: `${delay}ms` }}>
            <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-medium mb-6">
                <img 
                    src={member.imageUrl} 
                    alt={`Headshot of ${member.name}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
                <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn profile of ${member.name}`} className="absolute text-white inset-0 bg-accent/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <LinkedInIcon />
                </a>
            </div>
            <h3 className="text-2xl font-serif text-dark">{member.name}</h3>
            <p className="text-accent font-semibold mb-2">{member.title}</p>
            <p className="text-secondary max-w-xs mx-auto">{member.bio}</p>
        </div>
    );
};

const Team: React.FC = () => {
    return (
        <section className="py-20 md:py-32 bg-light-accent">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16 scroll-fade-in-up">
                    <h2 className="text-base font-semibold text-accent uppercase tracking-wider mb-4 font-sans">Our Team</h2>
                    <p className="text-3xl md:text-5xl text-dark font-serif">The Creative Minds Behind Nova</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-8">
                    {teamMembers.map((member, index) => (
                        <TeamMemberCard key={member.id} member={member} delay={index * 100} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
