'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ChatWindow from '@/components/ChatWindow';
import ChatInput from '@/components/ChatInput';
import { useChat } from '@/hooks/useChat';
import { useVoice } from '@/hooks/useVoice';

export default function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSpeakingId, setActiveSpeakingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [isVoiceInput, setIsVoiceInput] = useState(false);

  const {
    conversations,
    activeId,
    setActiveId,
    activeConversation,
    loading,
    createConversation,
    deleteConversation,
    clearConversations,
    sendMessage,
  } = useChat();

  const {
    isListening,
    startListening,
    stopListening,
    ttsEnabled,
    setTtsEnabled,
    isSpeaking,
    speak,
    stopSpeaking,
  } = useVoice({
    onTranscriptComplete: (text) => {
      setMessage((prev) => {
        const prefix = prev ? prev + ' ' : '';
        return prefix + text;
      });
      setIsVoiceInput(true);
    },
  });

  // Handle speech status reset
  useEffect(() => {
    if (!isSpeaking) {
      setActiveSpeakingId(null);
    }
  }, [isSpeaking]);

  const handleSendMessage = async (text: string, isVoice: boolean = false) => {
    // If speaking, interrupt
    if (isSpeaking) {
      stopSpeaking();
    }
    
    const assistantMsg = await sendMessage(text);
    if (assistantMsg && isVoice && ttsEnabled && !assistantMsg.content.startsWith('Sorry, I encountered an error')) {
      setActiveSpeakingId(assistantMsg.id);
      speak(assistantMsg.content);
    }
  };

  const handleSpeak = (text: string, messageId: string) => {
    setActiveSpeakingId(messageId);
    speak(text);
  };

  const handleStopSpeaking = () => {
    setActiveSpeakingId(null);
    stopSpeaking();
  };

  return (
    <div className="flex h-full w-full bg-zinc-950 overflow-hidden text-white font-sans">
      {/* Left Sidebar */}
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelectConversation={setActiveId}
        onCreateConversation={() => createConversation()}
        onDeleteConversation={deleteConversation}
        onClearConversations={clearConversations}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative bg-zinc-950">
        <Header
          ttsEnabled={ttsEnabled}
          onToggleTts={() => setTtsEnabled(!ttsEnabled)}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* Messaging Area */}
        <ChatWindow
          conversation={activeConversation}
          loading={loading}
          onSendMessage={handleSendMessage}
          onSpeak={handleSpeak}
          onStopSpeaking={handleStopSpeaking}
          isCurrentlySpeaking={isSpeaking}
          activeSpeakingId={activeSpeakingId}
        />

        {/* Input Controls */}
        <ChatInput
          message={message}
          setMessage={setMessage}
          isVoiceInput={isVoiceInput}
          setIsVoiceInput={setIsVoiceInput}
          onSendMessage={handleSendMessage}
          isListening={isListening}
          onStartListening={() => {
            setIsVoiceInput(true);
            startListening();
          }}
          onStopListening={stopListening}
          disabled={loading}
        />
      </div>
    </div>
  );
}
