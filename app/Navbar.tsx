'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Shield } from 'lucide-react';
import { useAuth } from '../lib/auth-context';
import { cn } from '../lib/utils';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/roster', label: 'ROSTER' },
  { href: '/scrims', label: 'SCRIMS' },
  { href: '/stats', label: 'STATS' },
  { href: '/contacts', label: 'CONTACTS' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#0b0b0b]/95 backdrop-blur-md border-b border-[#ffd000]/20'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Логотип: Текст заменен на Изображение */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            {/* Эффект свечения за логотипом */}
            <div className="absolute inset-0 bg-[#ffd000]/10 group-hover:bg-[#ffd000]/25 transition-all rounded-full blur-sm" />
            
            {/* Твой файл логотипа. Путь /logo.png указывает на папку public */}
            <img 
              src="/logo.png" 
              alt="HF Logo" 
              className="relative z-10 w-full h-full object-contain transition-transform group-hover:scale-110 duration-300"
            />
          </div>
          
          <span className="font-orbitron font-700 text-white text-sm tracking-widest hidden sm:block">
            HF <span className="text-[#ffd000]">TEAM</span>
          </span>
        </Link>

        {/* Ссылки (без изменений) */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'px-4 py-2 font-rajdhani font-600 text-sm tracking-widest uppercase transition-all duration-200',
                pathname === link.href
                  ? 'text-[#ffd000]'
                  : 'text-gray-400 hover:text-white',
              )}
            >
              {pathname === link.href && (
                <span className="mr-1 text-[#ffd000]">›</span>
              )}
              {link.label}
            </Link>
          ))}
        </div>

        {/* Кнопка ADMIN (желтый стиль) */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/admin"
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 border text-xs font-rajdhani font-600 uppercase tracking-widest transition-all duration-200',
              user
                ? 'border-[#ffd000]/50 text-[#ffd000] hover:border-[#ffd000] hover:shadow-[0_0_15px_rgba(255,208,0,0.3)]'
                : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-white',
            )}
          >
            <Shield size={12} />
            {user ? 'ADMIN' : 'LOGIN'}
          </Link>
        </div>

        {/* Кнопка мобильного меню */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-gray-400 hover:text-white"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Мобильное меню */}
      {open && (
        <div className="md:hidden bg-[#0b0b0b]/98 backdrop-blur border-b border-[#ffd000]/20">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'px-4 py-3 font-rajdhani font-600 text-sm tracking-widest uppercase transition-colors border-l-2',
                  pathname === link.href
                    ? 'text-[#ffd000] border-[#ffd000] bg-[#ffd000]/5'
                    : 'text-gray-400 hover:text-white border-transparent',
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}