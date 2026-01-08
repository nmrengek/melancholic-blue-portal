'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Breadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter((v) => v);

  if (pathSegments.length === 0) return null;

  return (
    <nav className="flex items-center font-sans text-sm font-bold uppercase tracking-[0.4em]">
      {/* 🌟 修正：スラッシュにアクセントカラーを適用し、視認性を最大化 */}
      <span className="mx-4 text-[var(--accent)] opacity-60 font-black select-none">/</span>
      
      {pathSegments.map((segment, index) => {
        const href = `/${pathSegments.slice(0, index + 1).join('/')}`;
        const isLast = index === pathSegments.length - 1;
        
        return (
          <span key={href} className="flex items-center">
            {isLast ? (
              <span className="text-[var(--accent)] select-none">{segment}</span>
            ) : (
              <Link href={href} className="text-slate-500 hover:text-[var(--accent)] transition-colors">
                {segment}
              </Link>
            )}
            {!isLast && <span className="mx-4 text-[var(--accent)] opacity-60 font-black select-none">/</span>}
          </span>
        );
      })}
    </nav>
  );
}