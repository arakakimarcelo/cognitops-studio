import React, { useState } from 'react';
import {
  LayoutDashboard, Database, Repeat, ShieldCheck,
  Bell, Search, User, Github,
  CheckCircle2, XCircle,
  Bot, Cpu, BarChart3, RotateCcw,
  Calendar, Users, Kanban, TrendingUp, Target, Filter, ArrowUpRight, CheckSquare, Clock, Plus, FileText, Layers,
  MessageSquare, Wand2, Sparkles, Zap, HardDrive, List, Medal
} from 'lucide-react';
import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
  BarChart, Bar, Cell, PieChart, Pie, LineChart, Line, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';

// --- MOCK DATA ---
const initialBacklog = [
  { id: 1, title: "Integração API Pagamentos", project: "Payments Core", team: "Alpha", size: 5, priority: "Média", status: "Backlog", value: 40, aiProcessed: true },
  { id: 2, title: "Fix: Memory Leak no Worker", project: "Infra Engine", team: "SRE", size: 8, priority: "Alta", status: "Em Refinamento", value: 85, aiProcessed: true },
  { id: 3, title: "Novo Checkout Express", project: "Storefront", team: "Beta", size: 3, priority: "Baixa", status: "Backlog", value: 90, aiProcessed: false },
  { id: 4, title: "Otimização DB Queries", project: "Data Layer", team: "Alpha", size: 2, priority: "Média", status: "Backlog", value: 55, aiProcessed: true },
  { id: 5, title: "Dashboard Analítico", project: "Storefront", team: "Beta", size: 5, priority: "Alta", status: "Em Refinamento", value: 70, aiProcessed: true },
];

const velocityData = [
  { month: 'Dez', velocity: 45 },
  { month: 'Jan', velocity: 52 },
  { month: 'Fev', velocity: 68 },
];

const projectCompletion = [
  { name: 'Concluído', value: 65, color: '#3b82f6' },
  { name: 'Em Andamento', value: 25, color: '#10b981' },
  { name: 'Pendente', value: 10, color: '#3f3f46' },
];

const agentsData = [
  { id: 1, name: "Agent PO", model: "GPT-4o", accuracy: "94%", status: "Ativo", training: "100%", lastSync: "2m ago", color: "text-purple-500" },
  { id: 2, name: "Agent Quality", model: "Claude 3.5 Sonnet", accuracy: "98%", status: "Ativo", training: "100%", lastSync: "15m ago", color: "text-green-500" },
  { id: 3, name: "Agent SRE", model: "Llama 3.1 70B", accuracy: "91%", status: "Treinando", training: "82%", lastSync: "1h ago", color: "text-blue-500" },
];

const kanbanData = {
  backlog: [
    { id: 't1', title: 'Refatoração Auth', user: 'Bruno' },
    { id: 't2', title: 'Doc APIs', user: 'Ana' },
  ],
  todo: [
    { id: 't3', title: 'Bug: CSS Mobile', user: 'Carlos' },
  ],
  doing: [
    { id: 't4', title: 'Feature: Dark Mode', user: 'Arakaki' },
  ],
  done: [
    { id: 't5', title: 'Setup CI/CD', user: 'Agent Infra' },
  ]
};

const scheduleEvents = [
  { id: 1, title: 'Daily Standup - Team Alpha', time: '09:00', type: 'Daily', platform: 'Zoom' },
  { id: 2, title: 'Sprint Planning - Storefront', time: '11:00', type: 'Planning', platform: 'Teams' },
  { id: 3, title: 'Review & Retro - Infra', time: '15:30', type: 'Review', platform: 'Meet' },
];

const metricsData = [
  { name: '10:00', leadTime: 45, success: 90 },
  { name: '11:00', leadTime: 30, success: 95 },
  { name: '12:00', leadTime: 120, success: 20 }, // Simulação de falha
  { name: '13:00', leadTime: 15, success: 98 },  // Pós-rollback
];

const qualityPrs = [
  { id: 442, title: "feat: integration with stripe v3", author: "dev-alpha", status: "Approved", coverage: "+2.4%", date: "Hoje" },
  { id: 441, title: "fix: race condition in auth flow", author: "dev-beta", status: "Approved", coverage: "+0.1%", date: "Hoje" },
  { id: 440, title: "refactor: heavy db query optimization", author: "dev-gamma", status: "Rejected", coverage: "-4.5%", date: "Ontem" },
  { id: 439, title: "feat: new dashboard analytics", author: "dev-alpha", status: "Approved", coverage: "+1.2%", date: "Ontem" },
  { id: 438, title: "fix: typo in email template", author: "dev-beta", status: "Approved", coverage: "0.0%", date: "2 dias atrás" },
  { id: 437, title: "feat: batch processing workers", author: "dev-delta", status: "Rejected", coverage: "-10.2%", date: "2 dias atrás" },
  { id: 436, title: "hotfix: s3 bucket permissions", author: "dev-epsilon", status: "Approved", coverage: "0.0%", date: "3 dias atrás" },
  { id: 435, title: "feat: multi-tenant billing support", author: "dev-alpha", status: "Approved", coverage: "+5.1%", date: "3 dias atrás" },
  { id: 434, title: "refactor: remove deprecated deps", author: "dev-gamma", status: "Approved", coverage: "+0.5%", date: "4 dias atrás" },
  { id: 433, title: "feat: graphql playground in prod", author: "dev-delta", status: "Rejected", coverage: "0.0%", date: "4 dias atrás" },
];

const qualityParams = [
  { name: "Unit Test Coverage", target: "> 85%", importance: "Critical", icon: <CheckCircle2 size={16} className="text-green-500" /> },
  { name: "Security Scan (SAST)", target: "0 High/Critical", importance: "Critical", icon: <ShieldCheck size={16} className="text-red-500" /> },
  { name: "Code Complexity (Cyclomatic)", target: "< 15 per fn", importance: "Medium", icon: <Cpu size={16} className="text-blue-500" /> },
  { name: "Documentation", target: "All Public APIs", importance: "Low", icon: <Database size={16} className="text-orange-500" /> },
];

