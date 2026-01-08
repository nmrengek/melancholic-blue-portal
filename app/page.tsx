import Link from 'next/link';
import { Laptop, Building2, Sparkles, Radar, ArrowRight } from 'lucide-react';

export default function Home() {
  const categories = [
    // newsCount を追加。0なら表示されず、1以上ならバッジが出ます
    { href: "/app", icon: <Laptop size={28} />, title: "APP", desc: "不便を「システム」でカバーする。", newsCount: 3 },
    { href: "/service", icon: <Building2 size={28} />, title: "SERVICE", desc: "社会を支える、新しい「仕組み」。", newsCount: 1 },
    { href: "/art", icon: <Sparkles size={28} />, title: "ART", desc: "感性を「物語」で表現する。", newsCount: 0 },
    { href: "/hack", icon: <Radar size={28} />, title: "HACK", desc: "「準備」で、あらゆる課題を攻略。", newsCount: 0 }
  ];

  return (
    <div className="space-y-16 md:space-y-24">
      <section className="mt-8 mb-16 border-l-2 border-[var(--accent)] pl-10 py-2 group/slogan transition-all duration-500">
        <p className="text-[1.4rem] md:text-4xl font-bold leading-[1.6] tracking-tighter transition-colors duration-500">
          頭の「記録」は、ここに預けて。<br />
          心の「余白」を、もっと自由に。
        </p>
        <p className="mt-6 text-[10px] tracking-[0.4em] uppercase font-bold transition-all duration-1000 opacity-60 group-hover/slogan:opacity-100"
           style={{ color: 'var(--accent)', textShadow: 'var(--footer-shadow)' }}>
          A BLUEPRINT FOR YOUR EXTERNAL BRAIN.
        </p>
      </section>

      <nav className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {categories.map((item) => (
          <Link key={item.title} href={item.href} className="group block outline-none relative">
            
            {/* 🌟 NEWSバッジ：右上に小さく配置 */}
            {item.newsCount > 0 && (
              <div className="absolute -top-2 -right-2 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500 text-[10px] font-black text-slate-950 shadow-[0_0_15px_var(--accent)] animate-pulse">
                {item.newsCount}
              </div>
            )}

            <div className="p-8 rounded-3xl border-2 transition-all duration-500 cockpit-glow min-h-[220px] flex flex-col justify-between relative z-10"
                 style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
              <div>
                <div className="flex justify-between items-start mb-8">
                  <h2 className="text-2xl font-bold uppercase tracking-[0.3em] group-hover:text-[var(--accent)] transition-colors duration-500">{item.title}</h2>
                  <div className="p-2 transition-all duration-500 group-hover:drop-shadow(0 0 20px var(--accent))" style={{ color: 'var(--accent)' }}>
                    {item.icon}
                  </div>
                </div>
                <p className="text-base leading-none font-light mb-8 transition-colors duration-500 text-[var(--desc-color)]">{item.desc}</p>
              </div>
              <div className="flex items-center text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100 transition-all duration-500" style={{ color: 'var(--accent)' }}>
                <span>OPEN DASHBOARD</span>
                <ArrowRight size={12} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </nav>
    </div>
  );
}