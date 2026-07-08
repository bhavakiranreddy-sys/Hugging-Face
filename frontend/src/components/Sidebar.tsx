import React, { useState, useEffect } from 'react';
import { Conversation } from '@/types/chat';
import { MessageSquare, Plus, Trash2, XCircle } from 'lucide-react';

interface SidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelectConversation: (id: string) => void;
  onCreateConversation: () => void;
  onDeleteConversation: (id: string) => void;
  onClearConversations: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  conversations,
  activeId,
  onSelectConversation,
  onCreateConversation,
  onDeleteConversation,
  onClearConversations,
  isOpen,
  onClose,
}: SidebarProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (confirmClear) {
      const timer = setTimeout(() => setConfirmClear(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [confirmClear]);
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-zinc-900 bg-zinc-950 p-4 flex flex-col transition-transform duration-300 md:static md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center space-x-2.5">
            <span className="text-2xl">🤗</span>
            <div>
              <h1 className="text-base font-extrabold text-white leading-none">Chat bot</h1>
              <span className="text-[10px] text-zinc-500 font-medium">Hugging Face Style</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900"
          >
            <XCircle className="w-5 h-5" />
          </button>
        </div>

        {/* New Chat Button */}
        <button
          onClick={() => {
            onCreateConversation();
            onClose();
          }}
          className="flex items-center justify-center space-x-2 w-full py-2.5 px-4 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-zinc-950 font-semibold text-sm transition-all shadow-lg shadow-yellow-500/10 mb-4 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>New Chat</span>
        </button>

        {/* Scrollable Conversation List */}
        <div className="flex-1 overflow-y-auto space-y-1 pr-1.5 -mr-1.5">
          {conversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-center text-zinc-600">
              <MessageSquare className="w-8 h-8 mb-2 stroke-[1.5]" />
              <p className="text-xs">No conversations yet</p>
            </div>
          ) : (
            conversations.map((chat) => {
              const isActive = chat.id === activeId;
              return (
                <div
                  key={chat.id}
                  className={`group relative flex items-center rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-zinc-900 border border-zinc-800'
                      : 'hover:bg-zinc-900/50 border border-transparent'
                  }`}
                >
                  <button
                    onClick={() => {
                      onSelectConversation(chat.id);
                      onClose();
                    }}
                    className="flex items-center space-x-2.5 flex-1 text-left px-3 py-2.5 text-sm overflow-hidden"
                  >
                    <MessageSquare className={`w-4 h-4 shrink-0 ${isActive ? 'text-yellow-500' : 'text-zinc-500'}`} />
                    <span className={`truncate ${isActive ? 'text-white font-medium' : 'text-zinc-400 group-hover:text-zinc-300'}`}>
                      {chat.title}
                    </span>
                  </button>

                  <button
                    onClick={() => onDeleteConversation(chat.id)}
                    className="absolute right-2 opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-red-400 rounded-lg transition-all"
                    title="Delete Conversation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer actions */}
        {conversations.length > 0 && (
          <div className="border-t border-zinc-900 pt-3 mt-3 shrink-0">
            <button
              onClick={() => {
                if (confirmClear) {
                  onClearConversations();
                  setConfirmClear(false);
                  onClose();
                } else {
                  setConfirmClear(true);
                }
              }}
              className={`flex items-center justify-center space-x-2 w-full py-2 px-4 rounded-xl border text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                confirmClear
                  ? 'bg-red-500/10 border-red-500/30 text-red-500 hover:bg-red-500/20'
                  : 'border-zinc-800 text-zinc-400 hover:text-red-400 hover:border-red-950/30 hover:bg-red-500/5'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{confirmClear ? 'Confirm Clear?' : 'Clear History'}</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
