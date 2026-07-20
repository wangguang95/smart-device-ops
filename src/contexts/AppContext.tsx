'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Message, AutonomyMode, Equipment } from '@/lib/types';
import { createMessage, MOCK_EQUIPMENT } from '@/lib/types';

interface AppState {
  messages: Message[];
  theme: 'dark' | 'light';
  autonomyMode: AutonomyMode;
  contextLocked: boolean;
  lockedEquipment: Equipment | null;
  rightPanelOpen: boolean;
  isOnline: boolean;
  isLoading: boolean;
}

interface AppContextType extends AppState {
  sendMessage: (content: string) => void;
  clearMessages: () => void;
  toggleTheme: () => void;
  setAutonomyMode: (mode: AutonomyMode) => void;
  toggleContextLock: () => void;
  lockEquipment: (eq: Equipment | null) => void;
  toggleRightPanel: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

const INITIAL_STATE: AppState = {
  messages: [],
  theme: 'dark',
  autonomyMode: 'semiauto',
  contextLocked: false,
  lockedEquipment: null,
  rightPanelOpen: true,
  isOnline: true,
  isLoading: false,
};

const MOCK_RESPONSES: Record<string, string> = {
  '巡检': `## 📊 设备健康巡检报告

**巡检时间**: ${new Date().toLocaleString()}
**巡检范围**: 全厂智能设备

| 设备名称 | 健康评分 | 状态 | 故障数 |
|---------|---------|------|-------|
| 液压泵站A | 78/100 | ⚠️ 预警 | 3 |
| 数控铣床B2 | 92/100 | ✅ 正常 | 0 |
| 焊接机器人R4 | 45/100 | 🔴 危急 | 7 |
| 空压机组 | 88/100 | ✅ 正常 | 1 |
| 检测台T1 | 72/100 | ⚠️ 预警 | 2 |

### 🔴 重点关注
- **焊接机器人R4**: 健康评分仅45分，建议立即安排检修
- **液压泵站A**: 连续3次故障记录，建议本周内安排维保

### 📈 整体健康趋势
全厂设备平均健康评分: **75.0/100** | 较上次巡检 ↓2.3%`,
  '诊断': `## 🔍 故障根因诊断分析

### 故障现象
焊接机器人R4频繁出现焊接断弧、定位偏差问题

### 🎯 根因定位
1. **焊接电源模块老化** (置信度: 92%)
   - 输出电流波动超出正常范围 ±15%
   - 电源模块已运行 12,000+ 小时
2. **伺服电机编码器漂移** (置信度: 78%)
   - 定位精度从 ±0.1mm 退化至 ±0.5mm
3. **冷却系统效率下降** (置信度: 65%)
   - 工作温度较正常值高 12°C

### 📋 建议措施
- 🔴 紧急: 更换焊接电源模块 (预计工时: 4h)
- 🟡 计划: 校准伺服编码器 (预计工时: 2h)
- 🟢 观察: 清理冷却管路 (预计工时: 1h)`,
  '维保': `## 🔧 维保方案

### 设备: 液压泵站A
### 维保等级: 中级维保

| 步骤 | 作业内容 | 预计工时 | 所需备件 |
|-----|---------|---------|---------|
| 1 | 更换高压滤芯 | 30min | 滤芯 HDF-200 |
| 2 | 检查密封件 | 45min | O型圈套装 |
| 3 | 液压油取样检测 | 20min | 检测试剂 |
| 4 | 压力传感器校准 | 40min | - |
| 5 | 系统联调测试 | 30min | - |

**总预计工时**: 2h 45min | **所需备件成本**: ¥3,200`,
  '寿命': `## 📈 设备寿命预测

### 焊接机器人R4 剩余寿命评估

- **当前已运行**: 12,000 / 15,000 小时
- **预估剩余寿命**: 3,000 小时 (约 8 个月)
- **健康衰减速率**: 4.2 分/月

### 📊 寿命趋势

\`\`\`
健康评分
100 |█
 80 | ██▄
 60 |   ███▄
 40 |     ████▌ ← 当前 45分
 20 |       █████▄
  0 +──────────────
    0  3  6  9 12 月
\`\`\`

### ⚠️ 风险预警
- 3个月后健康评分将跌破30分，故障风险急剧升高
- 建议在 **2026年10月前** 完成设备更换或大修`,
  '知识': `## 📚 知识库查询结果

### 焊接机器人 故障代码 WLD-E042

**故障含义**: 焊接电弧不稳定

**常见原因**:
1. 焊接电源输出不稳定 (40%)
2. 送丝机构卡滞 (30%)
3. 保护气体流量异常 (20%)
4. 其他原因 (10%)

**推荐处理流程**:
1. 检查焊接电源输出电压波形
2. 清理送丝管路和导电嘴
3. 检查保护气体压力和流量计
4. 若仍未解决，执行系统自诊断程序

**历史案例**: 共找到 12 条相似故障记录，平均修复时间 3.2h`,
};

function getMockResponse(content: string): string {
  for (const [key, response] of Object.entries(MOCK_RESPONSES)) {
    if (content.includes(key)) return response;
  }
  return `## 🤖 AI智能体回复

已收到您的查询: "${content}"

### 📋 分析结果

基于当前上下文和知识库，我将为您提供以下信息:

- **上下文状态**: ${INITIAL_STATE.contextLocked ? `已锁定设备 ${INITIAL_STATE.lockedEquipment?.name || '未知'}` : '未锁定，建议先锁定操作设备'}
- **推理链路**: 意图识别 → 本体检索 → 知识匹配 → 结果生成
- **置信度**: 87%

请提供更多具体信息以便我更精确地分析。您可以选择以下快捷操作继续:`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(INITIAL_STATE);

  const sendMessage = useCallback((content: string) => {
    const userMsg = createMessage('user', content);
    
    setState(prev => ({ ...prev, messages: [...prev.messages, userMsg], isLoading: true }));
    
    // Simulate AI response delay
    setTimeout(() => {
      const response = getMockResponse(content);
      const aiMsg = createMessage('assistant', response);
      setState(prev => ({
        ...prev,
        messages: [...prev.messages, aiMsg],
        isLoading: false,
      }));
    }, 1500 + Math.random() * 1000);
  }, []);

  const clearMessages = useCallback(() => setState(prev => ({ ...prev, messages: [] })), []);
  const toggleTheme = useCallback(() => setState(prev => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' })), []);
  const setAutonomyMode = useCallback((mode: AutonomyMode) => setState(prev => ({ ...prev, autonomyMode: mode })), []);
  
  const toggleContextLock = useCallback(() => {
    setState(prev => {
      const newLocked = !prev.contextLocked;
      return {
        ...prev,
        contextLocked: newLocked,
        lockedEquipment: newLocked ? MOCK_EQUIPMENT[0] : null,
      };
    });
  }, []);

  const lockEquipment = useCallback((eq: Equipment | null) => setState(prev => ({ ...prev, lockedEquipment: eq, contextLocked: !!eq })), []);
  const toggleRightPanel = useCallback(() => setState(prev => ({ ...prev, rightPanelOpen: !prev.rightPanelOpen })), []);

  return (
    <AppContext.Provider value={{
      ...state,
      sendMessage,
      clearMessages,
      toggleTheme,
      setAutonomyMode,
      toggleContextLock,
      lockEquipment,
      toggleRightPanel,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}