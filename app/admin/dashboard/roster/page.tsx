'use client';

import { useState, useEffect } from 'react';
import { db } from '../../../../firebase'; 
import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import Link from 'next/link';

export default function RosterEditor() {
  const [players, setPlayers] = useState<any[]>([]);
  const [nick, setNick] = useState('');
  const [role, setRole] = useState('Entry Fragger');
  // НОВОЕ: состояние для выбора состава
  const [teamType, setTeamType] = useState('MAIN'); 
  const [loading, setLoading] = useState(false);

  const fetchPlayers = async () => {
    try {
      const q = query(collection(db, 'roster'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setPlayers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchPlayers(); }, []);

  const addPlayer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nick) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'roster'), {
        nickname: nick,
        role: role,
        teamType: teamType, // Сохраняем тип состава
        createdAt: new Date(),
        status: 'Active'
      });
      setNick('');
      fetchPlayers();
    } catch (e) { alert("Ошибка!"); }
    finally { setLoading(false); }
  };

  const removePlayer = async (id: string) => {
    if (confirm('Удалить?')) {
      await deleteDoc(doc(db, 'roster', id));
      fetchPlayers();
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-white p-10 font-rajdhani">
      <Link href="/admin/dashboard" className="text-[#ffd000] uppercase font-bold text-xs hover:underline tracking-widest">
        ← Назад в штаб
      </Link>
      
      <h1 className="text-4xl font-orbitron font-black italic my-8 uppercase tracking-tighter">
        Roster <span className="text-[#ffd000]">_Editor</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <form onSubmit={addPlayer} className="bg-zinc-900/50 p-8 border border-white/5 space-y-5 h-fit backdrop-blur-sm">
          <div>
            <label className="block text-[10px] text-gray-500 uppercase mb-2 font-bold tracking-widest">Никнейм</label>
            <input 
              value={nick} 
              onChange={e => setNick(e.target.value)} 
              placeholder="НИКНЕЙМ" 
              className="w-full bg-black border border-white/10 p-3 outline-none focus:border-[#ffd000] uppercase font-bold text-xl italic" 
            />
          </div>

          {/* НОВОЕ: Выбор состава */}
          <div>
            <label className="block text-[10px] text-gray-500 uppercase mb-2 font-bold tracking-widest">Тип состава</label>
            <select 
              value={teamType} 
              onChange={e => setTeamType(e.target.value)} 
              className="w-full bg-black border border-white/10 p-3 outline-none focus:border-[#ffd000] uppercase font-bold cursor-pointer"
            >
              <option value="MAIN">Основной состав</option>
              <option value="ACADEMY">Академия</option>
              <option value="SUB">Второй состав (Замена)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-gray-500 uppercase mb-2 font-bold tracking-widest">Роль</label>
            <select 
              value={role} 
              onChange={e => setRole(e.target.value)} 
              className="w-full bg-black border border-white/10 p-3 outline-none focus:border-[#ffd000] uppercase font-bold cursor-pointer"
            >
              <option>Entry Fragger</option>
              <option>AWPer</option>
              <option>IGL</option>
              <option>Lurker</option>
              <option>Support</option>
              <option>Coach</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-[#ffd000] py-4 font-black uppercase italic text-black hover:bg-[#ffdb33] transition-all"
          >
            {loading ? 'Запись...' : 'Добавить в базу'}
          </button>
        </form>

        <div className="space-y-6">
          {/* Группировка в списке для удобства */}
          {['MAIN', 'ACADEMY', 'SUB'].map(type => (
            <div key={type} className="space-y-2">
              <h2 className="text-[10px] uppercase tracking-widest text-gray-500 font-black border-b border-white/5 pb-2">
                {type === 'MAIN' ? 'Main _Units' : type === 'ACADEMY' ? 'Academy _Units' : 'Reserve _Units'}
              </h2>
              {players.filter(p => p.teamType === type).map(p => (
                <div key={p.id} className="flex justify-between items-center bg-zinc-900/50 p-4 border-l-2 border-[#ffd000] group">
                  <div>
                    <div className="text-xl font-black uppercase italic tracking-tighter">{p.nickname}</div>
                    <div className="text-[9px] text-gray-500 uppercase font-bold">{p.role}</div>
                  </div>
                  <button onClick={() => removePlayer(p.id)} className="text-gray-700 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all text-[10px] font-black uppercase">
                    Удалить
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}