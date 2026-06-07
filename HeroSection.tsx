'use client';

import Link from 'next/link';
import { ChevronRight, Zap } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,208,0,${p.alpha})`;
        ctx.fill();
      });
      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255,208,0,${0.05 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Diagonal accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-DEFAULT/[0.02] -skew-x-12 origin-top-right pointer-events-none" />

      {/* Yellow vertical line */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-yellow-DEFAULT/60 to-transparent pointer-events-none" />

      {/* HF Watermark */}
      <div className="hf-watermark" />

      {/* Noise overlay */}
      <div className="noise-overlay" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-yellow-DEFAULT/30 px-3 py-1.5 mb-8 animate-fade-in">
            <Zap size={12} className="text-yellow-DEFAULT fill-yellow-DEFAULT" />
            <span className="font-rajdhani font-600 text-yellow-DEFAULT text-xs uppercase tracking-[0.2em]">
              CS2 Esports Squad
            </span>
          </div>

          {/* Main title */}
          <h1
            className="font-orbitron font-900 text-white leading-none mb-4 animate-slide-up"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', animationDelay: '0.1s' }}
          >
            <span className="block">HF</span>
            <span className="block text-yellow-DEFAULT" style={{ WebkitTextStroke: '1px #ffd000' }}>
              TEAM
            </span>
          </h1>

          {/* Slogan */}
          <div
            className="flex items-center gap-4 mb-8 animate-slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="h-[1px] w-12 bg-yellow-DEFAULT/60" />
            <p className="font-rajdhani font-500 text-gray-400 uppercase tracking-[0.3em] text-sm">
              We Play. We Grind. We Win.
            </p>
          </div>

          {/* CTA buttons */}
          <div
            className="flex flex-wrap gap-4 animate-slide-up"
            style={{ animationDelay: '0.3s' }}
          >
            <Link href="/roster" className="btn-primary">
              Состав <ChevronRight size={14} />
            </Link>
            <Link href="/scrims" className="btn-outline">
              Праки
            </Link>
            <Link href="/contacts" className="btn-outline">
              Контакты
            </Link>
          </div>

          {/* Stats bar */}
          <div
            className="mt-16 flex flex-wrap gap-8 animate-slide-up"
            style={{ animationDelay: '0.4s' }}
          >
            {[
              { label: 'Основан', value: '2026' },
              { label: 'Игроков', value: '5+' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-orbitron font-700 text-yellow-DEFAULT text-2xl">
                  {stat.value}
                </span>
                <span className="text-gray-600 text-xs font-rajdhani uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0b0b0b] to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-gray-600 text-xs font-rajdhani uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-yellow-DEFAULT/60 to-transparent" />
      </div>
    </section>
  );
}
