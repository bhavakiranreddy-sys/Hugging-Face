import React from 'react';

export default function TypingIndicator() {
  return (
    <div className="flex items-center space-x-1.5 p-3 px-4 bg-zinc-900 border border-zinc-800 rounded-2xl w-fit">
      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce-dot" style={{ animationDelay: '0ms' }}></div>
      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce-dot" style={{ animationDelay: '150ms' }}></div>
      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce-dot" style={{ animationDelay: '300ms' }}></div>
    </div>
  );
}
