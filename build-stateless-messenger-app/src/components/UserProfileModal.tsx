import React from 'react';
import { useStore } from '../store';

interface Props {
  userId: string;
}

export const UserProfileModal: React.FC<Props> = ({ userId }) => {
  const { users, setShowUserProfile, messages, currentUser, setActiveChat } = useStore();
  const user = users.find(u => u.id === userId);

  if (!user) return null;

  const isMe = userId === 'me' || userId === currentUser?.id;
  const msgCount = messages.filter(m => m.userId === userId).length;

  const statusLabel = user.status === 'online' ? 'Онлайн' : user.status === 'away' ? 'Отошёл' : 'Не в сети';
  const statusColor = user.status === 'online' ? '#22c55e' : user.status === 'away' ? '#f59e0b' : '#6b7280';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      onClick={() => setShowUserProfile(null)}
    >
      <div
        className="w-full max-w-xs rounded-3xl overflow-hidden border border-white/10"
        style={{ background: '#1a1a2e' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Banner */}
        <div className="h-24 relative" style={{ background: `linear-gradient(135deg, ${user.color}40, ${user.color}10)` }}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        </div>

        {/* Avatar */}
        <div className="px-6 pb-6">
          <div className="relative -mt-8 mb-4 w-fit">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl border-4"
              style={{ background: user.color + '20', borderColor: '#1a1a2e' }}
            >
              {user.avatar}
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-[#1a1a2e]" style={{ background: statusColor }} />
          </div>

          <h3 className="text-white font-bold text-xl mb-1" style={{ color: user.color }}>{user.name}</h3>
          <p className="text-sm mb-4" style={{ color: statusColor }}>● {statusLabel}</p>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="rounded-xl p-3 text-center" style={{ background: 'rgba(255,255,255,0.04)' }}>
              <div className="text-white font-bold text-xl">{msgCount}</div>
              <div className="text-white/40 text-xs">Сообщений</div>
            </div>
            <div className="rounded-xl p-3 text-center" style={{ background: 'rgba(255,255,255,0.04)' }}>
              <div className="text-white font-bold text-xl">{isMe ? '🏠' : '💬'}</div>
              <div className="text-white/40 text-xs">{isMe ? 'Это вы' : 'Собеседник'}</div>
            </div>
          </div>

          {!isMe && (
            <button
              onClick={() => { setShowUserProfile(null); setActiveChat({ type: 'dm', id: user.id }); }}
              className="w-full py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}
            >
              Написать сообщение 💌
            </button>
          )}

          <button
            onClick={() => setShowUserProfile(null)}
            className="w-full mt-2 py-2 rounded-xl text-white/40 text-sm hover:text-white/70 hover:bg-white/5 transition-all"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
};
