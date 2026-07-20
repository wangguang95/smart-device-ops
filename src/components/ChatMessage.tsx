'use client';

import { useState } from 'react';
import type { Message } from '@/lib/types';
import { Brain, Network, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

export function ChatMessage({ message }: { message: Message }) {
  const [showReasoning, setShowReasoning] = useState(false);
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${
        isUser ? 'bg-blue-600' : 'bg-gradient-to-br from-blue-500 to-purple-600'
      }`}>
        {isUser ? '飞' : 'AI'}
      </div>

      {/* Content */}
      <div className={`flex-1 min-w-0 ${isUser ? 'flex flex-col items-end' : ''}`}>
        {/* User message - simple */}
        {isUser ? (
          <div className="bg-blue-600/20 border border-blue-500/20 rounded-xl px-4 py-2.5 max-w-[85%]">
            <p className="text-sm text-white whitespace-pre-wrap">{message.content}</p>
          </div>
        ) : (
          /* AI message - rich */
          <div className="space-y-2">
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200">
                <MarkdownContent content={message.content} />
              </div>
            </div>

            {/* Reasoning chain */}
            {message.reasoningChain && (
              <div className="ml-1">
                <button
                  onClick={() => setShowReasoning(!showReasoning)}
                  className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors"
                >
                  <Brain size={12} />
                  <span>查看推理过程</span>
                  {showReasoning ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
                {showReasoning && (
                  <div className="mt-1.5 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                    <div className="space-y-1">
                      {message.reasoningChain!.map((step, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-[10px]">{i + 1}</span>
                          <span className="text-gray-400">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Follow-up buttons */}
            {message.quickFollowUps && message.quickFollowUps.length > 0 && (
              <div className="flex flex-wrap gap-1.5 ml-1">
                {message.quickFollowUps!.map((q, i) => (
                  <button
                    key={i}
                    className="px-2.5 py-1 text-[11px] rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center gap-3 ml-1">
              <button className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-gray-300 transition-colors">
                <Network size={10} /> 查看本体溯源
              </button>
              <button className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-gray-300 transition-colors">
                <RefreshCw size={10} /> 重新生成
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Simple markdown renderer
function MarkdownContent({ content }: { content: string }) {
  const lines = content.split('\n');
  
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        // Headers
        if (line.startsWith('## ')) {
          return <h3 key={i} className="text-base font-bold text-white mt-3 mb-1">{line.replace('## ', '')}</h3>;
        }
        if (line.startsWith('### ')) {
          return <h4 key={i} className="text-sm font-semibold text-gray-200 mt-2 mb-1">{line.replace('### ', '')}</h4>;
        }
        if (line.startsWith('#### ')) {
          return <h5 key={i} className="text-xs font-semibold text-gray-300 mt-1">{line.replace('#### ', '')}</h5>;
        }
        // Bold
        const bolded = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
        // Code block (skip for now)
        if (line.startsWith('```')) return null;
        // Table row
        if (line.startsWith('|')) {
          const cells = line.split('|').filter(c => c.trim());
          const isHeader = line.includes('---');
          if (isHeader) return null;
          return (
            <div key={i} className="flex gap-2 text-xs">
              {cells.map((c, j) => (
                <span key={j} className={`flex-1 ${j === 0 ? 'text-gray-300 font-medium' : 'text-gray-400'}`}>
                  {c.trim()}
                </span>
              ))}
            </div>
          );
        }
        // Empty line
        if (!line.trim()) return <div key={i} className="h-1" />;
        // Normal text
        return (
          <p key={i} className="text-sm text-gray-300 leading-relaxed"
             dangerouslySetInnerHTML={{ __html: bolded.replace(/\\`\\`\\`/g, '') }} />
        );
      })}
    </div>
  );
}