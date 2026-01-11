import React from 'react';

const NovaLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`text-dark ${className}`}>
      <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
);

const Preloader: React.FC<{ isLoading: boolean }> = ({ isLoading }) => {
    return (
        <div className={`preloader ${!isLoading ? 'hidden' : ''}`}>
            <NovaLogo className="preloader-logo" />
        </div>
    );
};

export default Preloader;