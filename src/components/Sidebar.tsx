'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/contexts/AppContext';
import {
  MessageSquare, Bot, Shield, BarChart3, BookOpen, Smartphone,
  Sun, Moon, ChevronLeft, ChevronRight, Lock, Unlock, Activity,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: '对话工作台', icon: MessageSquare },
  { href: '/agents', label: '智能体场景', icon: Bot },
  { href: '/admin', label: '管理后台', icon: Shield },
  { href: '/logs', label: '日志监控', icon: Activity },
  { href: '/knowledge', label: '知识库', icon: BookOpen },
  { href: '/mobile', label: '移动端', icon: Smartphone },
];

const AUTONOMY_MODES = [
  { value: 'automatic' as const, label: '全自动', color: 'bg-emerald-500' },
  { value: 'semiauto' as const, label: '半自动', color: 'bg-amber-500' },
  { value: 'manual' as const, label: '手动', color: 'bg-slate-500' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { theme, toggleTheme, autonomyMode, setAutonomyMode, contextLocked, toggleContextLock, lockedEquipment } = useApp();

  return (
    <aside className={`flex flex-col border-r border-white/10 bg-[#0f0f1a] transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-60'
    }`}>
      {/* Logo */}
      <div className="flex items-center justify-between h-14 px-3 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">沈</div>
            <span className="text-white font-semibold text-sm truncate">智能运维</span>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="text-gray-400 hover:text-white p-1">
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 mx-2 rounded-lg transition-colors ${
                active ? 'bg-blue-600/20 text-blue-400' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Context Lock */}
      <div className="px-2 py-2 border-t border-white/10">
        <button
          onClick={toggleContextLock}
          className={`flex items-center gap-2 w-full px-2 py-2 rounded-lg text-sm transition-colors ${
            contextLocked ? 'bg-emerald-500/20 text-emerald-400' : 'text-gray-400 hover:text-white'
          }`}
          title={collapsed ? (contextLocked ? '上下文已锁定' : '锁定上下文') : undefined}
        >
          {contextLocked ? <Lock size={16} /> : <Unlock size={16} />}
          {!collapsed && (
            <div className="text-left">
              <div className="text-xs">{contextLocked ? '已锁定' : '上下文'}</div>
              {contextLocked && lockedEquipment && (
                <div className="text-[10px] text-emerald-300 truncate">{lockedEquipment.name}</div>
              )}
            </div>
          )}
        </button>
      </div>

      {/* Autonomy Mode */}
      {!collapsed && (
        <div className="px-3 py-2 border-t border-white/10">
          <div className="text-[10px] text-gray-500 mb-1.5">自治模式</div>
          <div className="flex gap-1">
            {AUTONOMY_MODES.map(m => (
              <button
                key={m.value}
                onClick={() => setAutonomyMode(m.value)}
                className={`flex-1 py-1 text-[10px] rounded transition-colors ${
                  autonomyMode === m.value ? `${m.color} text-white` : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Theme Toggle */}
      <div className="p-2 border-t border-white/10">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 w-full px-2 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          {!collapsed && <span className="text-sm">{theme === 'dark' ? '浅色模式' : '深色模式'}</span>}
        </button>
      </div>

      {/* User */}
      {!collapsed && (
        <div className="px-3 py-2.5 border-t border-white/10 flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">飞</div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-white truncate">沈飞运维</div>
            <div className="text-[10px] text-gray-500">高级工程师</div>
          </div>
        </div>
      )}
    </aside>
  );
}