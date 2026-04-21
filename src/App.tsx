import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, Shield, Briefcase, GraduationCap, Zap, Activity, Radio, Cpu } from 'lucide-react';
import { cn } from './lib/utils';
import { GoogleGenAI } from '@google/genai';

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

// --- Data for Chart ---
const chartData = [
  { time: '00:00', yield: 1.2 },
  { time: '04:00', yield: 1.5 },
  { time: '08:00', yield: 1.3 },
  { time: '12:00', yield: 1.9 },
  { time: '16:00', yield: 1.7 },
  { time: '20:00', yield: 2.1 },
  { time: '24:00', yield: 1.8 },
];

const YieldChart = () => (
  <div className="h-64 w-full">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
        <XAxis 
          dataKey="time" 
          stroke="#71717A" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false} 
          tick={{ fill: '#71717A' }}
        />
        <YAxis 
          stroke="#71717A" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false} 
          tick={{ fill: '#71717A' }}
        />
        <Tooltip 
          contentStyle={{ backgroundColor: '#141416', border: '1px solid #27272A', borderRadius: '0px' }}
          itemStyle={{ color: '#39FF14', fontSize: '10px', textTransform: 'uppercase' }}
          labelStyle={{ color: '#71717A', fontSize: '10px', marginBottom: '4px' }}
        />
        <Area 
          type="monotone" 
          dataKey="yield" 
          stroke="#39FF14" 
          fillOpacity={1} 
          fill="url(#colorYield)" 
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

// --- Sub-components ---

const DomainCard = ({ 
  title, 
  status, 
  icon: Icon, 
  active, 
  onClick 
}: { 
  title: string; 
  status: string; 
  icon: any; 
  active?: boolean; 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full text-left p-4 hardware-border transition-all duration-200 group relative overflow-hidden",
      active ? "bg-fortress-card border-fortress-accent" : "hover:bg-fortress-card/50"
    )}
  >
    <div className="flex items-center gap-3 relative z-10">
      <div className={cn(
        "p-2 rounded-sm",
        active ? "bg-fortress-accent text-black" : "bg-fortress-line text-fortress-muted group-hover:text-fortress-accent"
      )}>
        <Icon size={18} />
      </div>
      <div>
        <h3 className={cn("text-xs font-bold uppercase tracking-widest", active ? "text-fortress-accent" : "text-gray-400")}>
          {title}
        </h3>
        <p className="text-[10px] text-fortress-muted uppercase mt-0.5">
          {status}
        </p>
      </div>
    </div>
    {active && <motion.div layoutId="active-domain" className="absolute left-0 top-0 bottom-0 w-1 bg-fortress-accent" />}
  </button>
);

const MetricBox = ({ label, value, trend, unit }: { label: string; value: string | number; trend?: string; unit?: string }) => (
  <div className="p-3 bg-fortress-card/50 hardware-border border-dashed border-gray-800">
    <div className="text-[9px] uppercase text-fortress-muted mb-1 tracking-tighter">{label}</div>
    <div className="flex items-baseline gap-1">
      <span className="text-lg font-bold tabular-nums text-gray-200">{value}</span>
      {unit && <span className="text-[10px] text-fortress-muted uppercase">{unit}</span>}
    </div>
    {trend && (
      <div className={cn("text-[8px] uppercase mt-1", trend === 'up' ? "text-fortress-accent" : "text-red-500")}>
        {trend === 'up' ? '▲ POSITIVE_YIELD' : '▼ ATTRITION_DETECTED'}
      </div>
    )}
  </div>
);

// --- Main App ---

