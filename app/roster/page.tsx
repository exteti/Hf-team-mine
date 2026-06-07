'use client';

import { useEffect, useState } from 'react';
import { db } from '../../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

// Обновили интерфейс, добавив teamType
interface Player {
  id: string;
  nickname: string;
  role: string;
  status: string;
  teamType?: string; 
}

export default function PublicRoster() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getRoster = async () => {
      try {
        const q = query(collection(db, 'roster'), orderBy('createdAt', 'asc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Player[];
        
        setPlayers(data);
      } catch (error) {
        console.error("Ошибка загрузки ростера:", error);
      } finally {
        setLoading(false);
      }
    };

    getRoster();
  }, []);

  // Вспомогательная функция для отрисовки секций состава
  const renderSection = (title: string, type: string) => {
    const filtered = players.filter(p => p.teamType === type);
    if (filtered.length === 0) return null;

    return (
      <div className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-2xl font-orbitron font-900 uppercase italic tracking-tighter text-white">
            {title} <span className="text-[#ffd000]">_DIVISION</span>
          </h2>
          <div className="h-px flex-grow bg-white/10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((player) => (
            <div 
              key={player.id} 
              className="group relative border border-white/10 bg-zinc-900/30 p-8 hover:border-[#ffd000]/50 transition-all overflow-hidden backdrop-blur-sm"
            >
              <div className="absolute -right-2 -bottom-2 text-white/5 text-7xl font-black italic uppercase select-none group-hover:text-[#ffd000]/10 transition-colors">
                {player.role.split(' ')[0]}
              </div>

              <div className="relative z-10">
                <div className="text-[10px] text-[#ffd000] font-bold uppercase tracking-[0.4em] mb-2">Operative_Detected</div>
                
                <div className="text-4xl font-orbitron font-black italic uppercase tracking-tight group-hover:text-[#ffd000] transition-colors">
                  {player.nickname}
                </div>
                
                <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-zinc-400 text-xs uppercase font-bold tracking-widest">{player.role}</span>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] text-green-500 font-black uppercase">Online</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-transparent text-white font-rajdhani pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-16">
          <h1 className="text-6xl font-orbitron font-black italic uppercase tracking-tighter">
            ACTIVE <span className="text-[#ffd000]">ROSTER</span>
          </h1>
          <div className="h-1 w-20 bg-[#ffd000] mt-2 shadow-[0_0_15px_rgba(255,208,0,0.4)]"></div>
        </div>

        {loading ? (
          <div className="flex items-center gap-3 text-[#ffd000] font-black uppercase tracking-widest animate-pulse">
            <div className="w-4 h-4 bg-[#ffd000] rounded-full shadow-[0_0_10px_rgba(255,208,0,0.5)]"></div>
            Synchronizing Database...
          </div>
        ) : (
          <>
            {/* Группируем вывод по категориям */}
            {renderSection("Main", "MAIN")}
            {renderSection("Academy", "ACADEMY")}
            {renderSection("Reserve", "SUB")}

            {players.length === 0 && (
              <div className="col-span-full border border-dashed border-white/10 p-20 text-center text-zinc-600 uppercase tracking-widest italic bg-zinc-900/10">
                No active units found. Update roster in Admin Panel.
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}