const burnupData = [
  { day: 'Dia 1', scope: 100, progress: 10, forecast: 10 },
  { day: 'Dia 5', scope: 100, progress: 35, forecast: 35 },
  { day: 'Dia 10', scope: 105, progress: 68, forecast: 68 },
  { day: 'Dia 15', scope: 110, progress: null, forecast: 110 }, // Previsão
];

const techDebtData = [
  { subject: 'Complexidade', A: 80, fullMark: 100 },
  { subject: 'Cobertura', A: 65, fullMark: 100 },
  { subject: 'Segurança', A: 90, fullMark: 100 },
  { subject: 'Performance', A: 70, fullMark: 100 },
  { subject: 'Acoplamento', A: 40, fullMark: 100 },
];

const ciTemplates = [
  { id: 't1', name: 'Node.js Microservice', stack: 'JavaScript/TypeScript', description: 'Build, Lint, Jest, Docker' },
  { id: 't2', name: 'Java Spring Cloud', stack: 'Java/Maven', description: 'Checkstyle, JUnit, Artifact Registry' },
];

const cdTemplates = [
  { id: 't3', name: 'Blue/Green EKS', strategy: 'ArgoCD/Canary', description: 'Progressive Delivery para AWS' },
  { id: 't4', name: 'Cloud Run Serverless', strategy: 'Direct Deploy', description: 'Imediato para Google Cloud' },
];

const maturityLeaderboard = [
  { rank: 1, squad: "Alpha (Payments)", score: 98, tier: "Platinum", trend: "up", color: "text-blue-400" },
  { rank: 2, squad: "Beta (Storefront)", score: 85, tier: "Gold", trend: "up", color: "text-yellow-500" },
  { rank: 3, squad: "SRE (Infra)", score: 82, tier: "Gold", trend: "down", color: "text-zinc-400" },
  { rank: 4, squad: "Gamma (Search)", score: 65, tier: "Silver", trend: "up", color: "text-orange-500" },
];

// --- MAIN COMPONENT ---

export default function CognitopsStudio() {
  const [screen, setScreen] = useState('auth'); // auth, home, backlog, pipeline, github, quality, exec, agents, projects, schedule
  const [deployState, setDeployState] = useState('idle'); // idle, building, success, failed, rollback
  const [backlog, setBacklog] = useState(initialBacklog);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  // Simulação de IA Priorizando
  const handleAiPrioritize = () => {
    setIsAiProcessing(true);
    setTimeout(() => {
      const sorted = [...backlog].sort((a, b) => b.value - a.value);
      setBacklog(sorted);
      setIsAiProcessing(false);
    }, 2000);
  };

  const triggerDeploy = (type) => {
    setDeployState('building');
    setTimeout(() => {
      setDeployState(type);
    }, 3000);
  };

  const handleRollback = () => {
    setDeployState('rollback');
    setTimeout(() => setDeployState('success'), 2000);
  };

  if (screen === 'auth') return <AuthScreen onLogin={() => setScreen('home')} />;

  return (
    <div className="flex h-screen bg-[#09090b] text-zinc-100 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 flex flex-col p-4 space-y-8">
        <div className="flex items-center space-x-2 px-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Cpu size={20} className="text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">Cognitops <span className="text-blue-500">Studio</span></span>
        </div>

        <nav className="flex-1 space-y-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="Início" active={screen === 'home'} onClick={() => setScreen('home')} />
          <NavItem icon={<TrendingUp size={18} />} label="Dashboards" active={screen === 'exec'} onClick={() => setScreen('exec')} />
          <NavItem icon={<Kanban size={18} />} label="Projetos" active={screen === 'projects'} onClick={() => setScreen('projects')} />
          <NavItem icon={<Repeat size={18} />} label="Pipelines GitOps" active={screen === 'pipeline'} onClick={() => setScreen('pipeline')} />
          <NavItem icon={<ShieldCheck size={18} />} label="Quality Assurance" active={screen === 'quality'} onClick={() => setScreen('quality')} />
          <NavItem icon={<Bot size={18} />} label="Agents Hub" active={screen === 'agents'} onClick={() => setScreen('agents')} />
          <NavItem icon={<Github size={18} />} label="GitHub Sync" active={screen === 'github'} onClick={() => setScreen('github')} />
          <NavItem icon={<FileText size={18} />} label="Tech Docs" disabled />
          <NavItem icon={<Layers size={18} />} label="Serviços" disabled />
        </nav>

        <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-zinc-400">Agent SRE Online</span>
          </div>
          <p className="text-[10px] text-zinc-500 line-clamp-2">Monitorando cluster 'prod-sa-east-1'. Sem desvios detectados.</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8">
          <div className="flex items-center space-x-4 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 w-96">
            <Search size={16} className="text-zinc-500" />
            <input className="bg-transparent border-none outline-none text-sm w-full" placeholder="Buscar serviços, PRs ou métricas..." />
          </div>
          <div className="flex items-center space-x-4">
            <Bell size={20} className="text-zinc-400 cursor-pointer hover:text-white" />
            <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center">
              <User size={18} />
            </div>
          </div>
        </header>

        <div className="p-8">
          {screen === 'home' && <DashboardView />}
          {screen === 'pipeline' && (
            <PipelineView
              state={deployState}
              onDeploySuccess={() => triggerDeploy('success')}
              onDeployFail={() => triggerDeploy('failed')}
              onRollback={handleRollback}
            />
          )}
          {screen === 'github' && <GithubMockView onMerge={() => setScreen('pipeline')} />}
          {screen === 'quality' && <QualityView />}
          {screen === 'exec' && <ExecutiveMetricsView />}
          {screen === 'agents' && <AgentsView />}
          {screen === 'projects' && (
            <ProjectsView
              backlog={backlog}
              isAiProcessing={isAiProcessing}
              onPrioritize={handleAiPrioritize}
            />
          )}
        </div>
      </main>
    </div>
  );
}

// --- SUB-VIEWS ---

