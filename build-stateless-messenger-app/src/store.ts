import { create } from 'zustand';
import { User, Message, Room, ActiveChat } from './types';
import { generateId, generateBotMessage } from './utils';

// Bot users
export const BOT_USERS: User[] = [
  { id: 'bot1', name: 'Алиса', avatar: '👩‍💻', color: '#a855f7', status: 'online', createdAt: new Date() },
  { id: 'bot2', name: 'Максим', avatar: '👨‍🎤', color: '#ec4899', status: 'online', createdAt: new Date() },
  { id: 'bot3', name: 'Катя', avatar: '👩‍🎨', color: '#10b981', status: 'away', createdAt: new Date() },
  { id: 'bot4', name: 'Дима', avatar: '🧑‍🚀', color: '#f59e0b', status: 'offline', createdAt: new Date() },
];

const INITIAL_ROOMS: Room[] = [
  { id: 'room1', name: 'Общий', emoji: '🌍', description: 'Главный чат для всех', createdBy: 'bot1', createdAt: new Date(), isPrivate: false, members: ['bot1','bot2','bot3','bot4'], unread: 0 },
  { id: 'room2', name: 'Разработка', emoji: '💻', description: 'Обсуждение кода и технологий', createdBy: 'bot2', createdAt: new Date(), isPrivate: false, members: ['bot1','bot2','bot4'], unread: 0 },
  { id: 'room3', name: 'Дизайн', emoji: '🎨', description: 'UI/UX и всё прекрасное', createdBy: 'bot3', createdAt: new Date(), isPrivate: false, members: ['bot1','bot3'], unread: 0 },
  { id: 'room4', name: 'Игры', emoji: '🎮', description: 'Геймеры собирайтесь!', createdBy: 'bot4', createdAt: new Date(), isPrivate: false, members: ['bot2','bot4'], unread: 0 },
];

const makeMsg = (text: string, userId: string, roomId: string, daysAgo = 0, hoursAgo = 0): Message => ({
  id: generateId(),
  text,
  userId,
  roomId,
  timestamp: new Date(Date.now() - daysAgo * 86400000 - hoursAgo * 3600000 - Math.random() * 600000),
  reactions: {},
});

const INITIAL_MESSAGES: Message[] = [
  makeMsg('Всем привет! 👋 Добро пожаловать в ChatWave!', 'bot1', 'room1', 0, 3),
  makeMsg('Привет! Рад быть здесь 😄', 'bot2', 'room1', 0, 3),
  makeMsg('Это наш новый мессенджер, очень удобно!', 'bot3', 'room1', 0, 2),
  makeMsg('Согласен, интерфейс 🔥', 'bot4', 'room1', 0, 2),
  makeMsg('Кто-нибудь смотрел новый сезон Одни из нас?', 'bot2', 'room1', 0, 1),
  makeMsg('Да, просто бомба! 😍', 'bot3', 'room1', 0, 1),

  makeMsg('Ребята, кто знает React 19?', 'bot2', 'room2', 0, 5),
  makeMsg('Да, уже попробовал — Server Components это что-то!', 'bot1', 'room2', 0, 4),
  makeMsg('Rust всё ещё лучший язык 😏', 'bot4', 'room2', 0, 3),
  makeMsg('TypeScript forever ❤️', 'bot2', 'room2', 0, 2),

  makeMsg('Посмотрите какую UI сделала 😍', 'bot3', 'room3', 0, 4),
  makeMsg('Невероятно! Какой инструмент?', 'bot1', 'room3', 0, 3),
  makeMsg('Figma + немного магии ✨', 'bot3', 'room3', 0, 2),

  makeMsg('Кто играет в CS2?', 'bot4', 'room4', 0, 6),
  makeMsg('Я! Давай сыграем вечером', 'bot2', 'room4', 0, 5),
  makeMsg('Я за, во сколько?', 'bot4', 'room4', 0, 4),
];

interface Store {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;

  // Data
  users: User[];
  rooms: Room[];
  messages: Message[];
  activeChat: ActiveChat | null;

  // UI State
  showEmojiPicker: boolean;
  emojiPickerTarget: string | null;
  editingMessageId: string | null;
  replyingTo: string | null;
  sidebarOpen: boolean;
  showCreateRoom: boolean;
  showUserProfile: string | null;

