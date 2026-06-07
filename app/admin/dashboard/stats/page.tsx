'use client';

import { useState, useEffect } from 'react';
import { db } from '../../../../firebase';
import { collection, getDocs, doc, setDoc, query, where } from 'firebase/firestore';
import Link from 'next/link';

export default function StatsAutoEditor() {
  const [loading, setLoading] = useState(false);
  const [currentStats, setCurrentStats] = useState({ wins: 0, losses: 0, winRate: '0%' });

  // Загружаем текущую статистику из базы при входе на страницу
  useEffect(() => {
    const fetchCurrent = async () => {
      try {
        const snap = await getDocs(collection(db, 'stats'));
        snap.forEach(d => { 
          if(d.id === 'global') setCurrentStats(d.data() as any); 
        });
      } catch (e) {
        console.error("Ошибка загрузки:", e);
      }
    };
    fetchCurrent();
  }, []);

  const syncStats = async () => {
    setLoading(true);
    try {
      // 1. Берем из базы только завершенные матчи (status == Finished)
      const q = query(collection(db, 'scrims'), where('status', '==', 'Finished'));
      const querySnapshot = await getDocs(q);
      
      let wins = 0;
      let losses = 0;

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.result && data.result.includes(':')) {
          const [teamScore, oppScore] = data.result.split(':').map(Number);
          if (teamScore > oppScore) wins++;
          else if (teamScore < oppScore) losses++;
        }
      });

      const total = wins + losses;
      const winRate = total > 0 ? Math.round((wins / total) * 100) + '%' : '0%';

      // 2. Сохраняем итоговый результат в stats/global
      await setDoc(doc(db, 'stats', 'global'), {
        wins: Number(wins),
        losses: Number(losses),
        winRate: winRate,
        lastUpdate: new Date()
      }, { merge: true });

      setCurrentStats({ wins, losses, winRate });
      alert("Синхронизация завершена! Данные обновлены.");
    } catch (e) {
      console.error("Ошибка Firebase:", e);
      alert("Ошибка при обновлении базы данных.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10 font-rajdhani text-center">
      {/* Ссылка "Back to HQ" теперь желтая */}
      <Link href="/admin/dashboard" className="text-[#ffd000] text-xs font-bold uppercase block mb-10 hover:underline tracking-widest">
        ← Back to HQ
      </Link>
      
      <h1 className="text-5xl font-orbitron font-black italic mb-2 uppercase tracking-tighter">
        Auto_<span className="text-[#ffd000]">Sync</span>
      </h1>
      <p className="text-gray-500 mb-12 text-[10px] uppercase tracking-[0.4em] italic">
        [ Scrims_Log Analysis Engine ]
      </p>

      <div className="max-w-2xl mx-auto bg-zinc-900/30 border border-white/5 p-12 relative overflow-hidden shadow-2xl">
        {/* Декоративный элемент в углу стал желтым */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-[#ffd000]/5 -rotate-45 translate-x-10 -translate-y-10"></div>

        <div className="grid grid-cols-3 gap-8 mb-12 relative z-10">
          <div>
            <div className="text-[10px] text-gray-500 uppercase font-bold mb-2 tracking-widest">Wins</div>
            <div className="text-4xl font-orbitron font-black text-green-500">{currentStats.wins}</div>
          </div>
          <div className="border-x border-white/10">
            {/* Метка Win_Rate теперь желтая */}
            <div className="text-[10px] text-[#ffd000] uppercase font-bold mb-2 tracking-widest">Win_Rate</div>
            <div className="text-4xl font-orbitron font-black text-white">{currentStats.winRate}</div>
          </div>
          <div>
            <div className="text-[10px] text-gray-500 uppercase font-bold mb-2 tracking-widest">Losses</div>
            {/* Цвет проигрышей можно оставить красным для контраста, но для полной чистоты стиля меняем на белый или приглушенный желтый */}
            <div className="text-4xl font-orbitron font-black text-[#ffd000]">{currentStats.losses}</div>
          </div>
        </div>

        {/* Главная кнопка: теперь ярко-желтая с черным текстом */}
        <button 
          onClick={syncStats}
          disabled={loading}
          className="w-full bg-[#ffd000] py-6 font-black uppercase italic text-black hover:bg-[#ffdb33] transition-all shadow-[0_0_30px_rgba(255,208,0,0.2)] disabled:opacity-50 active:scale-[0.98]"
        >
          {loading ? 'ANALYZING_SCRIMS...' : 'RECALCULATE GLOBAL STATS'}
        </button>
      </div>

      <p className="mt-8 text-[8px] text-zinc-700 uppercase tracking-[0.5em]">
        HF_SYSTEM_CORE_V2.0
      </p>
    </div>
  );
}