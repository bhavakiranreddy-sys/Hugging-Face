import React, { useState } from 'react';
import { Message } from '@/types/chat';
import { Copy, Check, Volume2, VolumeX, User, Bot } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  onSpeak?: (text: string) => void;
  onStopSpeaking?: () => void;
  isCurrentlySpeaking?: boolean;
}

function parseInlineStyles(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*.*?\*\*|`.*?`|\*.*?\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={idx} className="font-semibold text-white">{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code key={idx} className="bg-zinc-950 text-yellow-400 px-1.5 py-0.5 rounded font-mono text-[11px] border border-zinc-800">
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('*') && token.endsWith('*')) {
      return <em key={idx} className="italic text-zinc-400">{token.slice(1, -1)}</em>;
    }
    return token;
  });
}

function renderMarkdownLine(line: string, index: number) {
  const headerMatch = line.match(/^(#{1,6})\s+(.*)$/);
  if (headerMatch) {
    const level = headerMatch[1].length;
    const text = headerMatch[2];
    const parsedText = parseInlineStyles(text);
    
    switch (level) {
      case 1: return <h1 key={index} className="text-xl font-extrabold mt-3 mb-1.5 text-white">{parsedText}</h1>;
      case 2: return <h2 key={index} className="text-lg font-bold mt-2.5 mb-1.5 text-white">{parsedText}</h2>;
      case 3: return <h3 key={index} className="text-base font-bold mt-2 mb-1 text-white">{parsedText}</h3>;
      default: return <h4 key={index} className="text-sm font-bold mt-2 mb-1 text-white">{parsedText}</h4>;
    }
  }

  if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
    const text = line.trim().substring(2);
    return (
      <li key={index} className="list-disc list-inside ml-2 my-0.5 text-zinc-300">
        {parseInlineStyles(text)}
      </li>
    );
  }

  const orderedMatch = line.trim().match(/^(\d+)\.\s+(.*)$/);
  if (orderedMatch) {
    const num = orderedMatch[1];
    const text = orderedMatch[2];
    return (
      <li key={index} className="list-decimal list-inside ml-2 my-0.5 text-zinc-300">
        {parseInlineStyles(text)}
      </li>
    );
  }

  if (!line.trim()) {
    return <div key={index} className="h-1.5" />;
  }

  return (
    <p key={index} className="my-0.5 text-zinc-300 leading-relaxed">
      {parseInlineStyles(line)}
    </p>
  );
}

function renderMarkdown(content: string) {
  const lines = content.split('\n');
  const renderedElements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeBlockLines: string[] = [];
  let codeLanguage = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        renderedElements.push(
          <div key={`code-${i}`} className="my-2 p-3 bg-zinc-950 border border-zinc-800 rounded-xl overflow-x-auto">
            {codeLanguage && <div className="text-[10px] text-zinc-500 font-mono mb-1 uppercase tracking-wider">{codeLanguage}</div>}
            <pre className="text-xs font-mono text-yellow-400 leading-relaxed">{codeBlockLines.join('\n')}</pre>
          </div>
        );
        codeBlockLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeLanguage = line.trim().slice(3);
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockLines.push(line);
      continue;
    }

    renderedElements.push(renderMarkdownLine(line, i));
  }

  return renderedElements;
}

export default function MessageBubble({
  message,
  onSpeak,
  onStopSpeaking,
  isCurrentlySpeaking = false,
}: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeech = () => {
    if (isCurrentlySpeaking) {
      if (onStopSpeaking) onStopSpeaking();
    } else {
      if (onSpeak) onSpeak(message.content);
    }
  };

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in`}>
      <div className={`flex items-start max-w-[85%] md:max-w-[75%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`flex items-center justify-center w-8 h-8 rounded-full shrink-0 ${
          isUser 
            ? 'bg-zinc-800 border border-zinc-700 text-zinc-300' 
            : 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-500'
        }`}>
          {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
        </div>

        {/* Bubble */}
        <div className="flex flex-col">
          <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? 'bg-yellow-500 text-zinc-950 font-medium rounded-tr-none whitespace-pre-wrap'
              : 'bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-tl-none'
          }`}>
            {isUser ? (
              message.content
            ) : (
              <div className="space-y-1.5">
                {renderMarkdown(message.content)}
              </div>
            )}
          </div>

          {/* Action buttons (only for Assistant) */}
          {!isUser && (
            <div className="flex items-center space-x-2 mt-1.5 ml-1 text-zinc-500">
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1 p-1 hover:text-zinc-300 rounded transition-colors"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="text-[10px]">{copied ? 'Copied' : 'Copy'}</span>
              </button>

              {onSpeak && (
                <button
                  onClick={handleSpeech}
                  className={`flex items-center space-x-1 p-1 rounded transition-colors ${
                    isCurrentlySpeaking ? 'text-yellow-500 hover:text-yellow-400' : 'hover:text-zinc-300'
                  }`}
                  title={isCurrentlySpeaking ? "Stop Speaking" : "Read Aloud"}
                >
                  {isCurrentlySpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span className="text-[10px]">{isCurrentlySpeaking ? 'Stop' : 'Speak'}</span>
                </button>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
