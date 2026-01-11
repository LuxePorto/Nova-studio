import React, { useState, useEffect } from 'react';
import { articles } from '../lib/data';
import Button from '../components/Button';
import { updateMetadata } from '../lib/seo';
import JsonLd from '../components/JsonLd';

// Define the type for font size state
type FontSize = 'sm' | 'base' | 'lg';

// Mapping from state to Tailwind CSS classes for readability
const fontSizeConfig = {
  sm: { text: 'text-base', leading: 'leading-relaxed' },
  base: { text: 'text-lg', leading: 'leading-relaxed' },
  lg: { text: 'text-xl', leading: 'leading-loose' },
};

// The control component for changing font size
const FontSizeControl: React.FC<{
  selectedSize: FontSize;
  onSizeChange: (size: FontSize) => void;
}> = ({ selectedSize, onSizeChange }) => {
  return (
    // This container will be fixed to the viewport on medium screens and up
    <div className="hidden md:flex fixed top-1/2 -translate-y-1/2 right-8 z-20 flex-col items-center space-y-2 bg-white/80 backdrop-blur-sm p-2 border border-border/50 rounded-full shadow-medium">
      <button
        onClick={() => onSizeChange('sm')}
        aria-pressed={selectedSize === 'sm'}
        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-colors ${
          selectedSize === 'sm' ? 'bg-accent text-white' : 'text-secondary hover:bg-light'
        }`}
        aria-label="Set small font size"
      >
        A-
      </button>
      <button
        onClick={() => onSizeChange('base')}
        aria-pressed={selectedSize === 'base'}
        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-base transition-colors ${
          selectedSize === 'base' ? 'bg-accent text-white' : 'text-secondary hover:bg-light'
        }`}
        aria-label="Set medium font size"
      >
        A
      </button>
      <button
        onClick={() => onSizeChange('lg')}
        aria-pressed={selectedSize === 'lg'}
        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-lg transition-colors ${
          selectedSize === 'lg' ? 'bg-accent text-white' : 'text-secondary hover:bg-light'
        }`}
        aria-label="Set large font size"
      >
        A+
      </button>
    </div>
  );
};


interface ArticlePageProps {
  articleId: number;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ articleId }) => {
  const [fontSize, setFontSize] = useState<FontSize>('base');
  const article = articles.find(a => a.id === articleId);

  useEffect(() => {
    if (article) {
      updateMetadata({
        title: `${article.title} | Nova Studio`,
        description: article.excerpt,
      });
    }
  }, [article]);

  if (!article) {
    return (
      <div className="py-40 text-center container mx-auto px-6">
        <h1 className="text-4xl font-serif">Article Not Found</h1>
        <p className="text-secondary mt-4">Sorry, we couldn't find the article you were looking for.</p>
        <div className="mt-8">
            <Button href="#/insights">Back to Insights</Button>
        </div>
      </div>
    );
  }
  
  // Get the correct Tailwind classes based on the current font size state
  const contentClasses = `${fontSizeConfig[fontSize].text} ${fontSizeConfig[fontSize].leading}`;
  
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "author": {
      "@type": "Person",
      "name": article.author
    },
    "publisher": {
        "@type": "Organization",
        "name": "Nova Studio",
        "logo": {
            "@type": "ImageObject",
            "url": "https://novastudio.example.com/logo.svg"
        }
    },
    "datePublished": new Date(article.date).toISOString(),
    "description": article.excerpt,
    "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${window.location.href}`
    }
  };
  
  return (
    <>
      <JsonLd data={articleSchema} />
      <FontSizeControl selectedSize={fontSize} onSizeChange={setFontSize} />
      <article className="bg-white py-32 md:py-40">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <header className="mb-12 text-center">
              <h1 className="text-4xl md:text-6xl font-serif text-dark leading-tight">{article.title}</h1>
              <p className="mt-4 text-secondary text-lg">
                By {article.author} on {article.date}
              </p>
            </header>
            
            <div className={`text-secondary space-y-6 transition-all duration-300 ${contentClasses}`}>
              {article.content.trim().split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <Button href="#/insights">&larr; Back to All Insights</Button>
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default ArticlePage;