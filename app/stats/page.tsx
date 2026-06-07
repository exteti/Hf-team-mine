'use client';


import { useEffect, useState } from 'react';
import { db } from '../../firebase'; 
import { doc, getDoc } from 'firebase/firestore';

export default function PublicStats() {
  const [stats, setStats] = useState({ wins: 0, losses: 0, winRate: '0%' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'stats', 'global'));
        if (docSnap.exists()) {
          setStats(docSnap.data() as any);
        }
      } catch (e) {
        console.error("Error fetching stats:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <main className="min-h-screen bg-transparent text-white font-rajdhani pt-32 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-7xl font-orbitron font-black uppercase italic tracking-tighter mb-4">
            SYSTEM_<span className="text-yellow-400">STATS</span>
          </h1>
          {/* Красная линия стала желтой */}
          <div className="h-1 w-32 bg-yellow-400 mx-auto"></div>
          <p className="text-gray-500 mt-6 uppercase tracking-[0.5em] text-xs">Global Combat Performance Data</p>
        </div>

        {loading ? (
          <div className="text-center text-yellow-400 animate-pulse font-black uppercase tracking-widest">
            Decrypting database...
          </div>
        ) : (
          /* Тень заменена на желтую */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-white/10 border border-white/10 shadow-[0_0_50px_rgba(255,208,0,0.1)]">
            {/* Wins - оставляем зеленым, так как это стандарт успеха, либо можно тоже в желтый */}
            <div className="bg-black p-12 text-center">
              <div className="text-gray-500 uppercase text-[10px] font-black tracking-widest mb-2">Total_Wins</div>
              <div className="text-6xl font-orbitron font-black text-green-500 italic">{stats.wins}</div>
            </div>

            {/* WinRate - заменено на желтый */}
            <div className="bg-zinc-900/50 p-12 text-center border-x border-white/10">
              <div className="text-yellow-400 uppercase text-[10px] font-black tracking-widest mb-2">Win_Rate</div>
              <div className="text-7xl font-orbitron font-black text-white italic">{stats.winRate}</div>
            </div>

            {/* Losses - заменено на белый или тускло-желтый (вместо красного) */}
            <div className="bg-black p-12 text-center">
              <div className="text-gray-500 uppercase text-[10px] font-black tracking-widest mb-2">Total_Losses</div>
              <div className="text-6xl font-orbitron font-black text-yellow-700 italic">{stats.losses}</div>
            </div>
          </div>
        )}

        <div className="mt-20 border border-white/5 bg-zinc-900/20 p-10">
          <h3 className="font-orbitron font-black italic uppercase text-xl mb-6 flex items-center gap-4">
            {/* Анимация заменена на желтую */}
            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></span>
            Performance_Note
          </h3>
          <p className="text-gray-400 leading-relaxed uppercase text-sm tracking-wide">
            Данные обновляются в реальном времени после каждой официальной операции (скрима или турнирного матча). 
            Текущие показатели отражают общую готовность состава <span className="text-white font-bold">HF TEAM</span> к соревновательному сезону 2026.
          </p>

        </div>
      </div>
    </main>
  );
}