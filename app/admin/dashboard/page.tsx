'use client';

import { useAuth } from '../../../lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push('/admin');
  }, [user, router]);

  if (!user) return null;

  return (
    <main className="min-h-screen bg-black p-8 font-rajdhani text-white">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-end border-b border-red-600/30 pb-6 mb-12">
          <h1 className="text-4xl font-orbitron font-black uppercase italic">CONTROL <span className="text-red-600">CENTER</span></h1>
          <button onClick={() => signOut()} className="border border-red-600 text-red-600 px-4 py-1 hover:bg-red-600 hover:text-white transition-all uppercase text-xs font-black">Logout</button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-white/10 bg-white/5 p-8 group hover:border-red-600/50 transition-all">
            <h3 className="text-2xl font-black mb-4 group-hover:text-red-600 uppercase italic">Roster_Mgmt</h3>
            <p className="text-gray-400 text-sm mb-8">Управление составом команды в реальном времени.</p>
            {/* ВОТ ЭТА КНОПКА ТЕПЕРЬ ТОЧНО РАБОТАЕТ */}
            <Link href="/admin/dashboard/roster" className="block w-full bg-red-600 py-3 text-center text-xs uppercase font-black hover:bg-red-700 transition-all">
              Открыть редактор
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}