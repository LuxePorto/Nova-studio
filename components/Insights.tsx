import React from 'react';
import { Article } from '../types';
import { articles as allArticles } from '../lib/data';

interface InsightCardProps {
  article: Article;
  delay: number;
}

const InsightCard: React.FC<InsightCardProps> = ({ article, delay }) => {
    const { id, title, excerpt } = article;
    const href = `#/insights/${id}`;

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.location.hash = href;
    };

    return (
        <a href={href} onClick={handleClick} className="group block p-8 bg-light rounded-2xl border border-transparent hover:border-border/50 transition-all duration-300 hover:shadow-medium transform hover:-translate-y-1 scroll-fade-in-up" style={{ transitionDelay: `${delay}ms` }}>
            <h3 className="text-2xl font-serif text-dark mb-3 group-hover:text-accent transition-colors">{title}</h3>
            <p className="text-secondary text-lg mb-4">{excerpt}</p>
            <span className="font-semibold text-accent-secondary">Read More &rarr;</span>
        </a>
    );
};

interface InsightsProps {
  articlesToShow?: Article[];
}

const Insights: React.FC<InsightsProps> = ({ articlesToShow = allArticles }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articlesToShow.map((article, index) => (
        <InsightCard key={article.id} article={article} delay={index * 100} />
      ))}
    </div>
  );
};

export default Insights;