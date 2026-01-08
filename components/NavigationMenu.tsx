'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Laptop, Building2, Sparkles, Radar, Home } from 'lucide-react';

export default function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const menuItems = [
    { href: "/", icon: <Home size={20} />, title: "ROOT" },
    { href: "/app", icon: <Laptop size={20} />, title: "APP" },
    { href: "/service", icon: <Building2 size={20} />, title: "SERVICE" },
    { href: "/art", icon: <Sparkles size={20} />, title: "ART" },
    { href: "/hack", icon: <Radar size={20} />, title: "HACK" },
  ];

  // 🌟 修正：スクロールを禁止する設定を削除しました。
  // これにより、メニュー展開中も本体のスクロールが可能になります。

  if (!mounted) return <div className="w-10 h-10" />;

  return (
    <div className="relative flex items-center">
      {/* 1. ボタン：z-index 2000 で常に最前面。位置を固定 */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="relative z-[2000] p-2 text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
      </button>

      {/* 2. メニューコンテナ：z-index 1500 */}
      <div className={`fixed inset-0 z-[1500] ${isOpen ? 'visible' : 'invisible'}`}>
        
        {/* 背景暗幕：モードに同期。背後をぼかしつつ、スクロールを視覚的に許容する透過度 */}
        <div 
          className={`absolute inset-0 backdrop-blur-xl transition-opacity duration-500 
                     ${isOpen ? 'opacity-100' : 'opacity-0'}
                     bg-[var(--background)]/70`} 
          onClick={() => setIsOpen(false)}
        />

        {/* 3. 物理的な壁（Panel）：100%不透明。
            - 背景色 (var--background) に完全同期。
            - 影を深くして、スクロールする背景との距離感を強調。
        */}
        <div 
          className={`absolute top-0 right-0 h-full w-full md:w-80 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-in-out flex flex-col 
                     border-l border-slate-500/10`}
          style={{ 
            backgroundColor: 'var(--background)',
            transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
            opacity: 1 
          }}
        >
          {/* パネル内部：背景色を親から継承 */}
          <div className="p-10 pt-28 flex-1 flex flex-col items-start" style={{ backgroundColor: 'inherit' }}>
            
            <div className="mb-12 border-l-2 border-[var(--accent)] pl-4 py-1">
              <span className="text-[10px] font-bold tracking-[0.6em] text-[var(--accent)] uppercase font-mono">
                System Command
              </span>
            </div>

            <nav className="space-y-10 w-full bg-transparent">
              {menuItems.map((item) => (
                <Link 
                  key={item.title} 
                  href={item.href} 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-6 group py-2 border-b border-transparent hover:border-slate-500/20 transition-all"
                >
                  <div className="text-slate-500 group-hover:text-[var(--accent)] transition-all">
                    {item.icon}
                  </div>
                  <span className="text-lg font-bold tracking-[0.4em] uppercase transition-colors duration-300 text-[var(--foreground)] group-hover:text-[var(--accent)]">
                    {item.title}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
          
          {/* 署名エリア */}
          <div className="p-10 h-24 flex items-end justify-center" style={{ backgroundColor: 'inherit' }}>
             <span className="text-[8px] text-slate-500 tracking-[0.2em] uppercase opacity-40 font-mono italic">
               OS: Melancholic Blue / Yu Kuranaga
             </span>
          </div>
        </div>
      </div>
    </div>
  );
}