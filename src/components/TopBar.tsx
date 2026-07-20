'use client';

import { useApp } from '@/contexts/AppContext';
import { PanelRightClose, PanelRightOpen, Lock, Unlock } from 'lucide-react';

export function TopBar() {
  const { contextLocked, lockedEquipment, rightPanelOpen, toggleRightPanel } = useApp();

  return (
    <div className="flex items-center justify-between h-11 px-4 border-b border-white/5 bg-[#0a0a14]/80 backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-500 font-medium">智能设备故障诊断预测运维系统</span>
      </div>

      <div className="flex items-center gap-2">
        {contextLocked && lockedEquipment && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <Lock size={10} className="text-emerald-400" />
            <span className="text-[10px] text-emerald-400">{lockedEquipment.name}</span>
          </div>
        )}
        <button
          onClick={toggleRightPanel}
          className="p-1 text-gray-500 hover:text-white rounded transition-colors"
          title={rightPanelOpen ? '收起面板' : '展开面板'}
        >
          {rightPanelOpen ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
        </button>
      </div>
    </div>
  );
}