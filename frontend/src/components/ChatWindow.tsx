import React, { useRef, useEffect } from 'react';
import { Conversation, Message } from '@/types/chat';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import { Sparkles, MessageSquare, Terminal, FileText } from 'lucide-react';

interface ChatWindowProps {
  conversation: Conversation | null;
  loading: boolean;
  onSendMessage: (text: string) => void;
  onSpeak: (text: string, messageId: string) => void;
  onStopSpeaking: () => void;
  isCurrentlySpeaking: boolean;
  activeSpeakingId: string | null;
}

const SUGGESTIONS = [
  {
    text: "Explain quantum computing in simple terms",
    icon: Sparkles,
    color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
  },
  {
    text: "Write a React hook for fetching APIs",
    icon: Terminal,
    color: "text-purple-400 border-purple-500/20 bg-purple-500/5",
  },
  {
    text: "Help me write a professional follow-up email",
    icon: FileText,
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
  },
  {
    text: "Suggest fun coding project ideas for a weekend",
    icon: MessageSquare,
    color: "text-yellow-400 border-yellow-500/20 bg-yellow-500/5",
  },
];

export default function ChatWindow({
  conversation,
  loading,
  onSendMessage,
  onSpeak,
  onStopSpeaking,
  activeSpeakingId,
}: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.messages, loading]);

  if (!conversation || conversation.messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-y-auto max-w-4xl mx-auto w-full">
        {/* Welcome Section */}
        <div className="text-center mb-8 max-w-2xl">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 mb-4 animate-bounce">
            <span className="text-3xl">🤗</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-3">
            EchoRAG AI
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            A beautiful Next.js and FastAPI voice-enabled chatbot inspired by Hugging Face Chat.
            Powered by Groq's high-speed <code className="bg-zinc-800 text-yellow-500 px-1.5 py-0.5 rounded text-xs font-mono">llama-3.3-70b-versatile</code>.
          </p>
        </div>

        {/* Suggestion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl mb-8">
          {SUGGESTIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => onSendMessage(item.text)}
                className={`flex items-start text-left p-4 rounded-2xl border transition-all duration-200 hover:scale-[1.01] hover:border-yellow-500/30 ${item.color}`}
              >
                <Icon className="w-5 h-5 mr-3 mt-0.5 shrink-0" />
                <span className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                  {item.text}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-zinc-500 text-xs text-center border-t border-zinc-900 pt-4 w-full max-w-2xl">
          💡 Tip: Click the microphone icon to input text via voice, and toggle Read Aloud for audio replies!
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 max-w-4xl mx-auto w-full">
      {conversation.messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          onSpeak={(content) => onSpeak(content, message.id)}
          onStopSpeaking={onStopSpeaking}
          isCurrentlySpeaking={activeSpeakingId === message.id}
        />
      ))}

      {loading && (
        <div className="flex justify-start mb-4">
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 shrink-0">
              🤗
            </div>
            <TypingIndicator />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
