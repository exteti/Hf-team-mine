'use client';

import { useAuth } from '../../lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push('/login'); 
  }, [user, router]);

  if (!user) return null;

  return (
    <main className="min-h-screen bg-transparent text-white font-rajdhani pt-32 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Шапка управления: Красный заменен на желтый */}
        <header className="flex justify-between items-end border-b border-[#ffd000]/30 pb-6 mb-12">
          <div>
            <h1 className="text-5xl font-orbitron font-black uppercase italic tracking-tighter">
              CONTROL <span className="text-[#ffd000]">CENTER</span>
            </h1>
            <p className="text-gray-500 text-[10px] mt-2 uppercase tracking-[0.4em]">
              Admin Session: <span className="text-white">{user.email}</span>
            </p>
          </div>
          {/* Кнопка LOGOUT: теперь в желтом стиле */}
          <button 
            onClick={() => signOut()}
            className="bg-[#ffd000]/10 border border-[#ffd000] text-[#ffd000] px-6 py-2 hover:bg-[#ffd000] hover:text-black transition-all uppercase text-xs font-black italic shadow-[0_0_15px_rgba(255,208,0,0.2)]"
          >
            TERMINAL_LOGOUT
          </button>
        </header>

        {/* Сетка активных модулей */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* МОДУЛЬ 01: РОСТЕР */}
          <div className="border border-white/10 bg-white/5 p-8 hover:border-[#ffd000]/50 transition-all group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 p-2 text-[8px] text-white/20 font-mono">MOD_01</div>
            <h3 className="text-2xl font-black mb-4 group-hover:text-[#ffd000] transition-colors uppercase italic">Roster_Mgmt</h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed flex-grow">
              Управление составом команды. Добавление новых игроков и обновление ролей.
            </p>
            <Link 
              href="/admin/dashboard/roster" 
              className="block w-full bg-[#ffd000] py-4 text-center text-xs text-black uppercase font-black tracking-widest hover:bg-[#ffdb33] transition-all shadow-[0_0_15px_rgba(255,208,0,0.2)]"
            >
              ОТКРЫТЬ РЕДАКТОР
            </Link>
          </div>

          {/* МОДУЛЬ 02: СКРИМЫ */}
          <div className="border border-white/10 bg-white/5 p-8 hover:border-[#ffd000]/50 transition-all group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 p-2 text-[8px] text-white/20 font-mono">MOD_02</div>
            <h3 className="text-2xl font-black mb-4 group-hover:text-[#ffd000] transition-colors uppercase italic">Scrims_Log</h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed flex-grow">
              Журнал тренировочных матчей. Запись противников, карт и итоговых счетов.
            </p>
            <Link 
              href="/admin/dashboard/scrims" 
              className="block w-full bg-[#ffd000] py-4 text-center text-xs text-black uppercase font-black tracking-widest hover:bg-[#ffdb33] transition-all shadow-[0_0_15px_rgba(255,208,0,0.2)]"
            >
              ОТКРЫТЬ ЛОГ
            </Link>
          </div>

          {/* МОДУЛЬ 03: СТАТИСТИКА */}
          <div className="border border-white/10 bg-white/5 p-8 hover:border-[#ffd000]/50 transition-all group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 p-2 text-[8px] text-white/20 font-mono">MOD_03</div>
            <h3 className="text-2xl font-black mb-4 group-hover:text-[#ffd000] transition-colors uppercase italic">Stats_System</h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed flex-grow">
              Глобальные показатели эффективности: победы, поражения и общий винрейт.
            </p>
            <Link 
              href="/admin/dashboard/stats" 
              className="block w-full bg-[#ffd000] py-4 text-center text-xs text-black uppercase font-black tracking-widest hover:bg-[#ffdb33] transition-all shadow-[0_0_15px_rgba(255,208,0,0.2)]"
            >
              ОТКРЫТЬ МОДУЛЬ
            </Link>
          </div>

        </div>

        {/* Футер системы */}
        <footer className="mt-20 flex gap-4 items-center opacity-20">
            <div className="h-[1px] flex-grow bg-white"></div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-white italic">HF_OPERATING_SYSTEM_v2.0</div>
            <div className="h-[1px] w-20 bg-white"></div>
        </footer>
      </div>
    </main>
  );
}