  // Actions
  login: (name: string, avatar: string, color: string) => void;
  logout: () => void;
  setActiveChat: (chat: ActiveChat | null) => void;
  sendMessage: (text: string, roomId: string, replyTo?: string) => void;
  editMessage: (id: string, text: string) => void;
  deleteMessage: (id: string) => void;
  toggleReaction: (messageId: string, emoji: string) => void;
  createRoom: (name: string, emoji: string, description: string) => void;
  setEditingMessage: (id: string | null) => void;
  setReplyingTo: (id: string | null) => void;
  toggleSidebar: () => void;
  setShowCreateRoom: (v: boolean) => void;
  setShowUserProfile: (id: string | null) => void;
  markAsRead: (chatId: string) => void;
}

export const useStore = create<Store>((set, get) => ({
  currentUser: null,
  isAuthenticated: false,
  users: BOT_USERS,
  rooms: INITIAL_ROOMS,
  messages: INITIAL_MESSAGES,
  activeChat: null,
  showEmojiPicker: false,
  emojiPickerTarget: null,
  editingMessageId: null,
  replyingTo: null,
  sidebarOpen: true,
  showCreateRoom: false,
  showUserProfile: null,

  login: (name, avatar, color) => {
    const user: User = {
      id: 'me',
      name,
      avatar,
      color,
      status: 'online',
      createdAt: new Date(),
    };
    set({ currentUser: user, isAuthenticated: true, users: [...BOT_USERS, user] });
  },

  logout: () => {
    set({ currentUser: null, isAuthenticated: false, activeChat: null });
  },

  setActiveChat: (chat) => {
    set({ activeChat: chat, editingMessageId: null, replyingTo: null });
    if (chat) get().markAsRead(chat.id);
  },

  markAsRead: (chatId) => {
    set(state => ({
      rooms: state.rooms.map(r => r.id === chatId ? { ...r, unread: 0 } : r),
    }));
  },

  sendMessage: (text, roomId, replyTo) => {
    const { currentUser } = get();
    if (!currentUser || !text.trim()) return;

    const msg: Message = {
      id: generateId(),
      text: text.trim(),
      userId: currentUser.id,
      roomId,
      timestamp: new Date(),
      reactions: {},
      replyTo,
    };

    set(state => ({ messages: [...state.messages, msg], replyingTo: null }));

    // Bot reply
    const room = get().rooms.find(r => r.id === roomId);
    const botMembers = room?.members.filter(id => id !== 'me') ?? [];
    if (botMembers.length > 0) {
      const botId = botMembers[Math.floor(Math.random() * botMembers.length)];
      const delay = 1200 + Math.random() * 2000;
      setTimeout(() => {
        const botMsg: Message = {
          id: generateId(),
          text: generateBotMessage(text),
          userId: botId,
          roomId,
          timestamp: new Date(),
          reactions: {},
        };
        set(state => ({
          messages: [...state.messages, botMsg],
          rooms: state.rooms.map(r =>
            r.id === roomId && state.activeChat?.id !== roomId
              ? { ...r, unread: r.unread + 1 }
              : r
          ),
        }));
      }, delay);
    }
  },

  editMessage: (id, text) => {
    set(state => ({
      messages: state.messages.map(m => m.id === id ? { ...m, text, edited: true } : m),
      editingMessageId: null,
    }));
  },

  deleteMessage: (id) => {
    set(state => ({ messages: state.messages.filter(m => m.id !== id) }));
  },

  toggleReaction: (messageId, emoji) => {
    const { currentUser } = get();
    if (!currentUser) return;
    set(state => ({
      messages: state.messages.map(m => {
        if (m.id !== messageId) return m;
        const reactions = { ...m.reactions };
        const users = reactions[emoji] ?? [];
        if (users.includes(currentUser.id)) {
          const next = users.filter(u => u !== currentUser.id);
          if (next.length === 0) delete reactions[emoji];
          else reactions[emoji] = next;
        } else {
          reactions[emoji] = [...users, currentUser.id];
        }
        return { ...m, reactions };
      }),
    }));
  },

  createRoom: (name, emoji, description) => {
    const { currentUser, rooms } = get();
    if (!currentUser) return;
    const room: Room = {
      id: generateId(),
      name,
      emoji,
      description,
      createdBy: currentUser.id,
      createdAt: new Date(),
      isPrivate: false,
      members: BOT_USERS.map(b => b.id).concat('me'),
      unread: 0,
    };
    set({ rooms: [...rooms, room], showCreateRoom: false });
    get().setActiveChat({ type: 'room', id: room.id });
  },

  setEditingMessage: (id) => set({ editingMessageId: id }),
  setReplyingTo: (id) => set({ replyingTo: id }),
  toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),
  setShowCreateRoom: (v) => set({ showCreateRoom: v }),
  setShowUserProfile: (id) => set({ showUserProfile: id }),
}));
