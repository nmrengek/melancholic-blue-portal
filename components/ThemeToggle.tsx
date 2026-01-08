'use client';
import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  // マウントされるまで待つ（エラー防止ハック）
  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('m-blue-theme');
    const initialMode = saved ? saved === 'dark' : true;
    setDarkMode(initialMode);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('m-blue-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('m-blue-theme', 'light');
    }
  }, [darkMode, mounted]);

  if (!mounted) return <div className="w-8 h-8" />; // 読み込み中のガタつき防止

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-cyan-400"
      aria-label="テーマ切替"
    >
      {darkMode ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
    </button>
  );
}