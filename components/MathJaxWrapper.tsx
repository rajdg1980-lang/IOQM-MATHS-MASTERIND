import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    MathJax: {
      typeset: () => void;
      typesetPromise: () => Promise<void>;
      startup: {
        promise: Promise<void>;
      }
    };
  }
}

interface MathJaxWrapperProps {
  content: string;
}

export const MathJaxWrapper: React.FC<MathJaxWrapperProps> = ({ content }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.startup.promise.then(() => {
            window.MathJax.typesetPromise();
        });
    }
  }, [content]);

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: content }} />;
};