'use client';

import { MOCK_METRICS } from '@/lib/types';
import { Activity, Search, Download, AlertTriangle, Server, Cpu } from 'lucide-react';

const MOCK_LOGS = [
  { time: '2026-07-20 16:32:15', level: 'INFO', user: '张工', ip: '192.168.1.100', action: '登录系统', type: 'auth' },
  { time: '2026-07-20 16:28:42', level: 'WARN', user: '李工', ip: '192.168.1.102', action: '设备巡检请求超时', type: 'api' },
  { time: '2026-07-20 16:25:10', level: 'ERROR', user: 'SYSTEM', ip: '-', action: '焊接机器人R4 数据采集失败', type: 'device' },
  { time: '2026-07-20 16:20:05', level: 'INFO', user: '王工', ip: '192.168.2.50', action: '导出巡检报告', type: 'audit' },
  { time: '2026-07-20 16:15:33', level: 'WARN', user: 'SYSTEM', ip: '-', action: 'CPU使用率超过80%', type: 'system' },
  { time: '2026-07-20 16:10:00', level: 'INFO', user: '赵工', ip: '192.168.1.10', action: '修改故障诊断阈值', type: 'audit' },
  { time: '2026-07-20 16:05:22', level: 'ERROR', user: 'SYSTEM', ip: '-', action: '知识库同步失败', type: 'system' },
  { time: '2026-07-20 16:00:01', level: 'INFO', user: 'SYSTEM', ip: '-', action: '定时健康巡检完成', type: 'task' },
];

export default function LogsPage() {
  return (
    <div className="h-full overflow-y-auto bg-[#0a0a14] p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Activity size={20} className="text-emerald-400" />
          <h1 className="text-xl font-bold text-white">日志与监控</h1>
        </div>

        {/* Metrics cards */}
        <div className="grid grid-cols-6 gap-3 mb-6">
          {MOCK_METRICS.map(m => (
            <div key={m.name} className={`rounded-xl p-3 border ${
              m.status === 'normal' ? 'bg-emerald-500/5 border-emerald-500/20' :
              m.status === 'warning' ? 'bg-amber-500/5 border-amber-500/20' :
              'bg-red-500/5 border-red-500/20'
            }`}>
              <div className="text-[10px] text-gray-500 mb-1">{m.name}</div>
              <div className={`text-lg font-bold font-mono ${
                m.status === 'normal' ? 'text-emerald-400' : m.status === 'warning' ? 'text-amber-400' : 'text-red-400'
              }`}>
                {m.value}<span className="text-xs font-normal ml-0.5">{m.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Service status */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {['对话引擎', '知识图谱', '推理引擎', '工单服务'].map((svc, i) => (
            <div key={svc} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2.5">
              <div className={`w-2 h-2 rounded-full ${i < 3 ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <div>
                <div className="text-xs text-white">{svc}</div>
                <div className="text-[10px] text-gray-500">{i < 3 ? '运行正常' : '高负载'}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Alert banner */}
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2.5 mb-6">
          <AlertTriangle size={14} className="text-red-400" />
          <span className="text-xs text-red-400">焊接机器人R4 设备数据采集异常，最后采集时间: 16:25:10</span>
          <button className="ml-auto text-xs text-red-400 underline hover:text-red-300">查看详情</button>
        </div>

        {/* Logs table */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white">系统日志</h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5">
              <Search size={12} className="text-gray-500" />
              <input
                placeholder="搜索日志..."
                className="bg-transparent text-xs text-white placeholder-gray-500 outline-none w-40"
              />
            </div>
            <button className="flex items-center gap-1 px-3 py-1.5 text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors">
              <Download size={12} /> 导出
            </button>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                {['时间', '级别', '操作人', 'IP', '操作描述', '类型'].map(h => (
                  <th key={h} className="text-left text-[10px] text-gray-500 font-medium px-4 py-2.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_LOGS.map((log, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-2.5 text-xs text-gray-300 font-mono">{log.time}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                      log.level === 'ERROR' ? 'bg-red-500/10 text-red-400' :
                      log.level === 'WARN' ? 'bg-amber-500/10 text-amber-400' :
                      'bg-blue-500/10 text-blue-400'
                    }`}>{log.level}</span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-white">{log.user}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-500 font-mono">{log.ip}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-300">{log.action}</td>
                  <td className="px-4 py-2.5">
                    <span className="text-[10px] text-gray-500 bg-white/5 rounded px-1.5 py-0.5">{log.type}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}