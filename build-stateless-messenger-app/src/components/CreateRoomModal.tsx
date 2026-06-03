import React, { useState } from 'react';
import { useStore } from '../store';
import { ROOM_EMOJIS } from '../utils';

export const CreateRoomModal: React.FC = () => {
  const { setShowCreateRoom, createRoom } = useStore();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(ROOM_EMOJIS[0]);
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    if (name.trim().length < 2) return;
    createRoom(name.trim(), emoji, description.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      onClick={() => setShowCreateRoom(false)}
    >
      <div
        className="w-full max-w-sm rounded-3xl p-6 border border-white/10"
        style={{ background: '#1a1a2e' }}
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-white font-bold text-lg mb-5">✨ Создать канал</h2>

        <div className="mb-4">
          <label className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2 block">Название</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Мой крутой канал..."
            maxLength={30}
            autoFocus
            className="w-full px-4 py-2.5 rounded-xl border border-white/10 text-white placeholder-white/30 outline-none focus:border-indigo-500/50 transition-all text-sm"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          />
        </div>

        <div className="mb-4">
          <label className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2 block">Иконка</label>
          <div className="grid grid-cols-8 gap-2">
            {ROOM_EMOJIS.map(e => (
              <button
                key={e}
                onClick={() => setEmoji(e)}
                className="text-xl p-1.5 rounded-lg transition-all hover:scale-110"
                style={{
                  background: emoji === e ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.05)',
                  border: emoji === e ? '1.5px solid #6366f1' : '1.5px solid transparent',
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2 block">Описание (необязательно)</label>
          <input
            type="text"
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="О чём этот канал?"
            maxLength={60}
            className="w-full px-4 py-2.5 rounded-xl border border-white/10 text-white placeholder-white/30 outline-none focus:border-indigo-500/50 transition-all text-sm"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setShowCreateRoom(false)}
            className="flex-1 py-2.5 rounded-xl text-white/50 text-sm font-medium hover:bg-white/5 transition-all"
          >
            Отмена
          </button>
          <button
            onClick={handleCreate}
            disabled={name.trim().length < 2}
            className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold transition-all disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}
          >
            Создать {emoji}
          </button>
        </div>
      </div>
    </div>
  );
};
