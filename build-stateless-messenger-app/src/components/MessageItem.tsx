import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { useStore } from '../store';
import { formatTime } from '../utils';

interface Props {
  message: Message;
  showAvatar: boolean;
  isFirst: boolean;
}

const QUICK_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🔥'];

export const MessageItem: React.FC<Props> = ({ message, showAvatar, isFirst }) => {
  const { currentUser, users, editMessage, deleteMessage, toggleReaction, setEditingMessage, setReplyingTo, editingMessageId, messages } = useStore();
  const [editText, setEditText] = useState(message.text);
  const [showReactions, setShowReactions] = useState(false);
  const editRef = useRef<HTMLTextAreaElement>(null);

  const isMe = message.userId === currentUser?.id;
  const author = users.find(u => u.id === message.userId);
  const isEditing = editingMessageId === message.id;
  const replyMsg = message.replyTo ? messages.find(m => m.id === message.replyTo) : null;
  const replyAuthor = replyMsg ? users.find(u => u.id === replyMsg.userId) : null;

  useEffect(() => {
    if (isEditing && editRef.current) {
      editRef.current.focus();
      editRef.current.setSelectionRange(editText.length, editText.length);
    }
  }, [isEditing]);

  const handleEditSave = () => {
    if (editText.trim()) editMessage(message.id, editText.trim());
    else setEditingMessage(null);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleEditSave(); }
    if (e.key === 'Escape') { setEditingMessage(null); setEditText(message.text); }
  };

  const reactionEntries = Object.entries(message.reactions);

  return (
    <div
      className={`flex gap-3 px-4 py-0.5 group hover:bg-white/2 transition-all rounded-xl mx-2 relative ${isMe ? 'flex-row-reverse' : ''}`}
      onMouseLeave={() => { setShowReactions(false); }}
    >
      {/* Avatar */}
      <div className="flex-shrink-0 w-9">
        {showAvatar ? (
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg cursor-pointer mt-1"
            style={{ background: author?.color + '25', border: `2px solid ${author?.color}50` }}
            title={author?.name}
          >
            {author?.avatar}
          </div>
        ) : null}
      </div>

      {/* Content */}
      <div className={`flex-1 min-w-0 ${isMe ? 'flex flex-col items-end' : ''}`}>
        {/* Author & time */}
        {isFirst && showAvatar && (
          <div className={`flex items-center gap-2 mb-1 ${isMe ? 'flex-row-reverse' : ''}`}>
            <span className="font-semibold text-sm" style={{ color: author?.color }}>{author?.name}</span>
            <span className="text-white/25 text-xs">{formatTime(message.timestamp)}</span>
          </div>
        )}

        {/* Reply preview */}
        {replyMsg && (
          <div className={`flex items-center gap-2 mb-1 max-w-xs ${isMe ? 'flex-row-reverse' : ''}`}>
            <div
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg border-l-2 text-xs"
              style={{ background: 'rgba(255,255,255,0.04)', borderColor: replyAuthor?.color || '#6366f1' }}
            >
              <span style={{ color: replyAuthor?.color }}>{replyAuthor?.name}:</span>
              <span className="text-white/50 truncate max-w-[150px]">{replyMsg.text}</span>
            </div>
          </div>
        )}

        {/* Bubble */}
        <div className="relative">
          {isEditing ? (
            <div className="max-w-xs sm:max-w-md">
              <textarea
                ref={editRef}
                value={editText}
                onChange={e => setEditText(e.target.value)}
                onKeyDown={handleEditKeyDown}
                rows={2}
                className="w-full px-4 py-2.5 rounded-2xl text-white text-sm outline-none border"
                style={{ background: 'rgba(99,102,241,0.15)', borderColor: '#6366f1' }}
              />
              <div className="flex gap-2 mt-1">
                <button onClick={handleEditSave} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Сохранить</button>
                <button onClick={() => { setEditingMessage(null); setEditText(message.text); }} className="text-xs text-white/40 hover:text-white/60 transition-colors">Отмена</button>
              </div>
            </div>
          ) : (
            <div
              className={`message-bubble relative inline-block px-4 py-2.5 rounded-2xl max-w-xs sm:max-w-md text-sm leading-relaxed ${
                isMe ? 'rounded-tr-md' : 'rounded-tl-md'
              }`}
              style={{
                background: isMe
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                  : 'rgba(255,255,255,0.07)',
                color: 'white',
                wordBreak: 'break-word',
              }}
            >
              {message.text}
              <span className="inline-block ml-2 text-xs opacity-50 align-bottom">
                {formatTime(message.timestamp)}
                {!showAvatar && !isFirst && ''}
                {message.edited && ' ✎'}
              </span>
            </div>
          )}

          {/* Hover actions */}
          {!isEditing && (
            <div
              className={`absolute top-0 ${isMe ? 'right-full mr-2' : 'left-full ml-2'} flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all`}
              style={{ top: '-4px' }}
            >
              <button
                onClick={() => setShowReactions(!showReactions)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-sm hover:scale-110 transition-all"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                😊
              </button>
              <button
                onClick={() => setReplyingTo(message.id)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-sm hover:scale-110 transition-all"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                ↩
              </button>
              {isMe && (
                <>
                  <button
                    onClick={() => { setEditingMessage(message.id); setEditText(message.text); }}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-sm hover:scale-110 transition-all"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteMessage(message.id)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-sm hover:scale-110 transition-all"
                    style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.2)' }}
                  >
                    🗑
                  </button>
                </>
              )}
            </div>
          )}

          {/* Quick reactions picker */}
          {showReactions && (
            <div
              className={`absolute z-20 flex gap-1 p-2 rounded-xl border border-white/10 emoji-picker-enter ${isMe ? 'right-0' : 'left-0'}`}
              style={{ background: '#1a1a2e', top: '-48px', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
            >
              {QUICK_REACTIONS.map(e => (
                <button
                  key={e}
                  onClick={() => { toggleReaction(message.id, e); setShowReactions(false); }}
                  className="text-xl hover:scale-125 transition-all"
                >
                  {e}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Reactions */}
        {reactionEntries.length > 0 && (
          <div className={`flex flex-wrap gap-1 mt-1 ${isMe ? 'justify-end' : ''}`}>
            {reactionEntries.map(([emoji, userIds]) => {
              const iMine = currentUser && userIds.includes(currentUser.id);
              return (
                <button
                  key={emoji}
                  onClick={() => toggleReaction(message.id, emoji)}
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs transition-all hover:scale-105"
                  style={{
                    background: iMine ? 'rgba(99,102,241,0.25)' : 'rgba(255,255,255,0.07)',
                    border: `1px solid ${iMine ? 'rgba(99,102,241,0.5)' : 'rgba(255,255,255,0.1)'}`,
                  }}
                >
                  <span>{emoji}</span>
                  <span className="text-white/70">{userIds.length}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
