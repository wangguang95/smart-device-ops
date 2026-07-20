'use client';

import { QUICK_PROMPTS, MOCK_EQUIPMENT } from '@/lib/types';
import { Smartphone, Mic, Camera, WifiOff, CheckCircle2 } from 'lucide-react';

export default function MobilePage() {
  return (
    <div className="h-full overflow-y-auto bg-[#0a0a14] p-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Smartphone size={20} className="text-blue-400" />
          <h1 className="text-xl font-bold text-white">移动端作业</h1>
        </div>

        <p className="text-sm text-gray-400 mb-6">适配现场作业场景，支持离线缓存、语音输入、拍照上传</p>

        {/* Mobile preview frame */}
        <div className="bg-[#111] border border-white/10 rounded-3xl p-3 mx-auto" style={{ width: 375, height: 700 }}>
          {/* Status bar */}
          <div className="flex items-center justify-between px-2 py-1 text-[10px] text-gray-500">
            <span>9:41</span>
            <span>📶 🔋</span>
          </div>

          {/* App header */}
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-sm font-bold text-white">智能运维</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-emerald-400">在线</span>
            </div>
          </div>

          {/* Current context */}
          <div className="mx-3 mb-3 bg-blue-600/20 border border-blue-500/20 rounded-xl px-3 py-2">
            <div className="text-[10px] text-blue-400">当前操作设备</div>
            <div className="text-sm text-white font-semibold">液压泵站A</div>
            <div className="text-[10px] text-gray-400">健康评分 78/100 · 预警状态</div>
          </div>

          {/* Quick actions grid */}
          <div className="grid grid-cols-2 gap-2 px-3 mb-3">
            {QUICK_PROMPTS.slice(0, 4).map(p => (
              <button
                key={p.id}
                className="flex flex-col items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors"
              >
                <span className="text-2xl">{p.icon}</span>
                <span className="text-[10px] text-gray-300">{p.label}</span>
              </button>
            ))}
          </div>

          {/* Recent task */}
          <div className="mx-3 mb-3">
            <div className="text-[10px] text-gray-500 mb-1.5">待处理任务</div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-amber-400" />
                <div>
                  <div className="text-xs text-white">维保巡检 - 液压泵站A</div>
                  <div className="text-[10px] text-gray-400">截止: 2026-07-21</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom input bar */}
          <div className="mx-3 mt-auto">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5">
              <button className="text-gray-400"><Mic size={16} /></button>
              <input
                placeholder="语音或文字输入..."
                className="flex-1 bg-transparent text-xs text-white placeholder-gray-500 outline-none"
                readOnly
              />
              <button className="text-gray-400"><Camera size={16} /></button>
            </div>
          </div>
        </div>

        {/* Feature list */}
        <div className="mt-8 space-y-3">
          <h2 className="text-sm font-semibold text-white">移动端特性</h2>
          {[
            { icon: '📱', title: '响应式布局', desc: '自适应手机/平板屏幕尺寸' },
            { icon: '🎤', title: '语音输入', desc: '现场作业支持语音指令输入' },
            { icon: '📷', title: '拍照上传', desc: '设备故障实拍图即时上传分析' },
            { icon: '📡', title: '离线缓存', desc: '网络断开时本地缓存，联网自动同步' },
            { icon: '🔔', title: '消息推送', desc: '工单提醒、告警通知实时推送' },
          ].map((f, i) => (
            <div key={i} className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-3">
              <span className="text-xl">{f.icon}</span>
              <div>
                <div className="text-sm text-white">{f.title}</div>
                <div className="text-xs text-gray-400">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}