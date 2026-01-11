import React from 'react';

interface ButtonProps {
    href: string;
    children: React.ReactNode;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({ href, children, className = '' }) => {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (href.startsWith('#')) {
            e.preventDefault();
            window.location.hash = href;
        }
    };

    return (
        <a 
          href={href}
          onClick={handleClick}
          className={`btn btn-primary ${className}`}
        >
            {children}
        </a>
    );
};

export default Button;
