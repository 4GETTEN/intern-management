import { useState, useEffect } from 'react';

/**
 * Custom hook for managing messages between admin and stagiaire.
 * Persists messages to localStorage.
 * @returns {Object} Hook state and functions for managing messages.
 */
export function useMessages() {
  const [messages, setMessages] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem('messages');
      return sauvegarde ? JSON.parse(sauvegarde) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(messages));
  }, [messages]);

  const sendMessage = (from, to, content) => {
    const newMessage = {
      id: Date.now(),
      from,
      to,
      content,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const getMessagesForUser = (user) => {
    return messages.filter(msg => msg.to === user.username || msg.from === user.username);
  };

  return {
    messages,
    sendMessage,
    getMessagesForUser,
  };
}
