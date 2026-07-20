'use client';

import { useState } from 'react';
import { Shield, Users, FileText, Settings, Brain, MessageSquare } from 'lucide-react';

const TABS = [
  { id: 'users', label: '用户权限', icon: Users },
  { id: 'report', label: '数据报表', icon: FileText },
  { id: 'model', label: '模型配置', icon: Brain },
  { id: 'prompt', label: '提示词管理', icon: MessageSquare },
  { id: 'system', label: '系统参数', icon: Settings },
];

const MOCK_USERS = [
  { id: 'U001', name: '张工', role: '高级工程师', dept: '设备运维部', status: 'active', created: '2026-01-15' },
  { id: 'U002', name: '李工', role: '工程师', dept: '机加车间', status: 'active', created: '2026-03-20' },
  { id: 'U003', name: '王工', role: '技术员', dept: '焊装车间', status: 'active', created: '2026-05-10' },
  { id: 'U004', name: '赵工', role: '管理员', dept: '信息技术部', status: 'active', created: '2025-12-01' },
  { id: 'U005', name: '孙工', role: '工程师', dept: '总装车间', status: 'disabled', created: '2026-02-28' },
];

const MOCK_PROMPTS = [
  { id: 'P001', name: '故障诊断模板', scenario: '故障根因诊断', status: 'enabled', version: 'v2.3' },
  { id: 'P002', name: '维保方案模板', scenario: '维保方案生成', status: 'enabled', version: 'v1.8' },
  { id: 'P003', name: '巡检报告模板', scenario: '设备健康巡检', status: 'enabled', version: 'v3.1' },
  { id: 'P004', name: '寿命预测模板', scenario: '设备寿命预测', status: 'disabled', version: 'v1.0' },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('users');
  const ActiveIcon = TABS.find(t => t.id === activeTab)?.icon || Shield;

  return (
    <div className="h-full overflow-y-auto bg-[#0a0a14]">
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex items-center gap-2 mb-6">
          <Shield size={20} className="text-blue-400" />
          <h1 className="text-xl font-bold text-white">管理后台</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white/5 rounded-xl p-1 w-fit">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  active ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Users tab */}
        {activeTab === 'users' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-white">用户列表</h2>
              <button className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                + 添加用户
              </button>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    {['账号', '姓名', '角色', '部门', '状态', '创建时间', '操作'].map(h => (
                      <th key={h} className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MOCK_USERS.map(user => (
                    <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-xs text-gray-300 font-mono">{user.id}</td>
                      <td className="px-4 py-3 text-xs text-white">{user.name}</td>
                      <td className="px-4 py-3 text-xs text-gray-400">{user.role}</td>
                      <td className="px-4 py-3 text-xs text-gray-400">{user.dept}</td>
                      <td className="px-4 py-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                          user.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-gray-500/10 text-gray-400'
                        }`}>
                          {user.status === 'active' ? '正常' : '禁用'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">{user.created}</td>
                      <td className="px-4 py-3">
                        <button className="text-xs text-blue-400 hover:text-blue-300">编辑</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Prompt management tab */}
        {activeTab === 'prompt' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-white">提示词模板管理</h2>
              <button className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                + 新增模板
              </button>
            </div>
            <div className="space-y-2">
              {MOCK_PROMPTS.map(p => (
                <div key={p.id} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                  <MessageSquare size={16} className="text-blue-400" />
                  <div className="flex-1">
                    <div className="text-sm text-white">{p.name}</div>
                    <div className="text-xs text-gray-500">场景: {p.scenario} · {p.version}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] ${
                    p.status === 'enabled' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-gray-500/10 text-gray-400'
                  }`}>
                    {p.status === 'enabled' ? '已启用' : '已禁用'}
                  </span>
                  <button className="text-xs text-blue-400 hover:text-blue-300">编辑</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other tabs placeholder */}
        {!['users', 'prompt'].includes(activeTab) && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <ActiveIcon size={48} className="mb-4 opacity-30" />
            <p className="text-sm">{TABS.find(t => t.id === activeTab)?.label} 配置模块</p>
            <p className="text-xs mt-1">功能开发中，敬请期待</p>
          </div>
        )}
      </div>
    </div>
  );
}