export default function App() {
  const [activeDomain, setActiveDomain] = React.useState<'yield' | 'trade' | 'security'>('yield');
  const [terminalOutput, setTerminalOutput] = React.useState<string[]>([
    "FORTRESS_OS [v1.0.4-LOCKED] // PREPARED_BY: R_MARTIN_CEO",
    "PHASE_1: LEAN_PROTOTYPING // AI_STUDIO_INTEGRATION",
    "INTEL_ORCHESTRATOR: GEMINI_1.5_FLASH_LOADED",
    "MEM_ALLOC: 4GB_RESTRICTED (N4500_EMULATION)",
    "RESOURCES: MELT_PROTOCOL_STABLE",
    "READY_FOR_VISION_UNIFICATION..."
  ]);
  const [input, setInput] = React.useState("");
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const cmd = input.trim();
    setTerminalOutput(prev => [...prev, `> ${cmd}`]);
    setInput("");
    setIsProcessing(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are the FortressOS Intelligence Orchestrator. 
Context: A resource-optimized operational environment for Ron Martin (CEO).
Current Domains: 
1. Market Yield (Global Resource Distribution).
2. Sim-to-Lab Education (VR/Physical Lab Ratio tracking).
3. Security/VRP Auditing (Network perimeter).

The user command is: "${cmd}"

Respond in a concise, technical, terminal-style format. Max 3 short lines. Use technical jargon like MELT, yield-mapped, token-density, etc.`,
      });

      const aiText = response.text || "SYSTEM_ERROR: AI_TIMEOUT";
      setTerminalOutput(prev => [...prev.slice(-10), ...aiText.split('\n')]);
    } catch (err) {
      setTerminalOutput(prev => [...prev, "ERROR: ORCHESTRATOR_UNREACHABLE"]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="h-screen flex flex-col relative overflow-hidden bg-fortress-bg select-none">
      {/* Visual background elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #39FF14 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>
      <div className="scanline" />

      {/* Top Navigation / Header */}
      <header className="h-14 border-b border-fortress-line flex items-center justify-between px-6 bg-fortress-card/80 backdrop-blur-md relative z-20">
        <div className="flex items-center gap-4">
          <div className="bg-fortress-accent p-1.5 rounded-xs">
            <Shield size={20} className="text-black" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-gray-100">FORTRESS_OS</h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-fortress-accent animate-pulse" />
              <span className="text-[9px] text-fortress-muted tracking-widest uppercase">CORE_ACTIVE // CROSTINI_STABLE</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[9px] text-fortress-muted uppercase">Global Yield</span>
              <span className="text-xs font-bold text-fortress-accent">+4.28%</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[9px] text-fortress-muted uppercase">MELT Efficiency</span>
              <span className="text-xs font-bold text-blue-400">98.2%</span>
            </div>
          </div>
          <div className="h-8 w-[1px] bg-fortress-line mx-2" />
          <div className="flex items-center gap-3">
             <Activity size={14} className="text-fortress-muted" />
             <Radio size={14} className="text-fortress-muted" />
             <Cpu size={14} className="text-fortress-accent" />
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r border-fortress-line flex flex-col bg-fortress-card/30">
          <div className="p-4 flex-1 space-y-2">
            <div className="text-[10px] font-bold text-fortress-muted uppercase tracking-[0.2em] mb-4 pl-1">Operational Domains</div>
            
            <DomainCard 
              title="Market Yield" 
              status="Distribution Modelling" 
              icon={Zap} 
              active={activeDomain === 'yield'}
              onClick={() => setActiveDomain('yield')}
            />
            <DomainCard 
              title="Sim-To-Lab" 
              status="Trade Compliance" 
              icon={GraduationCap} 
              active={activeDomain === 'trade'}
              onClick={() => setActiveDomain('trade')}
            />
            <DomainCard 
              title="Security VRP" 
              status="Perimeter Audit" 
              icon={Shield} 
              active={activeDomain === 'security'}
              onClick={() => setActiveDomain('security')}
            />
          </div>

          <div className="p-6 border-t border-fortress-line bg-fortress-card/50">
             <div className="text-xs font-bold uppercase text-gray-400 mb-2">User Profile</div>
             <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-fortress-line flex items-center justify-center border border-fortress-accent/30 lowercase text-[10px]">
                   RM
                </div>
                <div>
                   <div className="text-[11px] font-medium text-gray-200">Ron Martin</div>
                   <div className="text-[9px] text-fortress-accent uppercase font-bold">L7_AUTH</div>
                </div>
             </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          <AnimatePresence mode="wait">
            {activeDomain === 'yield' && (
              <motion.div 
                key="yield"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="max-w-4xl space-y-8"
              >
                <div className="flex justify-between items-end">
                   <div>
                      <h2 className="text-2xl font-bold uppercase tracking-tight text-white italic serif">Global Market Yield</h2>
                      <p className="text-fortress-muted text-xs uppercase mt-1">Modeling resource distribution via MELT algorithms</p>
                   </div>
                   <div className="px-3 py-1 bg-fortress-accent/10 border border-fortress-accent/30 text-[10px] text-fortress-accent uppercase font-bold tracking-tighter">
                      Live Optimization Mode
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                   <MetricBox label="Yield Coefficient" value="1.84X" trend="up" />
                   <MetricBox label="Token Density" value="4.2M" trend="neutral" unit="chars" />
                   <MetricBox label="Market Volatility" value="0.04" trend="down" />
                   <MetricBox label="Active Weights" value="842" unit="nodes" />
                </div>

                <div className="hardware-border p-6 bg-fortress-card/50 min-h-[300px] flex items-center justify-center relative flex-col gap-4">
                  <div className="absolute top-4 left-4 text-[10px] text-fortress-muted uppercase tracking-widest">Yield Chart: Projected distribution</div>
                  <YieldChart />
                  <div className="w-full flex justify-between text-[8px] text-fortress-muted uppercase px-4">
                    <span>Alpha_Sector</span>
                    <span>Beta_Sector</span>
                    <span>Gamma_Sector</span>
                    <span>Delta_Sector</span>
                    <span>Epsilon_Sector</span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeDomain === 'trade' && (
              <motion.div 
                key="trade"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="max-w-4xl space-y-8"
              >
                <div>
                  <h2 className="text-2xl font-bold uppercase tracking-tight text-white italic serif">Sim-To-Lab Education</h2>
                  <p className="text-fortress-muted text-xs uppercase mt-1">TSSA Compliance Tracking & Ratio Analytics</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="hardware-border p-6 space-y-6">
                      <div className="text-xs font-bold uppercase tracking-widest text-fortress-accent mb-4">Ratio Enforcement (2:1)</div>
                      
                      <div className="space-y-4">
                         <div>
                            <div className="flex justify-between text-[10px] uppercase mb-1.5">
                               <span className="text-gray-400">SIMULATION (VR)</span>
                               <span className="text-fortress-accent">128 / 120 HOURS</span>
                            </div>
                            <div className="h-2 bg-fortress-line rounded-full overflow-hidden">
                               <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} className="h-full bg-fortress-accent" />
                            </div>
                         </div>
                         <div>
                            <div className="flex justify-between text-[10px] uppercase mb-1.5">
                               <span className="text-gray-400">PHYSICAL LAB</span>
                               <span className="text-blue-400">42 / 60 HOURS</span>
                            </div>
                            <div className="h-2 bg-fortress-line rounded-full overflow-hidden">
                               <motion.div initial={{ width: 0 }} animate={{ width: '70%' }} className="h-full bg-blue-500" />
                            </div>
                         </div>
                      </div>

                      <div className="p-4 bg-fortress-accent/5 hardware-border border-fortress-accent/20 rounded-xs flex items-start gap-3">
                         < Zap size={16} className="text-fortress-accent mt-1" />
                         <div>
                            <div className="text-[10px] font-bold text-fortress-accent uppercase">Compliance Status: Warning</div>
                            <p className="text-[10px] text-fortress-muted mt-0.5 leading-relaxed">
                               Lab throughput is trailing SIM training. 18 hours additional Lab time required to maintain 2:1 TSSA ratio.
                            </p>
                         </div>
                      </div>
                   </div>

                   <div className="hardware-border p-0 overflow-hidden flex flex-col">
                      <div className="p-4 border-b border-fortress-line bg-fortress-card/50 flex justify-between items-center">
                         <span className="text-[10px] font-bold uppercase text-gray-400">Curriculum Progression</span>
                         <span className="text-[9px] text-fortress-muted">v2.1_CORE</span>
                      </div>
                      <div className="flex-1 p-4 space-y-3">
                         {[
                            { name: "Cold/Hot Heating Fundamentals", progress: 100 },
                            { name: "Cooling Circuit Dynamics", progress: 85 },
                            { name: "TSSA Safety Protocols", progress: 40 },
                            { name: "Advanced VR Diagnostic Lab", progress: 0 },
                         ].map((m, i) => (
                            <div key={i} className="flex items-center gap-4">
                               <div className={cn("h-1.5 w-1.5 rounded-full", m.progress === 100 ? "bg-fortress-accent" : (m.progress > 0 ? "bg-blue-400" : "bg-fortress-line"))} />
                               <div className="flex-1 text-[11px] text-gray-300">{m.name}</div>
                               <div className="text-[10px] text-fortress-muted font-bold tracking-tighter">{m.progress}%</div>
                            </div>
                         ))}
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {activeDomain === 'security' && (
              <motion.div 
                key="security"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="max-w-4xl space-y-8"
              >
                <div>
                  <h2 className="text-2xl font-bold uppercase tracking-tight text-white italic serif">Security & VRP Auditing</h2>
                  <p className="text-fortress-muted text-xs uppercase mt-1">Automated Perimeter Defense & Local Scanning</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="col-span-2 hardware-border bg-fortress-card/30 flex flex-col">
                      <div className="p-4 border-b border-fortress-line flex justify-between items-center">
                         <div className="flex items-center gap-2">
                            <Activity size={12} className="text-fortress-accent" />
                            <span className="text-[10px] font-bold uppercase">Real-Time Scan Log</span>
                         </div>
                         <span className="text-[9px] text-fortress-muted font-mono leading-none">Scanning // 192.168.1.0/24</span>
                      </div>
                      <div className="p-4 font-mono text-[10px] space-y-2 h-[300px] overflow-y-auto">
                        <div className="text-fortress-muted">[09:21:04] INITIALIZING_PERIMETER_PROFILES...</div>
                        <div className="text-gray-300">[09:21:08] SCAN_STARTED: PORT_80, PORT_443, PORT_22</div>
                        <div className="text-fortress-accent">[09:21:12] NODE_DISCOVERED: 192.168.1.14 (IOT_CONTROLLER)</div>
                        <div className="text-gray-300">[09:21:15] VULN_CHECK: SQL_INJECTION_TEST passed</div>
                        <div className="text-fortress-warning">[09:21:20] ADVISORY: LEGACY_SMB detected on 192.168.1.5</div>
                        <div className="text-gray-300">[09:21:24] VRP_SYNCING... Data packets locked</div>
                        <div className="text-fortress-muted">_</div>
                      </div>
                   </div>

                   <div className="space-y-6">
                      <div className="hardware-border p-5 space-y-4 bg-gradient-to-br from-fortress-accent/5 to-transparent">
                         <div className="text-xs font-bold uppercase tracking-widest text-fortress-accent">VRP Status</div>
                         <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-bold tabular-nums">$2,480</span>
                            <span className="text-xs text-fortress-muted">EST_REWARD</span>
                         </div>
                         <div className="space-y-2">
                            <div className="flex justify-between text-[9px] uppercase">
                               <span className="text-fortress-muted">Findings</span>
                               <span className="text-gray-200">12</span>
                            </div>
                            <div className="flex justify-between text-[9px] uppercase">
                               <span className="text-fortress-muted">Assigned</span>
                               <span className="text-gray-200">4</span>
                            </div>
                         </div>
                      </div>

                      <div className="hardware-border p-5 space-y-4">
                         <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Hardening Meta</div>
                         <div className="space-y-3">
                            <div className="flex items-center justify-between">
                               <span className="text-[10px] text-fortress-muted">Crostini Jail</span>
                               <span className="text-[10px] text-fortress-accent font-bold">LOCKED</span>
                            </div>
                            <div className="flex items-center justify-between">
                               <span className="text-[10px] text-fortress-muted">Bash Scaffolding</span>
                               <span className="text-[10px] text-fortress-accent font-bold">ACTIVE</span>
                            </div>
                            <div className="flex items-center justify-between">
                               <span className="text-[10px] text-fortress-muted">MIT License Audit</span>
                               <span className="text-[10px] text-fortress-accent font-bold">PASS</span>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Persistent AI Terminal / Command Center */}
      <footer className="h-48 border-t border-fortress-line bg-[#0E0E0F] flex flex-col relative z-20">
        <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] scrollbar-hide space-y-1">
          {terminalOutput.map((line, i) => (
            <div key={i} className={cn(
              "leading-relaxed",
              line.startsWith('>') ? "text-fortress-accent font-bold" : "text-gray-400"
            )}>
              {line}
            </div>
          ))}
          {isProcessing && <div className="text-fortress-accent animate-pulse italic">PROCESSING_VIA_GEMINI_FLASH_1.5...</div>}
        </div>
        
        <div className="h-12 border-t border-fortress-line bg-black flex items-center px-4 gap-3 focus-within:bg-[#050505] transition-colors">
          <TerminalIcon size={14} className="text-fortress-accent" />
          <form onSubmit={handleCommand} className="flex-1">
            <input 
              type="text" 
              className="w-full bg-transparent border-none outline-none text-xs text-gray-300 font-mono placeholder:text-fortress-muted"
              placeholder="ENTER COMMAND: optimize yield | check compliance | scan perimeter..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isProcessing}
            />
          </form>
          <div className="flex items-center gap-2">
             <div className="text-[9px] font-bold text-fortress-muted uppercase">Intelligence Orchestrator</div>
             <motion.div 
               animate={isProcessing ? { rotate: 360 } : {}}
               transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
             >
                <Zap size={14} className={isProcessing ? "text-fortress-accent" : "text-fortress-line"} />
             </motion.div>
          </div>
        </div>
      </footer>
    </div>
  );
}
