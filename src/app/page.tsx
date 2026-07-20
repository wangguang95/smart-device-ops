'use client';

import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import { QUICK_PROMPTS, MOCK_EQUIPMENT, MOCK_METRICS } from '@/lib/types';
import { ChatMessage } from '@/components/ChatMessage';
import { RightPanel } from '@/components/RightPanel';
import { TopBar } from '@/components/TopBar';
import { Send, Mic, ImageIcon, Trash2, WifiOff } from 'lucide-react';

export default function HomePage() {
  const { messages, sendMessage, clearMessages, isLoading, rightPanelOpen, isOnline } = useApp();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    sendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    sendMessage(prompt);
  };

  return (
    <div className="flex h-full bg-[#0a0a14]">
      {/* Main chat area */}
      <div className={`flex flex-col flex-1 min-w-0 ${rightPanelOpen ? 'border-r border-white/10' : ''}`}>
        <TopBar />

        {/* Offline banner */}
        {!isOnline && (
          <div className="flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 border-b border-amber-500/20">
            <WifiOff size={14} className="text-amber-400" />
            <span className="text-xs text-amber-400">网络离线，内容已缓存，联网后自动同步</span>
          </div>
        )}

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {messages.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto">
              <div className="text-6xl mb-6">🛠️</div>
              <h2 className="text-xl font-bold text-white mb-2">智能设备故障诊断预测运维系统</h2>
              <p className="text-gray-400 text-sm mb-8 text-center">
                以自然语言驱动设备运维，支持故障诊断、健康巡检、维保方案、寿命预测
              </p>
              <div className="grid grid-cols-2 gap-2 w-full max-w-lg">
                {QUICK_PROMPTS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => handleQuickPrompt(p.prompt)}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 transition-all text-left group"
                  >
                    <span className="text-xl">{p.icon}</span>
                    <span className="text-sm text-gray-300 group-hover:text-white">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Messages */
            <div className="max-w-3xl mx-auto space-y-4">
              {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg} />
              ))}

              {/* Loading state */}
              {isLoading && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">AI</div>
                  <div className="flex-1">
                    <div className="bg-white/5 rounded-xl px-4 py-3 border border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                        <span className="text-sm text-gray-400">智能体推理中，正在解析本体数据、调度任务...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="border-t border-white/10 p-3">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-end gap-2 bg-white/5 rounded-xl border border-white/10 focus-within:border-blue-500/50 transition-colors px-3 py-2">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入设备运维指令，支持语音输入和图片上传..."
                rows={1}
                className="flex-1 bg-transparent text-white text-sm placeholder-gray-500 resize-none outline-none min-h-[24px] max-h-[120px] py-1"
              />
              <div className="flex items-center gap-1">
                <button className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors" title="语音输入">
                  <Mic size={18} />
                </button>
                <button className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors" title="上传图片">
                  <ImageIcon size={18} />
                </button>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="p-1.5 text-blue-400 hover:text-blue-300 disabled:text-gray-600 rounded-lg hover:bg-white/10 transition-colors"
                  title="发送"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between mt-1.5 px-1">
              <button
                onClick={clearMessages}
                className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-gray-300 transition-colors"
              >
                <Trash2 size={10} /> 清空对话
              </button>
              <span className="text-[10px] text-gray-600">沈飞 · 智能运维系统 v1.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      {rightPanelOpen && <RightPanel />}
    </div>
  );
}