function AuthScreen({ onLogin }) {
  return (
    <div className="h-screen w-screen bg-[#09090b] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8 text-center">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-blue-500/20">
            <Cpu size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tighter text-white">Bem-vindo ao Studio</h1>
          <p className="text-zinc-500 mt-2">Acesse sua Engineering Org Agêntica</p>
        </div>

        <button
          onClick={onLogin}
          className="w-full bg-white text-black font-semibold py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-zinc-200 transition-all shadow-lg"
        >
          <img src="https://authjs.dev/img/providers/google.svg" className="w-5 h-5" alt="SSO" />
          <span>Entrar com SSO Corporativo</span>
        </button>

        <p className="text-xs text-zinc-600 px-8">
          Protegido por políticas de segurança Zero-Trust da Cognitops.
        </p>
      </div>
    </div>
  );
}

function DashboardView() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-4 gap-4">
        <MetricCard label="Lead Time Médio" value="24m" change="-15%" color="text-green-500" />
        <MetricCard label="Deployment Frequency" value="18/dia" change="+20%" color="text-blue-500" />
        <MetricCard label="Change Failure Rate" value="0.8%" change="-2%" color="text-green-500" />
        <MetricCard label="MTTR" value="1m 12s" change="-80%" color="text-green-500" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-lg font-semibold mb-6 flex items-center space-x-2">
            <BarChart3 size={18} className="text-blue-500" />
            <span>Saúde da Transformação Ágil</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metricsData}>
                <defs>
                  <linearGradient id="colorSucc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }} />
                <Area type="monotone" dataKey="success" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSucc)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 overflow-hidden">
          <h3 className="text-lg font-semibold mb-4">Atividade Recente dos Agentes</h3>
          <div className="space-y-4">
            <ActivityItem icon={<Bot className="text-purple-500" />} title="Agent PO" text="Priorizou 12 itens no backlog da Squad Pagamentos." time="2m atrás" />
            <ActivityItem icon={<ShieldCheck className="text-green-500" />} title="Agent Quality" text="Aprovou PR #442: Sem vulnerabilidades detectadas." time="15m atrás" />
            <ActivityItem icon={<Cpu className="text-blue-500" />} title="Agent Infra" text="Escalou cluster 'eks-prod' devido a pico de carga." time="45m atrás" />
          </div>
        </div>
      </div>
    </div>
  );
}

