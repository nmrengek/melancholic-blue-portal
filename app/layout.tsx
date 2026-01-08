import "./globals.css";
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from "../components/ThemeToggle";
import Breadcrumbs from "../components/Breadcrumbs";
import NavigationMenu from "../components/NavigationMenu";

export const metadata = {
  title: "MELANCHOLIC BLUE",
  description: "External Brain Project",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="dark">
      <body className="antialiased selection:bg-cyan-500/30 font-sans transition-colors duration-500"
            style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
        
        {/* 🏁 コックピット・ヘッダー */}
        <header className="fixed top-0 inset-x-0 z-50 border-b border-slate-500/10 backdrop-blur-md transition-all duration-500"
                style={{ backgroundColor: 'var(--header-bg)' }}>
          <div className="max-w-4xl mx-auto px-8 h-16 flex items-center justify-between gap-4">
            
            <div className="flex items-center min-w-0 flex-1">
              <Link href="/" className="flex items-center gap-3 group shrink-0">
                {/* 🌟 脳ロゴ：黒背景画像をどちらのモードでも消えないようにハック
                    - ダークモード：mix-blend-screen で黒を消し、シアンを発光させる。
                    - ライトモード：invert(反転)させて黒背景を白(透明)にし、シアンを濃い紺色に変える。
                */}
                <div className="relative w-6 h-6 transition-all duration-500 group-hover:scale-110 
                                mix-blend-multiply dark:mix-blend-screen 
                                invert dark:invert-0 
                                brightness-75 dark:brightness-125">
                  <Image 
                    src="/brain-bg.png" 
                    alt="Logo" 
                    fill 
                    className="object-contain" 
                    priority 
                  />
                </div>
                {/* 🌟 修正：ブランド名を極小 (11px / 12px) に。高級車のエンブレムサイズ。 */}
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.4em] uppercase text-[var(--foreground)] truncate">
                  MELANCHOLIC BLUE
                </span>
              </Link>
              
              <div className="hidden md:block">
                <Breadcrumbs />
              </div>
            </div>
            
            <div className="flex items-center gap-1 shrink-0">
              <span className="hidden sm:block text-[8px] tracking-widest text-slate-500 uppercase font-light mr-1">V1.1.</span>
              <ThemeToggle />
              <NavigationMenu />
            </div>
          </div>
        </header>

        <main className="pt-32 pb-20 max-w-4xl mx-auto px-6 min-h-screen">
          {children}
        </main>

        <footer className="py-24 border-t border-slate-900/50 text-center opacity-30">
          <div className="space-y-4">
            <p className="text-[9px] tracking-[0.4em] uppercase font-bold text-[var(--accent)] mb-2">Keep On Praying, Keep On Running.</p>
            <p className="text-[9px] tracking-[0.3em] uppercase font-bold text-[var(--accent)]">
              <span className="text-[12px] inline-block translate-y-[1px] mr-1">©</span> 2025 YU KURANAGA.
            </p>
          </div>
        </footer>

      </body>
    </html>
  );
}