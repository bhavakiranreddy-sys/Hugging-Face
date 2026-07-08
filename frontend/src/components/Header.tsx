import React from 'react';
import { Volume2, VolumeX, Menu } from 'lucide-react';

interface HeaderProps {
  ttsEnabled: boolean;
  onToggleTts: () => void;
  onMenuClick: () => void;
}

export default function Header({
  ttsEnabled,
  onToggleTts,
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-zinc-900 bg-zinc-950/80 backdrop-blur px-4 py-3 shrink-0 sticky top-0 z-20">
      
      {/* Left: Mobile Menu & Bot Status */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onMenuClick}
          className="p-1.5 hover:bg-zinc-900 rounded-xl text-zinc-400 hover:text-white md:hidden transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-lg font-bold">
            🤗
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center">
              Chat bot
              <span className="flex h-2 w-2 relative ml-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </h2>
            <p className="text-[10px] text-zinc-500">AI Assistant • Online</p>
          </div>
        </div>
      </div>

      {/* Right: TTS Toggle */}
      <div className="flex items-center space-x-2">
        <button
          onClick={onToggleTts}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
            ttsEnabled
              ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/20'
              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'
          }`}
          title={ttsEnabled ? "Disable Read Aloud" : "Enable Read Aloud"}
        >
          {ttsEnabled ? (
            <>
              <Volume2 className="w-4 h-4" />
              <span>Speech ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4" />
              <span>Speech OFF</span>
            </>
          )}
        </button>
      </div>

    </header>
  );
}