function BacklogView({ backlog, isAiProcessing, onPrioritize }) {
  const [filters, setFilters] = useState({ project: 'Todos', team: 'Todos', status: 'Todos' });

  const filtered = backlog.filter(item => {
    return (filters.project === 'Todos' || item.project === filters.project) &&
      (filters.team === 'Todos' || item.team === filters.team) &&
      (filters.status === 'Todos' || item.status === filters.status);
  });

  const uniqueProjects = ['Todos', ...new Set(backlog.map(i => i.project))];
  const uniqueTeams = ['Todos', ...new Set(backlog.map(i => i.team))];
  const uniqueStatus = ['Todos', ...new Set(backlog.map(i => i.status))];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Backlog Cross-Team</h2>
          <p className="text-zinc-500">Gestão centralizada de histórias e valor de negócio</p>
        </div>
        <button
          onClick={onPrioritize}
          disabled={isAiProcessing}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-800 px-4 py-2 rounded-lg flex items-center space-x-2 transition-all shadow-lg shadow-blue-500/10"
        >
          <Bot size={18} className={isAiProcessing ? "animate-spin" : ""} />
          <span>{isAiProcessing ? "Refinando Backlog..." : "IA Priorizar (Global)"}</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex items-center space-x-4 bg-zinc-900/80 p-4 rounded-xl border border-zinc-800 backdrop-blur-sm">
        <div className="flex items-center space-x-2 text-zinc-400">
          <Filter size={14} />
          <span className="text-xs font-bold uppercase tracking-wider">Filtros:</span>
        </div>
        <div className="flex space-x-3 flex-1">
          <SelectFilter label="Projeto" options={uniqueProjects} value={filters.project} onChange={v => setFilters({ ...filters, project: v })} />
          <SelectFilter label="Time" options={uniqueTeams} value={filters.team} onChange={v => setFilters({ ...filters, team: v })} />
          <SelectFilter label="Status" options={uniqueStatus} value={filters.status} onChange={v => setFilters({ ...filters, status: v })} />
        </div>
        <div className="text-xs text-zinc-500">
          Mostrando {filtered.length} de {backlog.length} itens
        </div>
      </div>

      <div className="bg-zinc-900/50 rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 text-[10px] uppercase tracking-[0.1em]">
              <th className="px-6 py-4 font-bold">Item / User Story</th>
              <th className="px-6 py-4 font-bold">Projeto</th>
              <th className="px-6 py-4 font-bold">Time</th>
              <th className="px-6 py-4 font-bold text-center">Size</th>
              <th className="px-6 py-4 font-bold">Prioridade</th>
              <th className="px-6 py-4 font-bold">ROI IA</th>
              <th className="px-6 py-4 font-bold">AI Review</th>
              <th className="px-6 py-4 font-bold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-medium text-zinc-100 group-hover:text-blue-400 transition-colors">{item.title}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-zinc-800 px-2 py-0.5 rounded text-[10px] border border-zinc-700 text-zinc-300 font-medium">{item.project}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-zinc-400 text-sm font-medium">{item.team}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="font-mono text-blue-400 font-bold bg-blue-500/10 px-2 py-1 rounded text-xs leading-none">{item.size}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter ${item.priority === 'Alta' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                    item.priority === 'Média' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' :
                      'bg-zinc-500/10 text-zinc-500 border border-zinc-500/20'
                    }`}>
                    {item.priority}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400 font-mono text-sm">{item.value}%</td>
                <td className="px-6 py-4">
                  {item.aiProcessed ? (
                    <div className="flex items-center space-x-1.5 text-purple-400">
                      <Bot size={14} />
                      <span className="text-[9px] font-bold uppercase">Ready</span>
                    </div>
                  ) : (
                    <span className="text-zinc-600 text-[9px] uppercase font-bold">Draft</span>
                  )}
                </td>
                <td className="px-6 py-4 text-zinc-500 text-sm">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SelectFilter({ label, options, value, onChange }) {
  return (
    <div className="flex flex-col space-y-1 flex-1">
      <span className="text-[9px] font-bold text-zinc-600 uppercase ml-1 tracking-widest">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-lg px-2 py-1.5 focus:ring-1 focus:ring-blue-600 outline-none cursor-pointer"
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );
}

function ExecutiveMetricsView() {
  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold italic tracking-tight uppercase">Dashboard Executivo</h2>
          <p className="text-zinc-500">Visão consolidada de OKRs e Performance das Squads</p>
        </div>
        <div className="flex space-x-2">
          <div className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg text-xs font-bold text-zinc-400">Q1 2026</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* OKR Gauges */}
        <div className="col-span-2 grid grid-cols-2 gap-4">
          <OKRCard title="OKR #1: Velocidade de Entrega" progress={78} target="80%" description="Reduzir lead time médio em 20%" />
          <OKRCard title="OKR #2: Qualidade Agêntica" progress={92} target="90%" description="Aprovação autônoma em 100% dos hotfixes" />
        </div>
        {/* KPIs */}
        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between">
          <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center space-x-2">
            <Target size={16} className="text-red-500" />
            <span>KPIs Norteadores</span>
          </h3>
          <div className="space-y-4">
            <KPIItem label="Throughput Global" value="242 features" change="+12%" />
            <KPIItem label="SLA de Infra" value="99.992%" change="+0.01%" />
            <KPIItem label="Engajamento IA" value="88%" change="+5%" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 h-80">
        {/* Velocity Chart */}
        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <h3 className="text-sm font-bold text-zinc-100 mb-6 flex items-center space-x-2">
            <TrendingUp size={18} className="text-blue-500" />
            <span>Velocidade de Entrega (Últimos 3 Meses)</span>
          </h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={velocityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }} />
                <Line type="monotone" dataKey="velocity" stroke="#3b82f6" strokeWidth={3} dot={{ r: 6, fill: '#3b82f6' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Completion Pie */}
        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <h3 className="text-sm font-bold text-zinc-100 mb-6 flex items-center space-x-2">
            <LayoutDashboard size={18} className="text-green-500" />
            <span>Conclusão Global de Projetos</span>
          </h3>
          <div className="flex-1 flex items-center">
            <div className="w-1/2 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={projectCompletion}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {projectCompletion.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/2 space-y-3">
              {projectCompletion.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-zinc-400">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Maturity Leaderboard - Transparency Requirement */}
      <div className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold flex items-center space-x-2">
              <Medal size={20} className="text-yellow-500" />
              <span>Leaderboard de Maturidade (Transparência Global)</span>
            </h3>
            <p className="text-sm text-zinc-500">Ranking baseado em DORA Metrics, Qualidade e Engajamento Agêntico</p>
          </div>
          <button className="text-xs font-bold text-blue-500 hover:underline">Ver Critérios de Pontuação</button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-800">
          <table className="w-full text-left bg-zinc-950/30">
            <thead>
              <tr className="bg-zinc-900/50 text-[10px] uppercase font-bold text-zinc-500 tracking-widest">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Squad / Produto</th>
                <th className="px-6 py-4">Maturidade Score</th>
                <th className="px-6 py-4">Selo de Excelência</th>
                <th className="px-6 py-4">Tendência</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {maturityLeaderboard.map((item) => (
                <tr key={item.rank} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-blue-500">#0{item.rank}</td>
                  <td className="px-6 py-4 font-bold text-zinc-100">{item.squad}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600" style={{ width: `${item.score}%` }} />
                      </div>
                      <span className="text-xs font-bold text-zinc-300">{item.score}/100</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-lg border flex items-center w-fit space-x-1 ${item.tier === 'Platinum' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                        item.tier === 'Gold' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500' :
                          'bg-zinc-500/10 border-zinc-500/20 text-zinc-400'
                      }`}>
                      <Sparkles size={10} />
                      <span>{item.tier}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={item.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                      <ArrowUpRight size={16} className={item.trend === 'down' ? 'rotate-90' : ''} />
                    </div>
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

function OKRCard({ title, progress, target, description }) {
  return (
    <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 relative overflow-hidden group">
      <div className="absolute right-0 top-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-12 -mt-12 group-hover:bg-blue-500/10 transition-colors" />
      <h4 className="text-xs font-bold text-blue-500 uppercase mb-2 tracking-widest">{title}</h4>
      <div className="flex items-end justify-between mb-4">
        <span className="text-3xl font-bold font-mono tracking-tighter">{progress}%</span>
        <span className="text-xs text-zinc-500 italic mb-1">Target: {target}</span>
      </div>
      <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden mb-4">
        <div className="h-full bg-blue-600 group-hover:bg-blue-400 transition-all duration-1000" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-[11px] text-zinc-500 leading-relaxed font-medium">{description}</p>
    </div>
  );
}

function KPIItem({ label, value, change }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 last:border-0">
      <div>
        <span className="text-[10px] text-zinc-500 block uppercase font-bold tracking-tight">{label}</span>
        <span className="text-lg font-bold font-mono">{value}</span>
      </div>
      <div className="flex items-center space-x-1 text-green-500 text-xs font-bold">
        <ArrowUpRight size={14} />
        <span>{change}</span>
      </div>
    </div>
  );
}

