'use client';

import { useState, useEffect } from 'react';
import { db } from '../../../../firebase'; 
import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import Link from 'next/link';

export default function ScrimsEditor() {
  const [scrims, setScrims] = useState<any[]>([]);
  const [opponent, setOpponent] = useState('');
  const [map, setMap] = useState('Mirage');
  const [status, setStatus] = useState('Upcoming');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  // Загрузка списка скримов
  const fetchScrims = async () => {
    try {
      const q = query(collection(db, 'scrims'), orderBy('date', 'desc'));
      const snap = await getDocs(q);
      setScrims(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) { console.error("Ошибка загрузки:", e); }
  };

  useEffect(() => { fetchScrims(); }, []);

  // Добавление матча
  const addScrim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!opponent) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'scrims'), {
        opponent,
        map,
        status,
        result: result || 'TBD',
        date: new Date(),
      });
      setOpponent('');
      setResult('');
      fetchScrims();
    } catch (e) { alert("Ошибка при сохранении!"); }
    finally { setLoading(false); }
  };

  // Удаление матча
  const removeScrim = async (id: string) => {
    if (confirm('Удалить запись о матче?')) {
      await deleteDoc(doc(db, 'scrims', id));
      fetchScrims();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10 font-rajdhani">
      {/* Ссылка возврата теперь желтая */}
      <Link href="/admin/dashboard" className="text-[#ffd000] uppercase font-bold text-xs hover:underline tracking-widest">
        ← Вернуться в штаб
      </Link>
      
      <h1 className="text-4xl font-orbitron font-black italic my-8 uppercase tracking-tighter">
        Scrims <span className="text-[#ffd000]">_Editor</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Форма: фокусы на инпутах изменены на желтый */}
        <form onSubmit={addScrim} className="bg-zinc-900/50 p-8 border border-white/5 space-y-5 h-fit">
          <div>
            <label className="block text-[10px] text-gray-500 uppercase mb-2 font-bold tracking-widest">Противник</label>
            <input 
              value={opponent} 
              onChange={e => setOpponent(e.target.value)} 
              placeholder="NAME" 
              className="w-full bg-black border border-white/10 p-3 outline-none focus:border-[#ffd000] uppercase font-bold text-xl italic transition-colors" 
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-gray-500 uppercase mb-2 font-bold tracking-widest">Карта</label>
              <select value={map} onChange={e => setMap(e.target.value)} className="w-full bg-black border border-white/10 p-3 outline-none focus:border-[#ffd000] uppercase font-bold cursor-pointer transition-colors">
                <option>Mirage</option><option>Ancient</option><option>Anubis</option><option>Inferno</option><option>Nuke</option><option>Vertigo</option><option>Dust 2</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 uppercase mb-2 font-bold tracking-widest">Статус</label>
              <select 
                value={status} 
                onChange={e => setStatus(e.target.value)} 
                className="w-full bg-black border border-white/10 p-3 outline-none focus:border-[#ffd000] uppercase font-bold text-[#ffd000] cursor-pointer transition-colors"
              >
                <option>Upcoming</option><option>Live</option><option>Finished</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-gray-500 uppercase mb-2 font-bold tracking-widest">Результат (необязательно)</label>
            <input 
              value={result} 
              onChange={e => setResult(e.target.value)} 
              placeholder="13:10" 
              className="w-full bg-black border border-white/10 p-3 outline-none focus:border-[#ffd000] uppercase font-bold transition-colors" 
            />
          </div>

          {/* Кнопка действия стала желтой с черным текстом */}
          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-[#ffd000] py-4 font-black uppercase italic text-black hover:bg-[#ffdb33] transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(255,208,0,0.2)]"
          >
            {loading ? 'Sincronizing...' : 'Записать в лог'}
          </button>
        </form>

        {/* Список последних игр: бордер и акценты заменены на желтый */}
        <div className="space-y-3">
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-4 font-bold">Recent _Matches</h2>
          {scrims.map(s => (
            <div key={s.id} className="flex justify-between items-center bg-zinc-900 p-5 border-l-4 border-[#ffd000] group hover:bg-zinc-800 transition-all">
              <div>
                <div className="text-2xl font-black uppercase italic tracking-tighter">vs {s.opponent}</div>
                <div className="flex gap-3 mt-1">
                  <span className="text-[10px] bg-white/5 px-2 py-0.5 text-gray-400 uppercase font-bold tracking-tighter">{s.map}</span>
                  <span className={`text-[10px] font-black uppercase tracking-tighter ${s.status === 'Live' ? 'text-[#ffd000] animate-pulse' : 'text-gray-600'}`}>
                    {s.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-2xl font-orbitron font-black text-[#ffd000] italic">{s.result}</div>
                <button 
                  onClick={() => removeScrim(s.id)} 
                  className="text-gray-700 hover:text-[#ffd000] transition-colors uppercase text-[10px] font-black tracking-widest"
                >
                  Del
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}