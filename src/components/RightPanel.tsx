'use client';

import { useApp } from '@/contexts/AppContext';
import { MOCK_EQUIPMENT, MOCK_METRICS } from '@/lib/types';
import { Activity, AlertTriangle, CheckCircle2, Clock, Wrench } from 'lucide-react';

export function RightPanel() {
  const { contextLocked, lockedEquipment } = useApp();
  const equipment = contextLocked ? lockedEquipment : null;

  return (
    <div className="w-80 overflow-y-auto bg-[#0f0f1a]/95 border-l border-white/5">
      <div className="p-4">
        <h3 className="text-sm font-semibold text-white mb-3">设备状态面板</h3>

        {equipment ? (
          /* Locked equipment detail */
          <div className="space-y-3">
            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400">{equipment.id}</span>
                <StatusBadge status={equipment.status} />
              </div>
              <h4 className="text-sm font-semibold text-white">{equipment.name}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{equipment.model} · {equipment.department}</p>
              
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-400">健康评分</span>
                  <span className={`font-bold ${equipment.healthScore >= 80 ? 'text-emerald-400' : equipment.healthScore >= 60 ? 'text-amber-400' : 'text-red-400'}`}>
                    {equipment.healthScore}/100
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      equipment.healthScore >= 80 ? 'bg-emerald-500' : equipment.healthScore >= 60 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${equipment.healthScore}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                <div className="text-gray-400">最后巡检: <span className="text-gray-300">{equipment.lastCheck}</span></div>
                <div className="text-gray-400">故障次数: <span className="text-red-400">{equipment.faultCount}</span></div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
                <CheckCircle2 size={14} className="text-emerald-400 mb-1" />
                <div className="text-lg font-bold text-emerald-400">92%</div>
                <div className="text-[10px] text-gray-400">正常运行率</div>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
                <Clock size={14} className="text-amber-400 mb-1" />
                <div className="text-lg font-bold text-amber-400">45h</div>
                <div className="text-[10px] text-gray-400">距上次维保</div>
              </div>
            </div>
          </div>
        ) : (
          /* Overview mode */
          <div className="space-y-3">
            <div className="text-xs text-gray-500 mb-2">全厂设备概览 (未锁定上下文)</div>
            
            {MOCK_EQUIPMENT.map(eq => (
              <div key={eq.id} className="flex items-center gap-2 bg-white/5 rounded-lg p-2.5 border border-white/5">
                <StatusDot status={eq.status} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-white truncate">{eq.name}</div>
                  <div className="text-[10px] text-gray-500">{eq.department}</div>
                </div>
                <div className={`text-xs font-bold ${eq.healthScore >= 80 ? 'text-emerald-400' : eq.healthScore >= 60 ? 'text-amber-400' : 'text-red-400'}`}>
                  {eq.healthScore}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* System metrics */}
        <div className="mt-4 pt-3 border-t border-white/5">
          <h4 className="text-xs font-semibold text-gray-400 mb-2 flex items-center gap-1.5">
            <Activity size={12} /> 系统指标
          </h4>
          <div className="space-y-2">
            {MOCK_METRICS.slice(0, 4).map(m => (
              <div key={m.name} className="flex items-center justify-between">
                <span className="text-[10px] text-gray-500">{m.name}</span>
                <span className={`text-[10px] font-mono font-bold ${
                  m.status === 'normal' ? 'text-emerald-400' : m.status === 'warning' ? 'text-amber-400' : 'text-red-400'
                }`}>
                  {m.value}{m.unit}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-4 pt-3 border-t border-white/5">
          <h4 className="text-xs font-semibold text-gray-400 mb-2 flex items-center gap-1.5">
            <Wrench size={12} /> 快捷操作
          </h4>
          <div className="space-y-1">
            <button className="w-full text-left px-3 py-2 text-xs text-gray-400 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
              📋 生成巡检报告
            </button>
            <button className="w-full text-left px-3 py-2 text-xs text-gray-400 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
              🔧 创建维修工单
            </button>
            <button className="w-full text-left px-3 py-2 text-xs text-gray-400 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
              📊 导出数据报表
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config = {
    normal: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', label: '正常' },
    warning: { bg: 'bg-amber-500/10', text: 'text-amber-400', label: '预警' },
    critical: { bg: 'bg-red-500/10', text: 'text-red-400', label: '危急' },
    offline: { bg: 'bg-gray-500/10', text: 'text-gray-400', label: '离线' },
  };
  const c = config[status as keyof typeof config] || config.offline;
  return <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${c.bg} ${c.text}`}>{c.label}</span>;
}

function StatusDot({ status }: { status: string }) {
  const config = {
    normal: 'bg-emerald-400',
    warning: 'bg-amber-400',
    critical: 'bg-red-400',
    offline: 'bg-gray-500',
  };
  return <div className={`w-2 h-2 rounded-full ${config[status as keyof typeof config] || 'bg-gray-500'}`} />;
}