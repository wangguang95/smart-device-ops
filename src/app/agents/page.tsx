'use client';

import { QUICK_PROMPTS, MOCK_EQUIPMENT } from '@/lib/types';
import { Bot, Search, FileText, TrendingUp, BookOpen, Wrench, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const AGENTS = [
  { id: 'inspect', name: '设备健康巡检', icon: '🔍', desc: '自动巡检全厂设备，生成健康评估报告', metrics: '日均执行 12 次', color: 'from-emerald-500 to-teal-500' },
  { id: 'diagnose', name: '故障根因诊断', icon: '🩺', desc: '多维度故障分析，知识图谱辅助定位根因', metrics: '平均诊断时间 3.2min', color: 'from-red-500 to-orange-500' },
  { id: 'maintain', name: '维保方案生成', icon: '🔧', desc: '智能生成维保作业步骤与备件清单', metrics: '方案采纳率 94%', color: 'from-blue-500 to-cyan-500' },
  { id: 'predict', name: '设备寿命预测', icon: '📊', desc: '基于运行数据预测设备剩余寿命', metrics: '预测准确率 89%', color: 'from-purple-500 to-pink-500' },
  { id: 'knowledge', name: '知识查询答疑', icon: '📚', desc: '自然语言查询设备知识库与历史案例', metrics: '知识库条目 2,847', color: 'from-amber-500 to-yellow-500' },
  { id: 'workorder', name: '工单自动处理', icon: '📋', desc: '自动生成、派发、跟踪维修工单', metrics: '月均处理 156 单', color: 'from-indigo-500 to-blue-500' },
];

export default function AgentsPage() {
  return (
    <div className="h-full overflow-y-auto bg-[#0a0a14] p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-xl font-bold text-white mb-1">智能体场景</h1>
        <p className="text-sm text-gray-400 mb-6">选择智能体场景，触发对应AI能力执行设备运维任务</p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {AGENTS.map(agent => (
            <Link
              key={agent.id}
              href={`/?prompt=${agent.id}`}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl p-5 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center text-2xl shrink-0`}>
                  {agent.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">{agent.name}</h3>
                    <ChevronRight size={14} className="text-gray-600 group-hover:text-gray-400 transition-colors" />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{agent.desc}</p>
                  <div className="mt-2">
                    <span className="text-[10px] text-gray-500 bg-white/5 rounded-full px-2 py-0.5">{agent.metrics}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Device quick context */}
        <h2 className="text-sm font-semibold text-white mb-3">设备快捷操作</h2>
        <div className="space-y-2">
          {MOCK_EQUIPMENT.map(eq => (
            <div key={eq.id} className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-lg px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer">
              <div className={`w-2 h-2 rounded-full ${
                eq.status === 'normal' ? 'bg-emerald-400' : eq.status === 'warning' ? 'bg-amber-400' : 'bg-red-400'
              }`} />
              <div className="flex-1">
                <div className="text-sm text-white">{eq.name}</div>
                <div className="text-xs text-gray-500">{eq.department} · {eq.model}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-sm font-bold ${eq.healthScore >= 80 ? 'text-emerald-400' : eq.healthScore >= 60 ? 'text-amber-400' : 'text-red-400'}`}>
                  {eq.healthScore}分
                </span>
                <ChevronRight size={14} className="text-gray-600" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}