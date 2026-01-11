import React, { useEffect } from 'react';

const JsonLd: React.FC<{ data: object }> = ({ data }) => {
  useEffect(() => {
    const scriptId = `json-ld-script-${JSON.stringify(data)}`;
    // Remove existing script if it exists to avoid duplicates on re-render
    const existingScript = document.head.querySelector(`script[id^="json-ld-script-"]`);
    if (existingScript) {
      existingScript.remove();
    }
    
    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(data);
    document.head.appendChild(script);

    // Cleanup on component unmount
    return () => {
        const scriptToRemove = document.getElementById(scriptId);
        if (scriptToRemove) {
            scriptToRemove.remove();
        }
    };
  }, [data]); // Re-run effect if data changes

  return null;
};

export default JsonLd;