function AgentsView() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tighter uppercase">Agents Hub</h2>
        <p className="text-zinc-500">Monitoramento e orquestração da força de trabalho agêntica</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {agentsData.map(agent => (
          <div key={agent.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 bg-zinc-950 rounded-2xl border border-zinc-800 group-hover:scale-110 transition-transform ${agent.color}`}>
                <Bot size={24} />
              </div>
              <div className="flex flex-col items-end">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${agent.status === 'Ativo' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-blue-500/10 text-blue-500 border-blue-500/20 animate-pulse'}`}>
                  {agent.status}
                </span>
                <span className="text-[10px] text-zinc-600 mt-1 font-mono">{agent.lastSync}</span>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-1">{agent.name}</h3>
            <p className="text-xs text-zinc-500 font-medium mb-6">LLM: <span className="text-zinc-300 font-mono">{agent.model}</span></p>

            <div className="space-y-4">
              <AgentMetric label="Acurácia Decisória" value={agent.accuracy} color="bg-blue-500" />
              <AgentMetric label="Training Progress" value={agent.training} color="bg-purple-500" />
            </div>

            <button className="w-full mt-6 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold transition-colors border border-zinc-700">
              Gerenciar Conhecimento
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgentMetric({ label, value, color }) {
  const percent = parseInt(value);
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
        <span>{label}</span>
        <span className="text-zinc-200">{value}</span>
      </div>
      <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function ProjectsView({ backlog, isAiProcessing, onPrioritize }) {
  const [activeTab, setActiveTab] = useState('board'); // board, backlog, schedule, reports

  return (
    <div className="space-y-8">
      <div className="flex border-b border-zinc-800 space-x-8">
        <TabButton label="Sprint Atual" active={activeTab === 'board'} onClick={() => setActiveTab('board')} />
        <TabButton label="Backlog IA" active={activeTab === 'backlog'} onClick={() => setActiveTab('backlog')} />
        <TabButton label="Agenda de Cerimônias" active={activeTab === 'schedule'} onClick={() => setActiveTab('schedule')} />
        <TabButton label="Relatórios & Insights" active={activeTab === 'reports'} onClick={() => setActiveTab('reports')} />
      </div>

      <div className="animate-in fade-in duration-500">
        {activeTab === 'board' && <ProjectsBoardView />}
        {activeTab === 'backlog' && <BacklogView backlog={backlog} isAiProcessing={isAiProcessing} onPrioritize={onPrioritize} />}
        {activeTab === 'schedule' && <ScheduleView />}
        {activeTab === 'reports' && <ReportsInsightsView />}
      </div>
    </div>
  );
}

function ReportsInsightsView() {
  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-10">
      <div className="grid grid-cols-2 gap-8">
        {/* Manager Focus: Burnup */}
        <div className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold flex items-center space-x-2">
              <TrendingUp size={20} className="text-blue-500" />
              <span>Predictive Burnup (Foco Business)</span>
            </h3>
            <span className="bg-blue-500/10 text-blue-500 text-[10px] font-bold px-2 py-0.5 rounded italic">IA Predicted</span>
          </div>
          <p className="text-sm text-zinc-500">Previsão baseada na velocidade real dos últimos 15 dias.</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={burnupData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="day" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }} />
                <Line type="stepAfter" dataKey="scope" stroke="#71717a" strokeWidth={2} dot={false} name="Escopo Total" />
                <Line type="monotone" dataKey="progress" stroke="#3b82f6" strokeWidth={3} name="Progresso Real" />
                <Line type="monotone" dataKey="forecast" stroke="#3b82f6" strokeDasharray="5 5" name="Previsão IA" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-zinc-950 p-4 rounded-xl border border-blue-500/20">
            <div className="flex items-center space-x-2 text-blue-400 text-xs font-bold mb-1">
              <Sparkles size={14} />
              <span>Insight do Agent PO:</span>
            </div>
            <p className="text-[11px] text-zinc-400 italic font-medium">
              "Com base no scope creep do Dia 10, prevejo um atraso de 2 dias na entrega da Feature #44. Recomendo despriorizar a tarefa de Doc se o prazo for crítico."
            </p>
          </div>
        </div>

        {/* Developer Focus: Debt & Health */}
        <div className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800 space-y-6">
          <h3 className="text-lg font-bold flex items-center space-x-2">
            <HardDrive size={20} className="text-purple-500" />
            <span>Saúde Técnica & Débito (Foco Dev)</span>
          </h3>
          <p className="text-sm text-zinc-500">Correlação entre complexidade acadêmica e falhas.</p>
          <div className="h-64 flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={techDebtData}>
                <PolarGrid stroke="#27272a" />
                <PolarAngleAxis dataKey="subject" stroke="#71717a" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#27272a" />
                <Radar name="Atual" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <MetricCard label="Complexidade Cognitiva" value="High (Avg 18)" change="+12%" color="text-red-500" />
            <MetricCard label="Prob. de Incidente" value="Low (12%)" change="-5%" color="text-green-500" />
          </div>
        </div>
      </div>

      <div className="bg-red-500/5 border border-red-500/20 p-6 rounded-3xl">
        <h4 className="text-red-500 font-bold mb-4 flex items-center space-x-2">
          <Zap size={18} />
          <span>Análise de Desperdício de Valor (Value Waste)</span>
        </h4>
        <div className="grid grid-cols-3 gap-6">
          <WasteItem label="Overprocessing" value="14% das histórias" description="Refações causadas por refinamento incompleto." />
          <WasteItem label="Waiting" value="22% lead time" description="Histórias paradas no Code Review." />
          <WasteItem label="Motion" value="Low" description="Context switching controlado via Agents." />
        </div>
      </div>
    </div>
  );
}

function WasteItem({ label, value, description }) {
  return (
    <div className="space-y-1">
      <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{label}</span>
      <div className="text-xl font-bold text-zinc-100">{value}</div>
      <p className="text-[10px] text-zinc-500 leading-tight">{description}</p>
    </div>
  );
}

function TabButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all ${active ? 'text-blue-500 border-b-2 border-blue-500' : 'text-zinc-500 hover:text-zinc-300 pointer-cursor'
        }`}
    >
      {label}
    </button>
  );
}

function ProjectsBoardView() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tight">Board de Projetos <span className="text-zinc-600 ml-2">Sprint #12</span></h2>
          <p className="text-zinc-500 font-medium flex items-center space-x-2">
            <Users size={14} />
            <span>Multi-Squad: Alpha, Beta, SRE</span>
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-zinc-800 hover:bg-zinc-700 p-2 rounded-lg border border-zinc-700"><Search size={16} /></button>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center space-x-2 shadow-lg shadow-blue-500/20">
            <Plus size={16} />
            <span>Nova História</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 h-[calc(100vh-250px)]">
        <KanbanColumn title="Backlog" color="bg-zinc-700/20" items={kanbanData.backlog} />
        <KanbanColumn title="To-Do" color="bg-blue-500/10" items={kanbanData.todo} />
        <KanbanColumn title="Doing" color="bg-orange-500/10" items={kanbanData.doing} />
        <KanbanColumn title="Done" color="bg-green-500/10" items={kanbanData.done} />
      </div>
    </div>
  );
}

function KanbanColumn({ title, color, items }) {
  return (
    <div className="flex flex-col space-y-4 bg-zinc-900/30 p-2 rounded-2xl border border-zinc-800/50">
      <div className="flex items-center justify-between px-3 py-1">
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${color.replace('/10', '/100').replace('bg-', 'bg-')}`} />
          <h3 className="text-xs font-bold uppercase text-zinc-400 tracking-widest">{title}</h3>
        </div>
        <span className="text-[10px] bg-zinc-800 text-zinc-500 px-1.5 py-0.5 rounded font-bold">{items.length}</span>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto pr-1">
        {items.map(item => (
          <div key={item.id} className="bg-zinc-900 border border-zinc-800/80 p-4 rounded-xl shadow-sm hover:border-zinc-600 transition-all cursor-grab active:cursor-grabbing">
            <p className="text-sm font-medium text-zinc-100 mb-4">{item.title}</p>
            <div className="flex justify-between items-end">
              <div className="flex items-center space-x-1.5 text-zinc-500 group cursor-help">
                <CheckSquare size={14} className="group-hover:text-blue-500 transition-colors" />
                <span className="text-[10px] font-bold">QA Pending</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold text-zinc-500">{item.user}</span>
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold">
                  {item.user[0]}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScheduleView() {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tighter">Agenda de Cêrimonias</h2>
          <p className="text-zinc-500 font-medium">Configuração de ritos e cronograma Scrum</p>
        </div>
        <button className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors">
          Configurar Regras de Time
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest ml-1">Próximos Eventos</h3>
          <div className="space-y-3">
            {scheduleEvents.map(event => (
              <div key={event.id} className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl flex justify-between items-center group hover:bg-zinc-900 transition-all">
                <div className="flex space-x-4 items-center">
                  <div className="w-12 h-12 bg-zinc-800 rounded-xl flex flex-col items-center justify-center border border-zinc-700 group-hover:border-blue-500 transition-colors">
                    <Clock size={18} className="text-zinc-400 group-hover:text-blue-500" />
                    <span className="text-[9px] font-bold text-zinc-500 mt-1 uppercase">{event.time}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-100">{event.title}</h4>
                    <p className="text-xs text-zinc-500 flex items-center space-x-2 mt-0.5">
                      <span className="bg-zinc-800 px-1.5 py-0.5 rounded text-[10px] font-bold text-blue-400 uppercase tracking-tight">{event.type}</span>
                      <span>Link via {event.platform}</span>
                    </p>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-blue-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg">Entrar na Sala</button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 h-fit sticky top-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-200 mb-6">Políticas Scrum</h3>
          <div className="space-y-6">
            <PolicyItem label="Dailies" value="Máx 15m" />
            <PolicyItem label="Planning" value="2h / semana" />
            <PolicyItem label="Backlog Refinement" value="Terças 14h" />
            <PolicyItem label="Review & Retro" value="Sextas 16h" />
          </div>
          <p className="text-[10px] text-zinc-600 mt-8 font-medium italic border-t border-zinc-900 pt-4 text-center">
            Políticas aplicadas automaticamente pelos Agents PO e Scrum Master
          </p>
        </div>
      </div>
    </div>
  );
}

function PolicyItem({ label, value }) {
  return (
    <div className="flex justify-between items-end border-b border-zinc-900 pb-2">
      <span className="text-xs font-bold text-zinc-600 uppercase tracking-tighter">{label}</span>
      <span className="text-sm font-bold text-blue-400 font-mono">{value}</span>
    </div>
  );
}

function PipelineView({ state, onDeploySuccess, onDeployFail, onRollback }) {
  const [view, setView] = useState('dashboard'); // dashboard, creator

  const triggerDriftCheck = () => {
    alert("Iniciando Drift Treatment... Consultando ArgoCD...");
  };

  if (view === 'creator') return <PipelineCreatorView onBack={() => setView('dashboard')} />;

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tight">GitOps & CI/CD Hub</h2>
          <p className="text-zinc-500 font-medium">Provisionamento Declarativo e Monitoramento Conversacional</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setView('creator')}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2 shadow-lg shadow-blue-500/20"
          >
            <Wand2 size={18} />
            <span>Novo Pipeline via IA</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Templates Section */}
        <div className="space-y-6">
          <div className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6 flex items-center space-x-2">
              <Zap size={16} className="text-yellow-500" />
              <span>Templates CI (Build)</span>
            </h3>
            <div className="space-y-4">
              {ciTemplates.map(t => (
                <div key={t.id} className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-zinc-100 group-hover:text-blue-400">{t.name}</span>
                    <span className="text-[8px] bg-zinc-800 px-1 py-0.5 rounded uppercase text-zinc-500 font-bold tracking-tighter">Verified</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 leading-tight">{t.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6 flex items-center space-x-2">
              <Repeat size={16} className="text-green-500" />
              <span>Templates CD (Deploy)</span>
            </h3>
            <div className="space-y-4">
              {cdTemplates.map(t => (
                <div key={t.id} className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-zinc-100 group-hover:text-blue-400">{t.name}</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 leading-tight">{t.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Monitoring */}
        <div className="col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-lg font-bold">payments-api: active-pipeline</h3>
            <div className="flex space-x-2">
              <button onClick={onDeploySuccess} className="bg-zinc-800 hover:bg-zinc-700 text-[10px] px-3 py-1 rounded-lg border border-zinc-700 font-bold uppercase">Simulate Success</button>
              <button onClick={onDeployFail} className="bg-zinc-800 hover:bg-zinc-700 text-[10px] px-3 py-1 rounded-lg border border-zinc-700 font-bold uppercase text-red-400">Simulate Fail</button>
            </div>
          </div>

          <div className="bg-zinc-900/50 p-10 rounded-3xl border border-zinc-800 flex items-center justify-between relative shadow-inner">
            <PipelineStage icon={<Cpu />} label="Build IA" status={state === 'building' ? 'active' : 'success'} />
            <Connector />
            <PipelineStage icon={<ShieldCheck />} label="QIC Analysis" status={state === 'building' ? 'pending' : 'success'} />
            <Connector />
            <PipelineStage icon={<Github />} label="GitOps Sync" status={state === 'idle' ? 'pending' : (state === 'building' ? 'pending' : 'success')} />
            <Connector />
            <PipelineStage icon={<BarChart3 />} label="Deploy Prod" status={state === 'building' ? 'pending' : (state === 'failed' ? 'error' : (state === 'success' ? 'success' : 'pending'))} />
          </div>

          {state === 'success' && (
            <div className="bg-green-500/10 border border-green-500/20 p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-start space-x-4">
                <CheckCircle2 className="text-green-500 mt-1" size={24} />
                <div className="flex-1">
                  <h4 className="text-green-500 font-bold text-lg">Deploy Saudável (ArgoCD Sync Ok)</h4>
                  <p className="text-zinc-400 text-sm mt-1">Nenhum drift detectado. Ambiente estável em 14 clusters.</p>
                </div>
                <button onClick={triggerDriftCheck} className="text-[10px] font-bold uppercase bg-zinc-900 px-3 py-2 rounded-lg border border-zinc-800 hover:text-blue-400 transition-colors">Check Drift Now</button>
              </div>
            </div>
          )}

          {state === 'failed' && (
            <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl">
              <div className="flex items-start space-x-4">
                <XCircle className="text-red-500 mt-1" size={24} />
                <div className="flex-1">
                  <h4 className="text-red-500 font-bold text-lg">Drift Detectado Pós-Deploy</h4>
                  <p className="text-zinc-400 text-sm mt-1">Inconsistência identificada via ArgoCD. Auto-remediação sugerida.</p>
                  <button onClick={onRollback} className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-all font-bold">
                    <RotateCcw size={18} />
                    <span>Auto-Rollback Conversacional</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PipelineCreatorView({ onBack }) {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Olá! Sou o Núcleo de Intenção Cognitiva. Como posso ajudar com seu novo pipeline?' }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsProcessing(true);

    setTimeout(() => {
      let response = '';
      if (userMsg.toLowerCase().includes('alpha')) {
        response = '🚀 **Projeto "Alpha" Detectado.** \n\n' +
          '• **Stack:** Node.js v20 (npm)\n' +
          '• **Ação:** Configurando pipeline de testes (Jest) e linting (ESLint).\n' +
          '• **Infra:** Criando conector com Amazon ECR (us-east-1) e Service Account no EKS.\n' +
          '• **Resultado:** Primeiro artefato versionado gerado: `v1.0.0-build.1`.\n\n' +
          'Sua esteira está **ativa** e rodando sem arquivos YAML manuais.';
      } else {
        response = 'Identificado: Repositório "payments-api". Stack: Java Microservice. Selecionando template EKS Blue/Green... Iniciando provisionamento via ArgoCD.';
      }

      setMessages(prev => [...prev, { role: 'bot', text: response }]);
      setIsProcessing(false);
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto h-[70vh] flex flex-col bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950/50">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-600 rounded-xl"><Wand2 size={20} className="text-white" /></div>
          <div>
            <h3 className="font-bold text-zinc-100">Criação Conversacional (Zero-YAML)</h3>
            <p className="text-xs text-zinc-500">Intenção declarada via linguagem natural</p>
          </div>
        </div>
        <button onClick={onBack} className="text-xs text-zinc-500 hover:text-white font-bold uppercase tracking-widest">Sair</button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl flex space-x-3 ${m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-zinc-800 text-zinc-200 rounded-tl-none border border-zinc-700'}`}>
              {m.role === 'bot' && <Bot size={18} className="mt-1 text-blue-400 shrink-0" />}
              <p className="text-sm leading-relaxed">{m.text}</p>
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-zinc-800 p-4 rounded-2xl rounded-tl-none border border-zinc-700 flex items-center space-x-2">
              <Sparkles size={16} className="animate-pulse text-blue-400" />
              <span className="text-xs text-zinc-500 italic font-mono">Realizando Auto-Discovery da Stack...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-zinc-950/50 border-t border-zinc-800">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center px-4 py-3 focus-within:ring-2 ring-blue-500/20 transition-all">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
            placeholder="Ex: 'Quero criar um pipeline de build para o repo core-payments'..."
            className="bg-transparent flex-1 outline-none text-sm text-zinc-200 placeholder:text-zinc-600"
          />
          <button onClick={handleSend} className="p-2 bg-blue-600 rounded-xl text-white hover:bg-blue-500 transition-colors">
            <MessageSquare size={18} />
          </button>
        </div>
        <div className="mt-3 flex space-x-4 justify-center">
          <span className="text-[10px] text-zinc-600 flex items-center space-x-1"><CheckCircle2 size={12} /> <span>Security Policies OK</span></span>
          <span className="text-[10px] text-zinc-600 flex items-center space-x-1"><Zap size={12} /> <span>Smart Cache Enabled</span></span>
        </div>
      </div>
    </div>
  );
}

function QualityView() {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div>
        <h2 className="text-2xl font-bold">Quality Intelligence Center (QIC)</h2>
        <p className="text-zinc-500">Diretrizes de Qualidade e Auditoria Autônoma</p>
      </div>

      {/* Quality Parameters */}
      <div className="grid grid-cols-4 gap-4">
        {qualityParams.map((param, i) => (
          <div key={i} className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-zinc-800 rounded-lg">{param.icon}</div>
              <span className={`text-[10px] font-bold uppercase ${param.importance === 'Critical' ? 'text-red-500' : 'text-blue-500'}`}>{param.importance}</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block">{param.name}</span>
              <span className="text-lg font-bold text-zinc-100">{param.target}</span>
            </div>
          </div>
        ))}
      </div>

      {/* PR Analysis History */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <Bot size={20} className="text-purple-500" />
          <span>Últimas Análises do Agent Quality</span>
        </h3>
        <div className="bg-zinc-900/50 rounded-2xl border border-zinc-800 overflow-hidden text-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Pull Request</th>
                <th className="px-6 py-4 font-medium">Autor</th>
                <th className="px-6 py-4 font-medium">Coverage Δ</th>
                <th className="px-6 py-4 font-medium">Data</th>
                <th className="px-6 py-4 font-medium">Status Agent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {qualityPrs.map((pr) => (
                <tr key={pr.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-zinc-400 font-mono text-xs mr-2">#{pr.id}</span>
                    <span className="font-medium text-zinc-200">{pr.title}</span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400 italic">@{pr.author}</td>
                  <td className="px-6 py-4">
                    <span className={pr.coverage.startsWith('+') ? 'text-green-500' : (pr.coverage.startsWith('-') ? 'text-red-500' : 'text-zinc-500')}>
                      {pr.coverage}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-500">{pr.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {pr.status === 'Approved' ? (
                        <>
                          <CheckCircle2 size={16} className="text-green-500" />
                          <span className="text-green-500 font-bold text-[10px] uppercase">Aprovado</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={16} className="text-red-500" />
                          <span className="text-red-500 font-bold text-[10px] uppercase">Rejeitado</span>
                        </>
                      )}
                    </div>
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

function GithubMockView({ onMerge }) {
  return (
    <div className="max-w-4xl mx-auto bg-[#0d1117] rounded-xl border border-[#30363d] overflow-hidden text-[#c9d1d9] font-sans">
      <div className="p-4 bg-[#161b22] border-b border-[#30363d] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Github size={20} />
          <span className="font-semibold">cognitops / payments-api</span>
        </div>
        <span className="text-xs text-[#8b949e]">Pull Request #442</span>
      </div>
      <div className="p-8">
        <h2 className="text-2xl font-semibold mb-2 text-white">feat: implementação de novo gateway de pagamentos</h2>
        <div className="flex items-center space-x-2 mb-8">
          <span className="bg-[#238636] text-white px-3 py-1 rounded-full text-xs font-bold">Open</span>
          <span className="text-[#8b949e] text-sm"><strong>ai-agent-po</strong> quer fazer merge de 3 commits em <strong>main</strong></span>
        </div>

        <div className="space-y-4 border-t border-[#30363d] pt-8">
          <div className="flex items-center justify-between p-4 bg-[#161b22] rounded-lg border border-[#30363d]">
            <div className="flex items-center space-x-3">
              <CheckCircle2 size={20} className="text-[#238636]" />
              <span className="font-medium">Cognitops Studio / Build & Security Check</span>
            </div>
            <span className="text-[#8b949e] text-sm">All checks passed (3m)</span>
          </div>

          <div className="p-6 bg-[#1c2128] rounded-lg border border-[#30363d]">
            <p className="text-sm mb-4">A IA revisou este código e confirmou conformidade com as diretivas do **Quality Intelligence Center**.</p>
            <button
              onClick={onMerge}
              className="bg-[#238636] hover:bg-[#2ea043] text-white px-4 py-2 rounded-lg font-bold transition-colors"
            >
              Merge Pull Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- UI ATOMS ---

function NavItem({ icon, label, active, onClick, disabled }) {
  return (
    <div
      onClick={disabled ? undefined : onClick}
      className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all ${disabled
        ? 'opacity-30 cursor-not-allowed grayscale'
        : 'cursor-pointer'
        } ${active
          ? 'bg-blue-600/10 text-blue-500 border border-blue-500/20'
          : disabled ? 'text-zinc-600' : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
        }`}
    >
      <div className="flex items-center space-x-3">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      {disabled && (
        <span className="text-[8px] font-bold uppercase tracking-tighter bg-zinc-800 text-zinc-500 px-1.5 py-0.5 rounded border border-zinc-700/50">
          Soon
        </span>
      )}
    </div>
  );
}

function MetricCard({ label, value, change, color }) {
  return (
    <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
      <span className="text-xs text-zinc-500 uppercase font-bold tracking-wider">{label}</span>
      <div className="flex items-end justify-between mt-2">
        <span className="text-2xl font-bold font-mono">{value}</span>
        <span className={`text-xs font-bold ${color}`}>{change}</span>
      </div>
    </div>
  );
}

function ActivityItem({ icon, title, text, time }) {
  return (
    <div className="flex space-x-3">
      <div className="mt-1">{icon}</div>
      <div className="flex-1">
        <div className="flex justify-between">
          <span className="text-sm font-bold text-zinc-300">{title}</span>
          <span className="text-[10px] text-zinc-600">{time}</span>
        </div>
        <p className="text-xs text-zinc-500 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function PipelineStage({ icon, label, status }) {
  const statusColors = {
    success: 'bg-green-500/20 text-green-500 border-green-500/40',
    active: 'bg-blue-500/20 text-blue-500 border-blue-500/40 animate-pulse ring-4 ring-blue-500/10',
    error: 'bg-red-500/20 text-red-500 border-red-500/40 animate-bounce',
    pending: 'bg-zinc-800 text-zinc-600 border-zinc-700'
  };

  return (
    <div className="flex flex-col items-center space-y-3 z-10">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 ${statusColors[status]}`}>
        {icon}
      </div>
      <span className={`text-xs font-bold uppercase tracking-tighter ${status === 'pending' ? 'text-zinc-700' : 'text-zinc-300'}`}>{label}</span>
    </div>
  );
}

function Connector() {
  return <div className="h-[2px] flex-1 bg-zinc-800 mx-2" />;
}