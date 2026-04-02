const TASKS_KEY = 'manus.tasks';
const CHATS_KEY = 'manus.chats';

const isBrowser = typeof window !== 'undefined';

const readJson = (key, fallback) => {
  if (!isBrowser) return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  if (!isBrowser) return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event('manus-chat-store-updated'));
  } catch {
    // Ignore storage failures and keep UI usable.
  }
};

export const getStoredTasks = () => readJson(TASKS_KEY, []);

export const getStoredChats = () => readJson(CHATS_KEY, {});

export const createChatSession = (initialMessage) => {
  const id = Date.now().toString();
  const title = initialMessage.length > 36 ? `${initialMessage.slice(0, 33)}...` : initialMessage;

  const tasks = getStoredTasks();
  const chats = getStoredChats();

  const newTask = {
    id,
    title,
    icon: 'sparkles',
    status: 'running'
  };

  const newMessage = {
    id: `${id}-user`,
    role: 'user',
    content: initialMessage,
    timestamp: new Date().toISOString()
  };

  writeJson(TASKS_KEY, [newTask, ...tasks]);
  writeJson(CHATS_KEY, {
    ...chats,
    [id]: [newMessage]
  });

  return id;
};

export const getChatMessages = (chatId, fallback = []) => {
  if (!chatId) return fallback;

  const chats = getStoredChats();
  const stored = chats[chatId];

  if (!stored?.length) return fallback;

  return stored.map((message) => ({
    ...message,
    timestamp: new Date(message.timestamp)
  }));
};

export const appendChatMessage = (chatId, message) => {
  if (!chatId) return;

  const chats = getStoredChats();
  const nextMessages = [...(chats[chatId] || []), {
    ...message,
    timestamp: message.timestamp instanceof Date ? message.timestamp.toISOString() : message.timestamp
  }];

  writeJson(CHATS_KEY, {
    ...chats,
    [chatId]: nextMessages
  });
};

export const markChatComplete = (chatId) => {
  if (!chatId) return;

  const tasks = getStoredTasks();
  const nextTasks = tasks.map((task) =>
    task.id === chatId ? { ...task, status: 'completed' } : task
  );

  writeJson(TASKS_KEY, nextTasks);
};

export const deleteChatSession = (chatId) => {
  if (!chatId) return;

  const tasks = getStoredTasks().filter((task) => task.id !== chatId);
  const chats = getStoredChats();
  const nextChats = { ...chats };
  delete nextChats[chatId];

  writeJson(TASKS_KEY, tasks);
  writeJson(CHATS_KEY, nextChats);
};
