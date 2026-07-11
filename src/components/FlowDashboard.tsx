import React from 'react';
import { 
  Play, Plus, Zap, AlertTriangle, CheckCircle, Activity, 
  ArrowRight, Sparkles, MessageSquare, Facebook, Video, Share2, HelpCircle 
} from 'lucide-react';
import { Flow, ExecutionHistory } from '../types';

interface FlowDashboardProps {
  flows: Flow[];
  onSelectFlow: (flowId: string) => void;
  onCreateFlow: (templateType?: 'webhook_line' | 'fb_writer' | 'tiktok_script') => void;
  history: ExecutionHistory[];
}

export const FlowDashboard: React.FC<FlowDashboardProps> = ({ 
  flows, 
  onSelectFlow, 
  onCreateFlow,
  history 
}) => {
  // Statistics
  const totalFlows = flows.length;
  const activeFlows = flows.filter(f => f.isActive).length;
  const totalRuns = history.length;
  const successfulRuns = history.filter(h => h.status === 'success').length;
  const successRate = totalRuns > 0 ? Math.round((successfulRuns / totalRuns) * 100) : 100;

  return (
    <div className="space-y-8 font-sans text-slate-100">
      {/* Hero Welcome banner */}
      <div className="relative bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 rounded-2xl border border-indigo-500/20 p-6 md:p-8 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-10 w-60 h-60 bg-emerald-500/5 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold border border-indigo-500/30">
            <Sparkles size={12} className="animate-pulse" />
            <span>AI-Powered Workflows</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
            ระบบจัดการ <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">AutoFlow</span> อัจฉริยะ
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            เชื่อมต่อ LINE Notify, โพสต์ Facebook และสคริปต์วิดีโอ TikTok อัตโนมัติด้วยพลังของ Gemini AI 
            ช่วยประหยัดเวลาและลดงานซ้ำซ้อนของคุณในไม่กี่คลิก
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => onCreateFlow()}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/30"
            >
              <Plus size={16} />
              <span>สร้าง Workflow เปล่า</span>
            </button>
            <a
              href="#templates"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm px-5 py-2.5 rounded-xl border border-slate-700 transition"
            >
              <Zap size={15} />
              <span>ใช้แม่แบบแนะนำ</span>
            </a>
          </div>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
          <div className="space-y-1.5">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">เวิร์กโฟลว์ทั้งหมด</span>
            <p className="text-2xl font-bold text-white">{totalFlows} รายการ</p>
          </div>
          <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400">
            <Activity size={20} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
          <div className="space-y-1.5">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">เปิดใช้งานอยู่</span>
            <p className="text-2xl font-bold text-emerald-400">
              {activeFlows} <span className="text-sm font-normal text-slate-400">/ {totalFlows}</span>
            </p>
          </div>
          <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
            <CheckCircle size={20} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
          <div className="space-y-1.5">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">ทำงานทั้งหมด</span>
            <p className="text-2xl font-bold text-white">{totalRuns} ครั้ง</p>
          </div>
          <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400">
            <Play size={18} className="fill-current" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
          <div className="space-y-1.5">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">ความสำเร็จ</span>
            <p className="text-2xl font-bold text-cyan-400">{successRate}%</p>
          </div>
          <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400">
            <Zap size={18} />
          </div>
        </div>
      </div>

      {/* Templates Section */}
      <div id="templates" className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-400" />
              <span>แม่แบบด่วน (AutoFlow Templates)</span>
            </h2>
            <p className="text-slate-400 text-xs">เลือกแม่แบบที่ผ่านการตั้งค่าแล้วเพื่อเริ่มต้นอย่างรวดเร็ว</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Template 1: Line Alert */}
          <div className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-5 shadow-xl transition flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#39b54a]/10 text-[#39b54a] flex items-center justify-center border border-[#39b54a]/20">
                <MessageSquare size={20} />
              </div>
              <div>
                <h3 className="text-white font-bold text-base group-hover:text-indigo-400 transition">Webhook to LINE Notify + AI</h3>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  รับข้อมูลแจ้งเตือนจากระบบอื่นๆ เช่น Server ดาวน์, มีออร์เดอร์ใหม่ ส่งให้ Gemini สรุปกระชับแล้วยิงเข้าแชท LINE ทันที
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-800 flex justify-between items-center">
              <span className="text-[10px] bg-[#39b54a]/15 text-[#39b54a] px-2 py-0.5 rounded-md font-semibold border border-[#39b54a]/10">LINE Alert</span>
              <button 
                onClick={() => onCreateFlow('webhook_line')}
                className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-semibold text-xs active:scale-95 transition"
              >
                <span>เปิดใช้งานคัดลอก</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          {/* Template 2: FB Post writer */}
          <div className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-5 shadow-xl transition flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600/10 text-blue-500 flex items-center justify-center border border-blue-500/20">
                <Facebook size={20} />
              </div>
              <div>
                <h3 className="text-white font-bold text-base group-hover:text-indigo-400 transition">AI Facebook Post Assistant</h3>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  ระบบวางแผนโพสต์ Facebook ประจำวัน สั่งงานให้ Gemini ค้นหาไอเดียและเขียนแฮชแท็ก จากนั้นเตรียมพร้อมโพสต์เพจอัตโนมัติ
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-800 flex justify-between items-center">
              <span className="text-[10px] bg-blue-500/15 text-blue-400 px-2 py-0.5 rounded-md font-semibold border border-blue-500/10">FB Auto-Post</span>
              <button 
                onClick={() => onCreateFlow('fb_writer')}
                className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-semibold text-xs active:scale-95 transition"
              >
                <span>เปิดใช้งานคัดลอก</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          {/* Template 3: TikTok script */}
          <div className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-5 shadow-xl transition flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-pink-600/10 text-pink-500 flex items-center justify-center border border-pink-500/20">
                <Video size={20} />
              </div>
              <div>
                <h3 className="text-white font-bold text-base group-hover:text-indigo-400 transition">TikTok Script & Line Reminder</h3>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  ร่างสคริปต์วิดีโอสั้นลง TikTok และแคปชั่นโดนใจด้วย AI ประจำสัปดาห์ พร้อมจัดส่งสคริปต์ให้คุณตรวจดูผ่าน LINE Notify ทันที
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-800 flex justify-between items-center">
              <span className="text-[10px] bg-pink-500/15 text-pink-400 px-2 py-0.5 rounded-md font-semibold border border-pink-500/10">TikTok Writer</span>
              <button 
                onClick={() => onCreateFlow('tiktok_script')}
                className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-semibold text-xs active:scale-95 transition"
              >
                <span>เปิดใช้งานคัดลอก</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Flow List */}
      <div className="space-y-4 pt-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white">เวิร์กโฟลว์ของคุณทั้งหมด ({flows.length})</h2>
            <p className="text-slate-400 text-xs">คลิกที่เวิร์กโฟลว์เพื่อเข้าไปแก้ไข ตั้งค่า หรือทดสอบรันระบบ</p>
          </div>
          <button
            onClick={() => onCreateFlow()}
            className="flex items-center gap-1.5 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 px-3 py-1.5 rounded-lg text-xs font-semibold transition active:scale-95"
          >
            <Plus size={14} />
            <span>สร้างใหม่</span>
          </button>
        </div>

        {flows.length === 0 ? (
          <div className="text-center py-12 bg-slate-900 border border-slate-800 border-dashed rounded-xl space-y-3">
            <AlertTriangle className="mx-auto text-amber-500" size={32} />
            <h3 className="text-white font-bold text-sm">ยังไม่มีเวิร์กโฟลว์</h3>
            <p className="text-slate-400 text-xs max-w-sm mx-auto">
              สร้างเวิร์กโฟลว์แรกของคุณโดยเลือกแม่แบบด่วนด้านบน หรือกดปุ่ม "สร้างเวิร์กโฟลว์เปล่า"
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {flows.map(flow => {
              const latestHist = history.filter(h => h.flowId === flow.id)[0];
              
              return (
                <div 
                  key={flow.id}
                  onClick={() => onSelectFlow(flow.id)}
                  className="bg-slate-900 border border-slate-800 hover:border-indigo-500/40 p-5 rounded-xl shadow-lg cursor-pointer transition-all flex flex-col justify-between hover:scale-[1.01]"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="text-white font-bold text-sm line-clamp-1">{flow.name}</h3>
                        <p className="text-slate-400 text-xs line-clamp-2 mt-1 leading-relaxed">
                          {flow.description || 'ไม่มีคำอธิบายเวิร์กโฟลว์'}
                        </p>
                      </div>
                      
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${
                        flow.isActive 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}>
                        {flow.isActive ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                      </span>
                    </div>

                    {/* Nodes visual flow summary badges */}
                    <div className="flex items-center flex-wrap gap-1.5 text-[10px] text-slate-400 pt-1">
                      <span className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-md font-semibold">
                        ⚡ {flow.trigger.type === 'webhook' ? 'Webhook' : flow.trigger.type === 'scheduler' ? 'Scheduler' : flow.trigger.type === 'trend_alert' ? 'Trend Alert' : 'Manual'}
                      </span>
                      <ArrowRight size={10} className="text-slate-600" />
                      {flow.actions.map((act, i) => (
                        <React.Fragment key={act.id}>
                          <span className="bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded-md font-mono">
                            {act.type === 'gemini_ai' ? '🧠 Gemini' : act.type === 'line_notify' ? '💬 LINE' : act.type === 'facebook_post' ? '🔵 Facebook' : act.type === 'tiktok_post' ? '🎵 TikTok' : act.type === 'notebook_research' ? '🔎 NotebookLM' : act.type === 'video_generation' ? '🎬 AI Video' : '🌐 Webhook'}
                          </span>
                          {i < flow.actions.length - 1 && <ArrowRight size={10} className="text-slate-600" />}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Footer status */}
                  <div className="pt-3 mt-3 border-t border-slate-800/80 flex justify-between items-center text-[10px] text-slate-400">
                    <span>สร้างเมื่อ {new Date(flow.createdAt).toLocaleDateString('th-TH')}</span>
                    {latestHist ? (
                      <span className="flex items-center gap-1 text-slate-300">
                        ล่าสุด: 
                        <span className={latestHist.status === 'success' ? 'text-emerald-400' : 'text-rose-400'}>
                          ● {latestHist.status === 'success' ? 'สำเร็จ' : 'ล้มเหลว'}
                        </span>
                        ({new Date(latestHist.timestamp).toLocaleTimeString('th-TH')})
                      </span>
                    ) : (
                      <span>ยังไม่มีประวัติการรัน</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
