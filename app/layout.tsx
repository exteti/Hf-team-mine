import type { Metadata } from 'next';
import { Orbitron, Rajdhani, Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../lib/auth-context';
import Navbar from './Navbar';
import './globals.css';


const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  variable: '--font-rajdhani',
  weight: ['300', '400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'HF Team — CS2 Esports',
  description: 'Official website of HF Team',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${orbitron.variable} ${rajdhani.variable} ${inter.variable}`}>
      <body className="bg-[#0b0b0b] text-white font-inter antialiased overflow-x-hidden">
        <AuthProvider>
          {/* Главный контейнер, который держит фон для всех страниц */}
          <div className="relative min-h-screen">
            
            {/* 1. ЛОГОТИП НА ФОНЕ (САМЫЙ НИЖНИЙ СЛОЙ) */}
            <div 
              className="fixed inset-0 z-0 pointer-events-none opacity-[0.12] flex items-center justify-center"
              style={{
                backgroundImage: 'url("/logo.png")',
                backgroundSize: '35%', 
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                filter: 'grayscale(100%) brightness(0.7)',
              }}
            />

            {/* 2. КИБЕР-СЕТКА (ПОВЕРХ ЛОГОТИПА) */}
            <div
              className="fixed inset-0 pointer-events-none z-[1]"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,208,0,0.03) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,208,0,0.03) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
              }}
            />

            {/* 3. ГРАДИЕНТ ЗАТЕМНЕНИЯ */}
            <div className="fixed inset-0 z-[2] bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none" />

            <Navbar />
            
            {/* 4. КОНТЕНТ СТРАНИЦ (Z-10 ЧТОБЫ БЫТЬ ВЫШЕ ФОНА) */}
            <main className="relative z-10 w-full">
              {children}
            </main>

            <footer className="relative z-10 w-full border-t border-white/10 bg-black/80 py-8 text-center text-sm text-white/70">
              <div className="max-w-6xl mx-auto px-4">
                © {new Date().getFullYear()} HF Team. Все права защищены.
              </div>
            </footer>

          </div>

          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#111',
                color: '#fff',
                border: '1px solid #ffd000',
                fontFamily: 'var(--font-rajdhani)',
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}