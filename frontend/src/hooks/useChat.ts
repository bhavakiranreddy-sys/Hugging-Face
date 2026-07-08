import { useState, useEffect } from 'react';
import { Conversation, Message } from '@/types/chat';
import api from '@/services/api';

const STORAGE_KEY = 'echorag_conversations';
const ACTIVE_KEY = 'echorag_active_id';

export function useChat() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize and load from localstorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const savedActiveId = localStorage.getItem(ACTIVE_KEY);
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Conversation[];
        setConversations(parsed);
        if (savedActiveId && parsed.some(c => c.id === savedActiveId)) {
          setActiveId(savedActiveId);
        } else if (parsed.length > 0) {
          setActiveId(parsed[0].id);
        }
      } catch (e) {
        console.error('Failed to parse saved conversations', e);
      }
    }
    setIsInitialized(true);
  }, []);

  // Save to localstorage when state changes
  useEffect(() => {
    if (!isInitialized) return;
    if (conversations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [conversations, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    if (activeId) {
      localStorage.setItem(ACTIVE_KEY, activeId);
    } else {
      localStorage.removeItem(ACTIVE_KEY);
    }
  }, [activeId, isInitialized]);

  const activeConversation = conversations.find(c => c.id === activeId) || null;

  const createConversation = (title = 'New Chat') => {
    const newChat: Conversation = {
      id: Math.random().toString(36).substring(2, 15),
      title,
      messages: [],
      createdAt: Date.now(),
    };
    setConversations(prev => [newChat, ...prev]);
    setActiveId(newChat.id);
    return newChat.id;
  };

  const deleteConversation = (id: string) => {
    setConversations(prev => {
      const filtered = prev.filter(c => c.id !== id);
      if (activeId === id) {
        setActiveId(filtered.length > 0 ? filtered[0].id : null);
      }
      return filtered;
    });
  };

  const clearConversations = () => {
    setConversations([]);
    setActiveId(null);
  };

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    let currentActiveId = activeId;
    
    // Create new conversation if none is active
    if (!currentActiveId) {
      currentActiveId = createConversation(
        content.length > 20 ? content.substring(0, 20) + '...' : content
      );
    }

    const userMessage: Message = {
      id: Math.random().toString(36).substring(2, 15),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    // Update conversation with user message
    setConversations(prev =>
      prev.map(c => {
        if (c.id === currentActiveId) {
          // If first message, update the title based on the message
          const title = c.messages.length === 0 
            ? (content.length > 30 ? content.substring(0, 30) + '...' : content)
            : c.title;
          return {
            ...c,
            title,
            messages: [...c.messages, userMessage],
          };
        }
        return c;
      })
    );

    setLoading(true);

    try {
      const response = await api.post('/api/chat', { message: content });
      const assistantMessage: Message = {
        id: Math.random().toString(36).substring(2, 15),
        role: 'assistant',
        content: response.data.response,
        timestamp: Date.now(),
      };

      setConversations(prev =>
        prev.map(c => {
          if (c.id === currentActiveId) {
            return {
              ...c,
              messages: [...c.messages, assistantMessage],
            };
          }
          return c;
        })
      );
      
      return assistantMessage;
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMessage: Message = {
        id: Math.random().toString(36).substring(2, 15),
        role: 'assistant',
        content: `Sorry, I encountered an error: ${err.response?.data?.detail || err.message || 'Connection failed'}. Please make sure the backend is running at http://localhost:8000.`,
        timestamp: Date.now(),
      };

      setConversations(prev =>
        prev.map(c => {
          if (c.id === currentActiveId) {
            return {
              ...c,
              messages: [...c.messages, errorMessage],
            };
          }
          return c;
        })
      );
      return errorMessage;
    } finally {
      setLoading(false);
    }
  };

  return {
    conversations,
    activeId,
    setActiveId,
    activeConversation,
    loading,
    createConversation,
    deleteConversation,
    clearConversations,
    sendMessage,
  };
}
