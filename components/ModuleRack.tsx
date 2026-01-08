'use client';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';

export default function ModuleRack({ category, subtitle, items }: any) {
  return (
    <div className="max-w-4xl mx-auto px-6">
      <nav className="mb-12 border-l-2 border-[var(--accent)] opacity-40 pl-6 py-1">
        <Link href="/" className="inline-flex items-center text-[10px] font-bold text-slate-500 hover:text-[var(--accent)] transition-all uppercase tracking-[0.4em] group/back">
          <ArrowLeft size={12} className="mr-2 group-hover/back:-translate-x-1 transition-transform" /> 
          Return to Hub.
        </Link>
      </nav>

      <header className="mb-20">
        <div className="flex items-center gap-4 mb-4">
          {/* 見出し：文字色を var(--accent) に固定して視認性を確保 */}
          <h1 className="text-[10px] font-bold tracking-[0.6em] text-[var(--accent)] uppercase shrink-0">
            System Modules : {category}
          </h1>
          <div className="h-px flex-1 bg-slate-400 dark:bg-slate-800 opacity-30" />
        </div>
        <p className="text-2xl font-bold tracking-tight uppercase leading-snug"
           style={{ color: 'var(--foreground)' }}>
          {subtitle}
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {items.map((t: any) => (
          <div key={t.title} className="group block outline-none">
            <div className="p-6 md:p-8 rounded-3xl border-2 transition-all duration-500 cockpit-glow overflow-hidden relative"
                 style={{ 
                   backgroundColor: 'var(--card-bg)', 
                   borderColor: 'var(--card-border)' 
                 }}>
              
              {t.stage === 'DEV' && (
                <div className="absolute inset-0 flex items-center justify-end pr-10 pointer-events-none select-none text-[var(--accent)] opacity-[0.03] dark:opacity-[0.05]">
                  <span className="text-[60px] font-black italic tracking-tighter">COMING SOON</span>
                </div>
              )}

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex justify-between items-start h-6">
                  <span className="text-[9px] font-mono text-[var(--accent)] font-bold opacity-60">ID_{t.id}</span>
                  <div className="flex gap-2 items-center">
                    {category === 'app' && t.platforms?.map((p: string) => (
                      <span key={p} className="text-[7px] px-1.5 py-0.5 rounded-sm border border-[var(--accent)]/30 text-[var(--accent)] font-black tracking-widest bg-[var(--accent)]/5 uppercase">{p}</span>
                    ))}
                    {category === 'hack' && (
                      <div className="flex items-center gap-2">
                        <span className="text-[7px] px-2 py-0.5 rounded-full bg-green-600/20 text-green-500 font-bold border border-green-600/30">LINE ONLY</span>
                        <MessageCircle size={14} className="text-green-500 opacity-60" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h2 className="text-xl font-bold uppercase tracking-wider transition-colors duration-500 group-hover:text-[var(--accent)] leading-none mb-3"
                        style={{ color: 'var(--foreground)' }}>
                      {t.title}
                    </h2>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.jp}</span>
                  </div>
                  <p className="text-base leading-relaxed max-w-2xl group-hover:text-[var(--foreground)] transition-colors"
                     style={{ color: 'var(--desc-color)' }}>
                    {t.desc}
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[var(--accent)] group-hover:w-full transition-all duration-1000 opacity-30" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}