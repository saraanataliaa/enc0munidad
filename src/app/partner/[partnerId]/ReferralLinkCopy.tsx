'use client';

import { useState, useEffect } from 'react';

export default function ReferralLinkCopy({ partnerId }: { partnerId: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState('');

  useEffect(() => {
    setUrl(`${window.location.origin}/join?partner=${partnerId}`);
  }, [partnerId]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex gap-3">
      <input 
        type="text" 
        readOnly 
        value={url}
        className="flex-1 border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 text-sm text-gray-600 focus:outline-none font-medium"
      />
      <button 
        onClick={copyToClipboard}
        className="bg-comun-green text-white font-bold px-6 py-3.5 rounded-xl text-sm hover:brightness-110 transition shrink-0 shadow-sm"
      >
        {copied ? 'Copied!' : 'Copy Link'}
      </button>
    </div>
  );
}
