'use client';

export default function Contacts() {
  const contactLinks = [
    { label: 'Discord', url: 'https://discord.gg/Sr4ab7UTt', color: 'hover:text-[#5865F2]' },
    { label: 'Telegram', url: 'https://t.me/HFt1m', color: 'hover:text-[#0088cc]' },
    { label: 'Business Email', url: 'mailto:hfteamofficial67@gmail.com', color: 'hover:text-[#ffd000]' },
  ];

  return (
    <main className="min-h-screen bg-transparent text-white font-rajdhani pt-32 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Заголовок: Теперь желтый */}
        <div className="mb-20 border-r-4 border-[#ffd000] pr-6 text-right">
          <h1 className="text-6xl font-orbitron font-black uppercase italic tracking-tighter">
            ESTABLISH_<span className="text-[#ffd000]">CONTACT</span>
          </h1>
          <p className="text-gray-500 text-xs mt-2 uppercase tracking-[0.4em]">Direct Communication Channels</p>
        </div>

        {/* Сетка ссылок */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-zinc-900/40 border border-white/5 p-12 group hover:border-[#ffd000]/50 transition-all text-center relative block"
            >
               {/* Угловой декор при наведении стал желтым */}
               <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#ffd000] opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#ffd000] opacity-0 group-hover:opacity-100 transition-opacity"></div>
               
               <span className={`text-2xl font-orbitron font-black uppercase italic transition-all duration-300 ${link.color} tracking-widest`}>
                 {link.label}
               </span>
            </a>
          ))}
        </div>

        {/* Секция Join Us: заменена на желтую гамму */}
        <div className="mt-20 p-12 bg-[#ffd000]/5 border border-[#ffd000]/20 text-center relative overflow-hidden group">
          <div className="absolute -bottom-10 -right-10 text-9xl font-black opacity-5 italic font-orbitron select-none group-hover:text-[#ffd000] group-hover:opacity-10 transition-all duration-700">HF</div>
          <h2 className="text-3xl font-orbitron font-black uppercase italic mb-4 text-[#ffd000]">Хочешь в состав?</h2>
          <p className="text-gray-400 max-w-xl mx-auto uppercase text-sm tracking-widest leading-relaxed">
            Мы всегда в поиске молодых талантов. <br/>
            Присылай свой <span className="text-white font-bold">Faceit Link</span> в наш Discord.
          </p>
        </div>
      </div>
    </main>
  );
}