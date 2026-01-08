'use client';
import { useState, useEffect } from 'react';
import { Type } from 'lucide-react';

export default function FontSizeControll() {
  const [size, setSize] = useState('100%');

  useEffect(() => {
    const saved = localStorage.getItem('m-blue-font-size') || '100%';
    applySize(saved);
  }, []);

  const applySize = (newSize: string) => {
    setSize(newSize);
    document.documentElement.style.setProperty('--base-font-size', newSize);
    localStorage.setItem('m-blue-font-size', newSize);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-1 bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-1.5 rounded-full shadow-2xl">
      <div className="p-2 text-slate-500"><Type size={14} strokeWidth={1.5} /></div>
      <div className="flex gap-1 pr-1">
        {[ { l: 's', v: '100%' }, { l: 'm', v: '115%' }, { l: 'l', v: '130%' } ].map((i) => (
          <button key={i.v} onClick={() => applySize(i.v)}
            className={`px-3 py-1 text-[12px] font-medium transition-all ${size === i.v ? 'bg-cyan-500 text-slate-950 rounded-full' : 'text-slate-400 hover:text-slate-200'}`}
          >{i.l}</button>
        ))}
      </div>
    </div>
  );
}