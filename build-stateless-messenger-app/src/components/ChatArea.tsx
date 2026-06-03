import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useStore } from '../store';
import { MessageItem } from './MessageItem';
import { EmojiPicker } from './EmojiPicker';
import { formatDate, isSameDay } from '../utils';

export const ChatArea: React.FC = () => {
  const {
    activeChat, rooms, messages, users, currentUser,
    sendMessage, replyingTo, setReplyingTo,
  } = useStore();

  const [text, setText] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [typingBot, setTypingBot] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const room = activeChat?.type === 'room' ? rooms.find(r => r.id === activeChat.id) : null;
  const dmUser = activeChat?.type === 'dm' ? users.find(u => u.id === activeChat.id) : null;

  const chatMessages = activeChat?.type === 'room'
    ? messages.filter(m => m.roomId === activeChat.id)
    : messages.filter(m =>
        m.roomId === `dm_${activeChat?.id}` ||
        m.roomId === `dm_me_${activeChat?.id}` ||
        m.roomId === `dm_${activeChat?.id}_me`
      );

  const replyMsg = replyingTo ? messages.find(m => m.id === replyingTo) : null;
  const replyAuthor = replyMsg ? users.find(u => u.id === replyMsg.userId) : null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages.length]);

  // Simulate typing indicator when user sends a message
  useEffect(() => {
    if (chatMessages.length === 0) return;
    const last = chatMessages[chatMessages.length - 1];
    if (last.userId === currentUser?.id) {
      const botUsers = room?.members.filter(id => id !== 'me') ?? (dmUser ? [dmUser.id] : []);
      if (botUsers.length > 0) {
        const bot = botUsers[Math.floor(Math.random() * botUsers.length)];
        setTypingBot(bot);
        const timer = setTimeout(() => setTypingBot(null), 3500);
        return () => clearTimeout(timer);
      }
    }
  }, [chatMessages.length]);

  const handleSend = useCallback(() => {
    if (!text.trim() || !activeChat) return;
    const roomId = activeChat.type === 'room' ? activeChat.id : `dm_${activeChat.id}`;
    sendMessage(text.trim(), roomId, replyingTo ?? undefined);
    setText('');
    setShowEmoji(false);
    inputRef.current?.focus();
  }, [text, activeChat, replyingTo, sendMessage]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === 'Escape' && replyingTo) setReplyingTo(null);
  };

  const handleEmojiSelect = (emoji: string) => {
    setText(prev => prev + emoji);
    inputRef.current?.focus();
  };

  if (!activeChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center" style={{ background: '#0f0f13' }}>
        <div className="text-6xl mb-4">💬</div>
        <h2 className="text-white/50 text-xl font-semibold mb-2">Выберите чат</h2>
        <p className="text-white/25 text-sm text-center max-w-xs">
          Выберите канал слева или начните личный диалог с кем-нибудь
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 text-center">
          {[['💬','Общайтесь'],['🔥','Реагируйте'],['↩','Отвечайте'],['✏️','Редактируйте']].map(([icon, label]) => (
            <div key={label} className="px-4 py-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-2xl mb-1">{icon}</div>
              <div className="text-white/40 text-xs">{label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const typingBotUser = typingBot ? users.find(u => u.id === typingBot) : null;

  // Group messages for display
  const grouped: Array<{ msg: typeof chatMessages[0]; showAvatar: boolean; isFirst: boolean }> = [];
  chatMessages.forEach((msg, i) => {
    const prev = chatMessages[i - 1];
    const showAvatar = !prev || prev.userId !== msg.userId;
    const isFirst = showAvatar;
    grouped.push({ msg, showAvatar, isFirst });
  });

  return (
    <div className="flex-1 flex flex-col h-full min-w-0" style={{ background: '#0f0f13' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
        {room && (
          <>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(99,102,241,0.15)' }}>
              {room.emoji}
            </div>
            <div>
              <h2 className="text-white font-semibold text-sm">{room.name}</h2>
              {room.description && <p className="text-white/35 text-xs">{room.description}</p>}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="text-white/25 text-xs">{room.members.length} участников</div>
              <div className="flex -space-x-2">
                {room.members.slice(0, 4).map(id => {
                  const u = users.find(u => u.id === id);
                  return u ? (
                    <div key={id} className="w-6 h-6 rounded-full flex items-center justify-center text-sm border-2 border-[#0f0f13]" style={{ background: u.color + '30' }} title={u.name}>
                      {u.avatar}
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          </>
        )}
        {dmUser && (
          <>
            <div className="relative">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: dmUser.color + '25', border: `2px solid ${dmUser.color}50` }}>
                {dmUser.avatar}
              </div>
              <div
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#0f0f13]"
                style={{ background: dmUser.status === 'online' ? '#22c55e' : dmUser.status === 'away' ? '#f59e0b' : '#6b7280' }}
              />
            </div>
            <div>
              <h2 className="text-white font-semibold text-sm" style={{ color: dmUser.color }}>{dmUser.name}</h2>
              <p className="text-xs" style={{ color: dmUser.status === 'online' ? '#22c55e' : '#6b7280' }}>
                {dmUser.status === 'online' ? '● Онлайн' : '● Не в сети'}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4">
        {chatMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="text-5xl mb-4">{room?.emoji ?? dmUser?.avatar ?? '💬'}</div>
            <h3 className="text-white font-semibold mb-2">
              {room ? `Начало канала #${room.name}` : `Начало диалога с ${dmUser?.name}`}
            </h3>
            <p className="text-white/30 text-sm">
              {room ? room.description || 'Будьте первым, кто напишет!' : 'Напишите первое сообщение!'}
            </p>
          </div>
        ) : (
          <>
            {grouped.map(({ msg, showAvatar, isFirst }, i) => {
              const prevMsg = i > 0 ? grouped[i - 1].msg : null;
              const showDate = !prevMsg || !isSameDay(new Date(prevMsg.timestamp), new Date(msg.timestamp));
              return (
                <React.Fragment key={msg.id}>
                  {showDate && (
                    <div className="flex items-center gap-3 px-6 my-4">
                      <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
                      <span className="text-white/30 text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        {formatDate(new Date(msg.timestamp))}
                      </span>
                      <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
                    </div>
                  )}
                  <MessageItem message={msg} showAvatar={showAvatar} isFirst={isFirst} />
                </React.Fragment>
              );
            })}

            {/* Typing indicator */}
            {typingBotUser && (
              <div className="flex items-center gap-3 px-4 py-2 mx-2">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg" style={{ background: typingBotUser.color + '25' }}>
                  {typingBotUser.avatar}
                </div>
                <div className="flex items-center gap-1 px-4 py-2.5 rounded-2xl rounded-tl-md" style={{ background: 'rgba(255,255,255,0.07)' }}>
                  <div className="typing-dot w-2 h-2 rounded-full bg-white/50" />
                  <div className="typing-dot w-2 h-2 rounded-full bg-white/50" />
                  <div className="typing-dot w-2 h-2 rounded-full bg-white/50" />
                </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-4 border-t border-white/5">
        {/* Reply preview */}
        {replyMsg && (
          <div className="flex items-center gap-2 mb-2 px-3 py-2 rounded-xl border-l-2 border-indigo-500" style={{ background: 'rgba(99,102,241,0.08)' }}>
            <div className="flex-1 min-w-0">
              <div className="text-indigo-400 text-xs font-semibold mb-0.5">{replyAuthor?.name}</div>
              <div className="text-white/50 text-xs truncate">{replyMsg.text}</div>
            </div>
            <button onClick={() => setReplyingTo(null)} className="text-white/30 hover:text-white/60 text-lg leading-none">×</button>
          </div>
        )}

        {/* Input */}
        <div
          className="flex items-end gap-2 p-3 rounded-2xl border border-white/8 focus-within:border-indigo-500/40 transition-all"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          <button
            onClick={() => setShowEmoji(!showEmoji)}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-xl hover:bg-white/10 transition-all flex-shrink-0 mb-0.5"
          >
            😊
          </button>
          <textarea
            ref={inputRef}
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={room ? `Написать в #${room.name}...` : `Написать ${dmUser?.name}...`}
            rows={1}
            className="flex-1 bg-transparent text-white placeholder-white/30 outline-none text-sm leading-relaxed"
            style={{ maxHeight: '120px', overflowY: 'auto' }}
            onInput={e => {
              const el = e.currentTarget;
              el.style.height = 'auto';
              el.style.height = Math.min(el.scrollHeight, 120) + 'px';
            }}
          />
          <button
            onClick={handleSend}
            disabled={!text.trim()}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-lg transition-all flex-shrink-0 mb-0.5 disabled:opacity-30 hover:scale-110 active:scale-95"
            style={{ background: text.trim() ? 'linear-gradient(135deg,#6366f1,#a855f7)' : 'rgba(255,255,255,0.05)' }}
          >
            ➤
          </button>
        </div>

        <div className="flex items-center justify-between mt-1.5 px-1">
          <span className="text-white/15 text-xs">Enter — отправить, Shift+Enter — новая строка</span>
          <span className="text-white/15 text-xs">{text.length}/2000</span>
        </div>
      </div>

      {showEmoji && <EmojiPicker onSelect={handleEmojiSelect} onClose={() => setShowEmoji(false)} />}
    </div>
  );
};
