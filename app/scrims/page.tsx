'use client';

import { useEffect, useState } from 'react';
import { db } from '../../firebase'; 
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

interface Scrim {
  id: string;
  opponent: string;
  map: string;
  date: any;
  status: string; // 'Upcoming' | 'Live' | 'Finished'
  result?: string;
}

export default function PublicScrims() {
  const [scrims, setScrims] = useState<Scrim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScrims = async () => {
      try {
        const q = query(collection(db, 'scrims'), orderBy('date', 'desc'));
        const snap = await getDocs(q);
        const data = snap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Scrim[];
        setScrims(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchScrims();
  }, []);

  return (
    <main className="min-h-screen bg-transparent text-white font-rajdhani pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Заголовок: Красный бордер заменен на желтый */}
        <div className="mb-12 border-l-4 border-yellow-400 pl-6">
          <h1 className="text-5xl font-orbitron font-black uppercase italic tracking-tighter">
            SCRI<span className="text-yellow-400">MS</span>_LOG
          </h1>
          <p className="text-gray-500 text-xs mt-2 uppercase tracking-[0.3em]">Schedule & Combat History</p>
        </div>

        {loading ? (
          /* Текст загрузки стал желтым */
          <div className="text-yellow-400 animate-pulse font-black uppercase tracking-widest text-center py-20">
            Accessing encrypted schedules...
          </div>
        ) : (
          <div className="space-y-4">
            {scrims.map((scrim) => (
              /* Ховер-бордер теперь желтый */
              <div key={scrim.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-zinc-900/40 border border-white/5 p-6 hover:border-yellow-400/30 transition-all group">
                {/* Дата и статус */}
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">{new Date(scrim.date?.seconds * 1000).toLocaleDateString()}</div>
                  {/* Статус Live теперь в желтом пульсирующем цвете */}
                  <div className={`text-[10px] font-black uppercase mt-1 ${scrim.status === 'Live' ? 'text-yellow-400 animate-pulse' : 'text-gray-400'}`}>
                    ● {scrim.status}
                  </div>
                </div>

                {/* Противник: Акцент при наведении и VS стали желтыми */}
                <div className="text-xl font-black uppercase italic tracking-tighter group-hover:text-yellow-400 transition-colors">
                  <span className="text-white">HF TEAM</span> 
                  <span className="mx-2 text-yellow-400 font-orbitron text-sm not-italic underline decoration-yellow-400/30 underline-offset-4">VS</span> 
                  <span className="text-white/90">{scrim.opponent}</span>
                </div>

                {/* Карта */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-600 uppercase font-bold">Map:</span>
                  <span className="text-sm font-bold uppercase tracking-widest text-yellow-400/80">{scrim.map}</span>
                </div>

                {/* Результат: Фон, бордер и тень изменены на желтый */}
                <div className="text-right">
                  {scrim.result ? (
                    <span className="bg-yellow-400/10 border border-yellow-400/50 px-4 py-1 font-black text-xl italic uppercase text-white shadow-[0_0_10px_rgba(255,208,0,0.15)] font-orbitron">
                      {scrim.result}
                    </span>
                  ) : (
                    <span className="text-[10px] text-gray-700 uppercase font-black tracking-widest">Waiting for Data</span>
                  )}
                </div>
              </div>
            ))}

            {scrims.length === 0 && (
              <div className="border border-dashed border-white/10 p-20 text-center text-gray-600 uppercase tracking-widest italic bg-zinc-900/20">
                [ No scheduled operations found in the log ]
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}