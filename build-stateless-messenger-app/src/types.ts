export interface User {
  id: string;
  name: string;
  avatar: string;
  color: string;
  status: 'online' | 'away' | 'offline';
  createdAt: Date;
}

export interface Message {
  id: string;
  text: string;
  userId: string;
  roomId: string;
  timestamp: Date;
  edited?: boolean;
  reactions: Record<string, string[]>; // emoji -> userIds
  replyTo?: string; // messageId
}

export interface Room {
  id: string;
  name: string;
  emoji: string;
  description: string;
  createdBy: string;
  createdAt: Date;
  isPrivate: boolean;
  members: string[];
  unread: number;
}

export interface DirectMessage {
  id: string;
  participants: [string, string];
  messages: Message[];
  unread: number;
}

export type ActiveChat =
  | { type: 'room'; id: string }
  | { type: 'dm'; id: string };
