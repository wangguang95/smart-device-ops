'use client';

import { useState } from 'react';
import { BookOpen, Search, Plus, Tag, GitBranch, FileText } from 'lucide-react';

const KNOWLEDGE_CATEGORIES = [
  { id: '1', name: '设备手册', count: 342, icon: '📖' },
  { id: '2', name: '故障案例库', count: 1247, icon: '📋' },
  { id: '3', name: '维修规程', count: 586, icon: '🔧' },
  { id: '4', name: '行业标准', count: 214, icon: '📐' },
  { id: '5', name: '培训资料', count: 158, icon: '🎓' },
  { id: '6', name: '外部案例', count: 300, icon: '🌐' },
];

const KNOWLEDGE_ITEMS = [
  { id: 'K001', title: '液压系统常见故障排查手册', category: '设备手册', quality: 'high', updateTime: '2026-07-19', version: 'v3.2' },
  { id: 'K002', title: '焊接机器人R4-42号故障案例分析', category: '故障案例库', quality: 'high', updateTime: '2026-07-18', version: 'v1.0' },
  { id: 'K003', title: '数控铣床B2年度维保规程', category: '维修规程', quality: 'medium', updateTime: '2026-07-15', version: 'v2.1' },
  { id: 'K004', title: 'GB/T 24607-2025 设备健康管理规范', category: '行业标准', quality: 'high', updateTime: '2026-07-10', version: 'v1.0' },
  { id: 'K005', title: '空压机组安全操作培训', category: '培训资料', quality: 'medium', updateTime: '2026-07-08', version: 'v4.0' },
  { id: 'K006', title: '某航空企业液压泵故障分析', category: '外部案例', quality: 'low', updateTime: '2026-07-05', version: 'v1.0' },
];

export default function KnowledgePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const filtered = KNOWLEDGE_ITEMS.filter(k => !searchQuery || k.title.includes(searchQuery));
  return (
    <div className="h-full overflow-y-auto bg-[#0a0a14] p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <BookOpen size={20} className="text-amber-400" />
          <h1 className="text-xl font-bold text-white">知识库</h1>
        </div>
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5">
            <Search size={16} className="text-gray-500" />
            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="搜索知识库..." className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none" />
          </div>
          <button className="flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 text-white text-sm rounded-xl"><Plus size={16} /> 新增</button>
        </div>
        <div className="grid grid-cols-6 gap-3 mb-6">
          {KNOWLEDGE_CATEGORIES.map(cat => (
            <div key={cat.id} className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 cursor-pointer">
              <div className="text-2xl mb-2">{cat.icon}</div>
              <div className="text-sm text-white font-medium">{cat.name}</div>
              <div className="text-xs text-gray-500 mt-0.5">{cat.count} 条</div>
            </div>
          ))}
        </div>
        <h2 className="text-sm font-semibold text-white mb-3">知识条目</h2>
        <div className="space-y-2">
          {filtered.map(item => (
            <div key={item.id} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-lg px-4 py-3 hover:bg-white/10 cursor-pointer">
              <FileText size={16} className="text-gray-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm text-white truncate">{item.title}</div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-gray-500">{item.category}</span>
                  <span className="text-xs text-gray-600">{item.version} · {item.updateTime}</span>
                </div>
              </div>
              <span className="text-xs text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">{item.quality}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}