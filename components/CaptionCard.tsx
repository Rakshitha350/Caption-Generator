
import React, { useState } from 'react';
import { Caption } from '../types';

interface CaptionCardProps {
  caption: Caption;
}

const CaptionCard: React.FC<CaptionCardProps> = ({ caption }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(caption.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow group relative">
      <p className="text-gray-800 text-lg leading-relaxed pr-8 whitespace-pre-wrap">
        {caption.text}
      </p>
      
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-medium text-gray-400 italic">
          {caption.explanation}
        </span>
        
        <button 
          onClick={handleCopy}
          className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${copied ? 'text-green-600' : 'text-indigo-600 hover:text-indigo-700'}`}
        >
          {copied ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CaptionCard;
