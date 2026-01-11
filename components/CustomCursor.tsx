import React, { useState, useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const mainCursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Animation values stored in refs to avoid re-renders
  const mouse = useRef({ x: -100, y: -100 });
  const mainSmoothed = useRef({ x: -100, y: -100 });
  const animationFrameId = useRef<number | null>(null);

  // Tweakable settings
  const MAIN_LERP = 0.2; // Follow speed for main dot

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, [data-cursor-hover], input, textarea, select')) {
        setIsHovering(true);
      }
    };
    
    const handleMouseOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, [data-cursor-hover], input, textarea, select')) {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    document.addEventListener('mousemove', updatePosition, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseover', handleMouseOver);
    document.body.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    const animate = () => {
      // Interpolate main dot position for smooth following
      mainSmoothed.current.x += (mouse.current.x - mainSmoothed.current.x) * MAIN_LERP;
      mainSmoothed.current.y += (mouse.current.y - mainSmoothed.current.y) * MAIN_LERP;
      
      // Apply transforms for positioning
      if (mainCursorRef.current) {
        // Offset by half the cursor's size (24px / 2 = 12px) to center it
        const x = mainSmoothed.current.x - 12;
        const y = mainSmoothed.current.y - 12;
        mainCursorRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }

      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);
    
    return () => {
      // Cleanup: remove event listeners and cancel animation frame
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseover', handleMouseOver);
      document.body.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []); // Empty dependency array ensures this effect runs only once

  const mainClassNames = [
    'custom-cursor',
    isVisible ? 'visible' : '',
    isHovering ? 'hover' : '',
    isClicked ? 'click' : '',
  ].filter(Boolean).join(' ');


  return (
    <div ref={mainCursorRef} className={mainClassNames}>
      <div className="custom-cursor-inner" />
    </div>
  );
};

export default CustomCursor;