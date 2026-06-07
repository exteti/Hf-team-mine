import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative border-t border-yellow-DEFAULT/10 bg-[#080808] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center bg-yellow-DEFAULT/10 border border-yellow-DEFAULT/20">
                <span className="font-orbitron font-900 text-yellow-DEFAULT text-sm">HF</span>
              </div>
              <div>
                <div className="font-orbitron font-700 text-white text-sm tracking-widest">HF TEAM</div>
                <div className="text-yellow-DEFAULT/60 text-xs font-rajdhani uppercase tracking-widest">CS2 Esports</div>
              </div>
            </div>
            <p className="text-gray-500 text-sm font-inter leading-relaxed">
              Профессиональная киберспортивная команда по CS2. Играем, улучшаемся, побеждаем.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-rajdhani font-700 text-yellow-DEFAULT uppercase tracking-widest text-sm mb-4">
              Навигация
            </h3>
            <div className="flex flex-col gap-2">
              {[
                { href: '/', label: 'Главная' },
                { href: '/roster', label: 'Состав' },
                { href: '/scrims', label: 'Праки' },
                { href: '/stats', label: 'Статистика' },
                { href: '/contacts', label: 'Контакты' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-500 hover:text-white text-sm font-inter transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <h3 className="font-rajdhani font-700 text-yellow-DEFAULT uppercase tracking-widest text-sm mb-4">
              Соцсети
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={process.env.NEXT_PUBLIC_DISCORD_URL || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-white text-sm font-inter transition-colors group"
              >
                <div className="w-8 h-8 flex items-center justify-center border border-white/10 group-hover:border-yellow-DEFAULT/40 transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
                  </svg>
                </div>
                Discord
              </a>
              <a
                href={process.env.NEXT_PUBLIC_TELEGRAM_URL || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-white text-sm font-inter transition-colors group"
              >
                <div className="w-8 h-8 flex items-center justify-center border border-white/10 group-hover:border-yellow-DEFAULT/40 transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </div>
                Telegram
              </a>
              <a
                href={process.env.NEXT_PUBLIC_STEAM_URL || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-white text-sm font-inter transition-colors group"
              >
                <div className="w-8 h-8 flex items-center justify-center border border-white/10 group-hover:border-yellow-DEFAULT/40 transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0z" />
                  </svg>
                </div>
                Steam Group
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs font-inter">
            © {new Date().getFullYear()} HF Team. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="text-gray-600 text-xs font-inter">Powered by</span>
            <span className="text-yellow-DEFAULT/60 text-xs font-rajdhani font-600 uppercase tracking-widest ml-1">HF Team</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
