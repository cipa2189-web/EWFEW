import React from 'react';
import { EMOJI_LIST } from '../utils';

interface Props {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

export const EmojiPicker: React.FC<Props> = ({ onSelect, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50"
      onClick={onClose}
    >
      <div
        className="absolute bottom-20 left-4 right-4 sm:left-auto sm:right-4 sm:w-72 rounded-2xl p-3 border border-white/10 emoji-picker-enter"
        style={{ background: '#1a1a2e', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="text-white/50 text-xs font-semibold mb-2 px-1">Выбери эмодзи</div>
        <div className="grid grid-cols-10 gap-1 max-h-48 overflow-y-auto">
          {EMOJI_LIST.map((e, i) => (
            <button
              key={i}
              onClick={() => { onSelect(e); onClose(); }}
              className="text-xl p-1.5 rounded-lg hover:bg-white/10 transition-all hover:scale-110"
            >
              {e}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
