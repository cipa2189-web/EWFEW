import React, { useState } from 'react';
import { useStore } from '../store';
import { AVATAR_OPTIONS, COLOR_OPTIONS } from '../utils';

export const LoginScreen: React.FC = () => {
  const { login } = useStore();
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0]);
  const [color, setColor] = useState(COLOR_OPTIONS[0]);

  const handleLogin = () => {
    if (name.trim().length < 2) return;
    login(name.trim(), avatar, color);
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0f0f13 0%, #1a1a2e 50%, #16213e 100%)' }}>
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #6366f1, transparent)', filter: 'blur(60px)', animation: 'pulse 4s infinite' }} />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #a855f7, transparent)', filter: 'blur(60px)', animation: 'pulse 4s infinite 2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #ec4899, transparent)', filter: 'blur(40px)', animation: 'pulse 4s infinite 1s' }} />
      </div>

      <div className="relative z-10 w-full max-w-md mx-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 drop-shadow-2xl">💬</div>
          <h1 className="text-4xl font-bold gradient-text mb-2">ChatWave</h1>
          <p className="text-white/40 text-sm">Мессенджер нового поколения</p>
        </div>

        {/* Card */}
        <div className="rounded-3xl p-8 border border-white/10" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)' }}>
          <h2 className="text-white text-xl font-semibold mb-6 text-center">Войти в аккаунт</h2>

          {/* Name */}
          <div className="mb-6">
            <label className="text-white/60 text-sm font-medium mb-2 block">Ваше имя</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              placeholder="Введите имя..."
              maxLength={20}
              className="w-full px-4 py-3 rounded-2xl border border-white/10 text-white placeholder-white/30 outline-none focus:border-indigo-500/60 transition-all"
              style={{ background: 'rgba(255,255,255,0.06)' }}
            />
          </div>

          {/* Avatar */}
          <div className="mb-6">
            <label className="text-white/60 text-sm font-medium mb-3 block">Аватар</label>
            <div className="grid grid-cols-10 gap-2">
              {AVATAR_OPTIONS.map(a => (
                <button
                  key={a}
                  onClick={() => setAvatar(a)}
                  className="text-2xl p-1.5 rounded-xl transition-all hover:scale-110"
                  style={{
                    background: avatar === a ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.05)',
                    border: avatar === a ? '1.5px solid #6366f1' : '1.5px solid transparent',
                  }}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="mb-8">
            <label className="text-white/60 text-sm font-medium mb-3 block">Цвет профиля</label>
            <div className="flex gap-2 flex-wrap">
              {COLOR_OPTIONS.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className="w-8 h-8 rounded-full transition-all hover:scale-110"
                  style={{
                    background: c,
                    border: color === c ? '2.5px solid white' : '2.5px solid transparent',
                    boxShadow: color === c ? `0 0 12px ${c}80` : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="mb-6 flex items-center gap-3 p-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: color + '30', border: `2px solid ${color}60` }}>
              {avatar}
            </div>
            <div>
              <div className="text-white font-semibold text-sm" style={{ color }}>
                {name || 'Ваше имя'}
              </div>
              <div className="text-white/40 text-xs">Онлайн</div>
            </div>
            <div className="ml-auto w-2 h-2 rounded-full bg-green-400 pulse-online" />
          </div>

          {/* Button */}
          <button
            onClick={handleLogin}
            disabled={name.trim().length < 2}
            className="w-full py-3.5 rounded-2xl font-semibold text-white transition-all text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:scale-98"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            Войти в ChatWave 🚀
          </button>
        </div>

        <p className="text-center text-white/20 text-xs mt-4">
          Никаких данных не сохраняется • Всё в памяти браузера
        </p>
      </div>
    </div>
  );
};
