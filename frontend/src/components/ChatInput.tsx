import React, { useState, useRef, useEffect } from 'react';
import { Paperclip, Mic, MicOff, Send } from 'lucide-react';

interface ChatInputProps {
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  isVoiceInput: boolean;
  setIsVoiceInput: React.Dispatch<React.SetStateAction<boolean>>;
  onSendMessage: (text: string, isVoice: boolean) => void;
  isListening: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  disabled: boolean;
}

export default function ChatInput({
  message,
  setMessage,
  isVoiceInput,
  setIsVoiceInput,
  onSendMessage,
  isListening,
  onStartListening,
  onStopListening,
  disabled,
}: ChatInputProps) {
  const [attachment, setAttachment] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [message]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setAttachment(e.target.files[0].name);
    }
  };

  const clearAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if ((!message.trim() && !attachment) || disabled) return;
    
    let finalMessage = message.trim();
    if (attachment) {
      finalMessage = `[📎 Attached file: ${attachment}]\n${finalMessage}`;
    }
    onSendMessage(finalMessage, isVoiceInput);
    setMessage('');
    setIsVoiceInput(false);
    clearAttachment();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      onStopListening();
    } else {
      onStartListening();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-4xl mx-auto px-4 pb-6">
      {/* Attachment Pill */}
      {attachment && (
        <div className="flex items-center space-x-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 w-fit mb-2 text-xs text-zinc-300 animate-fade-in">
          <span className="text-yellow-500">📎</span>
          <span className="truncate max-w-[200px] font-medium">{attachment}</span>
          <button
            type="button"
            onClick={clearAttachment}
            className="text-zinc-500 hover:text-white transition-colors ml-1 font-bold text-sm cursor-pointer"
          >
            ×
          </button>
        </div>
      )}
      <div className="flex items-end bg-zinc-900 border border-zinc-800 focus-within:border-zinc-700 rounded-2xl p-2 pl-3 gap-2 transition-all">
        
        {/* Attachment Button */}
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={handleFileChange}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl transition-colors shrink-0"
          title="Upload file"
        >
          <Paperclip className="w-5 h-5" />
        </button>

        {/* Text Input */}
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setIsVoiceInput(false);
          }}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Listening... Speak now." : "Type your message here..."}
          rows={1}
          disabled={disabled}
          className="flex-1 bg-transparent border-0 text-white placeholder-zinc-500 focus:ring-0 resize-none py-2 px-1 text-sm outline-none max-h-[180px] min-h-[36px]"
        />

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Microphone */}
          <button
            type="button"
            onClick={handleMicClick}
            className={`p-2 rounded-xl transition-all relative ${
              isListening
                ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20 animate-pulse'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
            title={isListening ? "Stop listening" : "Start Voice Input"}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Send Button */}
          <button
            type="submit"
            disabled={(!message.trim() && !attachment) || disabled}
            className={`p-2 rounded-xl transition-all ${
              (message.trim() || attachment) && !disabled
                ? 'bg-yellow-500 text-zinc-950 hover:bg-yellow-400 cursor-pointer'
                : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
            }`}
            title="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

      </div>
    </form>
  );
}
