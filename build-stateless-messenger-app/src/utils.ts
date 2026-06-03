export const generateId = (): string =>
  Math.random().toString(36).slice(2) + Date.now().toString(36);

export const formatTime = (date: Date): string => {
  const d = new Date(date);
  return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
};

export const formatDate = (date: Date): string => {
  const d = new Date(date);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 86400000);
  if (diff === 0) return 'Сегодня';
  if (diff === 1) return 'Вчера';
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
};

export const isSameDay = (a: Date, b: Date): boolean => {
  const da = new Date(a), db = new Date(b);
  return da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate();
};

const BOT_RESPONSES: string[] = [
  'Полностью согласен! 👍',
  'Интересная мысль...',
  'Хм, надо подумать 🤔',
  'Да, именно так!',
  'Отличная идея! 🚀',
  'Не уверен в этом 😅',
  'Расскажи подробнее!',
  'Понял, спасибо!',
  'Это меняет всё 😮',
  'Лол, точно! 😄',
  'Кстати, а ты знал что...? 🤓',
  'Ооо, это круто!',
  'Согласен на 100% ✅',
  'Надо попробовать!',
  'Вы всё правы, друзья 😁',
  'Хорошо сказано! 👏',
  'Это было неожиданно 😲',
  'Я как раз думал об этом!',
  'Супер! 🎉',
  'Вот это поворот!',
];

export const generateBotMessage = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes('привет') || lower.includes('hello') || lower.includes('хай')) {
    const greets = ['Привет! 👋', 'Хей! 😊', 'О, привет!', 'Здарова! ✌️', 'Приветствую! 🙌'];
    return greets[Math.floor(Math.random() * greets.length)];
  }
  if (lower.includes('как дела') || lower.includes('как ты')) {
    const answers = ['Отлично, спасибо! А у тебя?', 'Всё хорошо! 😄', 'Супер! Работаю вовсю 💪', 'Отлично! Чем занимаешься?'];
    return answers[Math.floor(Math.random() * answers.length)];
  }
  if (lower.includes('?')) {
    const qAnswers = ['Хороший вопрос!', 'Честно, не знаю 😅', 'Думаю, да!', 'Возможно...', 'Смотри по ситуации!'];
    return qAnswers[Math.floor(Math.random() * qAnswers.length)];
  }
  if (lower.includes('спасибо') || lower.includes('благодарю')) {
    return ['Пожалуйста! 😊', 'Не за что!', 'Всегда рад помочь!'][Math.floor(Math.random() * 3)];
  }
  return BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];
};

export const AVATAR_OPTIONS = ['😀','😎','🤩','🥳','😇','🧑‍💻','👩‍💻','🧑‍🎨','👩‍🎨','🧑‍🚀','👨‍🎤','👩‍🎤','🦊','🐼','🐸','🦁','🐺','🦄','🐉','🤖'];

export const COLOR_OPTIONS = [
  '#6366f1','#8b5cf6','#a855f7','#ec4899','#ef4444',
  '#f97316','#eab308','#22c55e','#14b8a6','#0ea5e9',
  '#3b82f6','#6366f1',
];

export const EMOJI_LIST = [
  '😀','😃','😄','😁','😆','😅','😂','🤣','😊','😇',
  '🥰','😍','🤩','😘','😗','😚','😙','🥲','😋','😛',
  '😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨',
  '😐','😑','😶','😏','😒','🙄','😬','🤥','😌','😔',
  '😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🥵','🥶',
  '👋','🤚','🖐','✋','🤙','👊','✊','🤛','🤜','👏',
  '🙌','👐','🤲','🤝','🙏','✍️','💅','🤳','💪','🦾',
  '❤️','🧡','💛','💚','💙','💜','🖤','🤍','💔','❣️',
  '🔥','⭐','🌟','✨','💥','🎉','🎊','🎈','🎁','🏆',
  '👍','👎','👌','🤌','🤏','✌️','🤞','🤟','🤘','☝️',
];

export const ROOM_EMOJIS = ['🌍','💻','🎨','🎮','🎵','📚','🚀','🍕','⚽','🏋️','🎬','💡','🌿','🔬','🎯'];
