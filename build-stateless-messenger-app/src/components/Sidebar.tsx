import React, { useState } from 'react';
import { useStore } from '../store';
import { CreateRoomModal } from './CreateRoomModal';
import { UserProfileModal } from './UserProfileModal';

export const Sidebar: React.FC = () => {
  const {
    currentUser, rooms, messages, users, activeChat,
    setActiveChat, logout, setShowCreateRoom, showCreateRoom,
    showUserProfile, setShowUserProfile,
  } = useStore();

  const [tab, setTab] = useState<'rooms' | 'dms'>('rooms');
  const [search, setSearch] = useState('');

  if (!currentUser) return null;

  const otherUsers = users.filter(u => u.id !== currentUser.id);

  const filteredRooms = rooms.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );
  const filteredUsers = otherUsers.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const getRoomLastMessage = (roomId: string) => {
    const msgs = messages.filter(m => m.roomId === roomId);
    return msgs[msgs.length - 1];
  };

  const getUser = (id: string) => users.find(u => u.id === id);

  const statusColor = (status: string) => {
    if (status === 'online') return '#22c55e';
    if (status === 'away') return '#f59e0b';
    return '#6b7280';
  };

  return (
    <>
      <div
        className="flex flex-col h-full border-r border-white/5"
        style={{ width: '280px', minWidth: '280px', background: 'rgba(255,255,255,0.02)' }}
      >
        {/* Header */}
        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="text-2xl">💬</div>
            <span className="text-white font-bold text-lg gradient-text">ChatWave</span>
            <button
              onClick={logout}
              className="ml-auto text-white/30 hover:text-white/70 text-xs px-2 py-1 rounded-lg hover:bg-white/5 transition-all"
              title="Выйти"
            >
              ↩
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">🔍</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Поиск..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-sm text-white placeholder-white/30 outline-none border border-white/5 focus:border-indigo-500/40 transition-all"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-3 border-b border-white/5">
          <button
            onClick={() => setTab('rooms')}
            className="flex-1 py-2 rounded-xl text-sm font-medium transition-all"
            style={{
              background: tab === 'rooms' ? 'linear-gradient(135deg,#6366f1,#a855f7)' : 'transparent',
              color: tab === 'rooms' ? 'white' : 'rgba(255,255,255,0.4)',
            }}
          >
            # Каналы
          </button>
          <button
            onClick={() => setTab('dms')}
            className="flex-1 py-2 rounded-xl text-sm font-medium transition-all"
            style={{
              background: tab === 'dms' ? 'linear-gradient(135deg,#6366f1,#a855f7)' : 'transparent',
              color: tab === 'dms' ? 'white' : 'rgba(255,255,255,0.4)',
            }}
          >
            💬 Личные
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto py-2 px-2">
          {tab === 'rooms' && (
            <>
              <div className="flex items-center justify-between px-2 mb-2">
                <span className="text-white/30 text-xs font-semibold uppercase tracking-wider">
                  Каналы — {filteredRooms.length}
                </span>
                <button
                  onClick={() => setShowCreateRoom(true)}
                  className="w-5 h-5 rounded-md flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all text-sm"
                  title="Создать канал"
                >
                  +
                </button>
              </div>
              {filteredRooms.map(room => {
                const lastMsg = getRoomLastMessage(room.id);
                const lastUser = lastMsg ? getUser(lastMsg.userId) : null;
                const isActive = activeChat?.type === 'room' && activeChat.id === room.id;
                return (
                  <button
                    key={room.id}
                    onClick={() => setActiveChat({ type: 'room', id: room.id })}
                    className="sidebar-item w-full flex items-center gap-3 p-2.5 rounded-xl mb-1 text-left transition-all group"
                    style={{
                      background: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
                      border: isActive ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: isActive ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.06)' }}
                    >
                      {room.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-white font-medium text-sm truncate">{room.name}</span>
                        {room.unread > 0 && (
                          <span className="text-xs font-bold text-white px-1.5 py-0.5 rounded-full ml-1 flex-shrink-0" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
                            {room.unread}
                          </span>
                        )}
                      </div>
                      {lastMsg && (
                        <div className="text-white/35 text-xs truncate">
                          <span style={{ color: lastUser?.color || 'rgba(255,255,255,0.4)' }}>{lastUser?.name}: </span>
                          {lastMsg.text}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </>
          )}

          {tab === 'dms' && (
            <>
              <div className="px-2 mb-2">
                <span className="text-white/30 text-xs font-semibold uppercase tracking-wider">
                  Пользователи — {filteredUsers.length}
                </span>
              </div>
              {filteredUsers.map(user => {
                const isActive = activeChat?.type === 'dm' && activeChat.id === user.id;
                return (
                  <button
                    key={user.id}
                    onClick={() => setActiveChat({ type: 'dm', id: user.id })}
                    className="sidebar-item w-full flex items-center gap-3 p-2.5 rounded-xl mb-1 text-left transition-all"
                    style={{
                      background: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
                      border: isActive ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
                    }}
                  >
                    <div className="relative flex-shrink-0">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: user.color + '25', border: `2px solid ${user.color}50` }}>
                        {user.avatar}
                      </div>
                      <div
                        className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-black"
                        style={{ background: statusColor(user.status) }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-medium text-sm truncate">{user.name}</div>
                      <div className="text-xs" style={{ color: statusColor(user.status) }}>
                        {user.status === 'online' ? '● Онлайн' : user.status === 'away' ? '● Отошёл' : '● Оффлайн'}
                      </div>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); setShowUserProfile(user.id); }}
                      className="opacity-0 group-hover:opacity-100 text-white/30 hover:text-white/70 text-sm p-1 rounded-lg hover:bg-white/10 transition-all"
                    >
                      ℹ
                    </button>
                  </button>
                );
              })}
            </>
          )}
        </div>

        {/* Current User */}
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all cursor-pointer" onClick={() => setShowUserProfile('me')}>
            <div className="relative">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: currentUser.color + '25', border: `2px solid ${currentUser.color}50` }}>
                {currentUser.avatar}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-black bg-green-400 pulse-online" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-semibold text-sm truncate" style={{ color: currentUser.color }}>{currentUser.name}</div>
              <div className="text-green-400 text-xs">● Онлайн</div>
            </div>
            <button onClick={e => { e.stopPropagation(); logout(); }} className="text-white/30 hover:text-red-400 text-lg transition-all" title="Выйти">⏻</button>
          </div>
        </div>
      </div>

      {showCreateRoom && <CreateRoomModal />}
      {showUserProfile && <UserProfileModal userId={showUserProfile} />}
    </>
  );
};
