'use client';

import { useState } from 'react';
import { useAuth } from '../../lib/auth-context';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await signIn(email, password);
      router.push('/'); // После входа кидаем на главную
    } catch (err: any) {
      setError('ОШИБКА ДОСТУПА: НЕВЕРНЫЙ ЛОГИН ИЛИ ПАРОЛЬ');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-black px-4 relative">
      {/* Сетка на фоне */}
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="w-full max-w-md z-10">
        <div className="border border-amber-400 bg-black p-8 shadow-[0_0_30px_rgba(251,191,36,0.1)]">
          <h1 className="text-3xl font-orbitron font-black text-amber-400 mb-2 uppercase italic">Авторизация</h1>
          <p className="text-gray-500 font-rajdhani mb-8 uppercase tracking-widest text-sm italic">Вход в систему управления HF</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-amber-400 text-xs font-bold uppercase mb-2 tracking-tighter">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-amber-400 outline-none transition-colors font-rajdhani"
                placeholder="commander@hf-team.com"
                required
              />
            </div>

            <div>
              <label className="block text-amber-400 text-xs font-bold uppercase mb-2 tracking-tighter">Пароль</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-amber-400 outline-none transition-colors font-rajdhani"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-500 p-3 text-red-500 text-xs font-bold uppercase italic">
                {error}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-500 text-black font-black py-4 uppercase italic tracking-widest transition-all transform active:scale-95"
            >
              Войти в систему
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}