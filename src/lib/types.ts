export type MessageRole = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  reasoningChain?: string[];
  ontologyTrace?: OntologyNode[];
  quickFollowUps?: string[];
}

export interface OntologyNode {
  id: string;
  label: string;
  type: 'equipment' | 'fault' | 'part' | 'workorder' | 'knowledge';
  confidence?: number;
}

export interface Equipment {
  id: string;
  name: string;
  model: string;
  department: string;
  status: 'normal' | 'warning' | 'critical' | 'offline';
  healthScore: number;
  lastCheck: string;
  faultCount: number;
}

export type AutonomyMode = 'automatic' | 'semiauto' | 'manual';

export interface User {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar?: string;
}

export interface QuickPrompt {
  id: string;
  label: string;
  icon: string;
  prompt: string;
}

export const QUICK_PROMPTS: QuickPrompt[] = [
  { id: '1', label: '设备健康巡检', icon: '🔍', prompt: '请对当前锁定的设备进行健康巡检，输出巡检报告' },
  { id: '2', label: '故障根因诊断', icon: '🩺', prompt: '请对设备故障进行根因诊断分析，输出故障树和修复建议' },
  { id: '3', label: '维保方案生成', icon: '🔧', prompt: '请根据设备当前状态生成维保方案和作业步骤' },
  { id: '4', label: '设备寿命预测', icon: '📊', prompt: '请预测设备剩余使用寿命，给出更换建议时间窗口' },
  { id: '5', label: '知识查询答疑', icon: '📚', prompt: '请查询知识库，回答设备运维相关问题' },
];

// Mock data for conversations
let msgId = 0;
export function createMessage(role: MessageRole, content: string, opts?: Partial<Message>): Message {
  return {
    id: `msg-${++msgId}`,
    role,
    content,
    timestamp: new Date(),
    quickFollowUps: role === 'assistant' ? generateFollowUps(content) : undefined,
    reasoningChain: role === 'assistant' ? ['解析用户意图', '锁定当前本体上下文', '调用知识图谱检索', '执行推理引擎', '生成回复内容'] : undefined,
    ...opts,
  };
}

function generateFollowUps(content: string): string[] {
  if (content.includes('巡检')) return ['生成详细巡检报告', '标记异常设备', '导出巡检PDF'];
  if (content.includes('故障') || content.includes('诊断')) return ['查看故障关联影响', '生成维修工单', '查询历史相似案例'];
  if (content.includes('维保') || content.includes('方案')) return ['生成作业步骤卡', '预估所需备件', '安排维保计划'];
  if (content.includes('寿命') || content.includes('预测')) return ['查看寿命趋势图', '标记高风险设备', '生成更换计划'];
  return ['查看详细数据', '导出分析报告', '关联查看知识库'];
}

// Mock equipment list
export const MOCK_EQUIPMENT: Equipment[] = [
  { id: 'EQ-001', name: '液压泵站A', model: 'HYD-2000X', department: '总装车间', status: 'warning', healthScore: 78, lastCheck: '2026-07-19', faultCount: 3 },
  { id: 'EQ-002', name: '数控铣床B2', model: 'CNC-5500', department: '机加车间', status: 'normal', healthScore: 92, lastCheck: '2026-07-20', faultCount: 0 },
  { id: 'EQ-003', name: '焊接机器人R4', model: 'WLD-800', department: '焊装车间', status: 'critical', healthScore: 45, lastCheck: '2026-07-18', faultCount: 7 },
  { id: 'EQ-004', name: '空压机组', model: 'ACM-3000', department: '动力站', status: 'normal', healthScore: 88, lastCheck: '2026-07-20', faultCount: 1 },
  { id: 'EQ-005', name: '检测台T1', model: 'TST-100', department: '质检部', status: 'warning', healthScore: 72, lastCheck: '2026-07-19', faultCount: 2 },
];

// Alert/monitoring mock data
export interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  max: number;
  status: 'normal' | 'warning' | 'critical';
}

export const MOCK_METRICS: SystemMetric[] = [
  { name: '系统可用性', value: 99.7, unit: '%', max: 100, status: 'normal' },
  { name: 'API响应时间', value: 245, unit: 'ms', max: 500, status: 'normal' },
  { name: 'CPU使用率', value: 62, unit: '%', max: 100, status: 'warning' },
  { name: '内存使用率', value: 78, unit: '%', max: 100, status: 'warning' },
  { name: '错误率', value: 0.3, unit: '%', max: 5, status: 'normal' },
  { name: '磁盘使用率', value: 55, unit: '%', max: 100, status: 'normal' },
];
