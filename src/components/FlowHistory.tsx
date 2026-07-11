import React, { useState } from 'react';
import { 
  CheckCircle, XCircle, Clock, Search, ArrowRight, Play, AlertTriangle, ChevronDown, ChevronRight 
} from 'lucide-react';
import { ExecutionHistory, Flow } from '../types';

interface FlowHistoryProps {
  history: ExecutionHistory[];
  flows: Flow[];
  onClearHistory?: () => void;
}

export const FlowHistory: React.FC<FlowHistoryProps> = ({ history, flows }) => {
  const [search, setSearch] = useState('');
  const [expandedHistId, setExpandedHistId] = useState<string | null>(null);

  // Map flow names for history
  const getFlowName = (flowId: string) => {
    return flows.find(f => f.id === flowId)?.name || 'เวิร์กโฟลว์ที่ลบแล้ว';
  };

  const filteredHistory = history.filter(h => {
    const flowName = getFlowName(h.flowId).toLowerCase();
    const triggerType = h.triggerType.toLowerCase();
    const status = h.status.toLowerCase();
    const query = search.toLowerCase();
    return flowName.includes(query) || triggerType.includes(query) || status.includes(query);
  });

  const toggleExpand = (id: string) => {
    setExpandedHistId(expandedHistId === id ? null : id);
  };

  return (
    <div className="space-y-6 font-sans text-slate-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">รายงานประวัติการทำงาน (Execution Logs)</h2>
          <p className="text-slate-400 text-xs">ตรวจสอบบันทึกการประมวลผลและการส่งข้อมูลย้อนหลังของเวิร์กโฟลว์</p>
        </div>

        {/* Search filter */}
        <div className="relative max-w-sm w-full">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาตามชื่อเวิร์กโฟลว์..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs focus:border-indigo-500 focus:outline-none placeholder-slate-500 transition"
          />
        </div>
      </div>

      {filteredHistory.length === 0 ? (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
          <Clock className="mx-auto text-slate-500" size={32} />
          <h3 className="text-white font-bold text-sm">ยังไม่มีบันทึกการรัน</h3>
          <p className="text-slate-400 text-xs max-w-sm mx-auto">
            เปิดใช้เวิร์กโฟลว์และยิง Webhook หรือกดปุ่มทดสอบในหน้าแก้ไขเวิร์กโฟลว์เพื่อทดสอบระบบและบันทึกประวัติการทำงานที่นี่
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredHistory.map(hist => {
            const isExpanded = expandedHistId === hist.id;
            const flowName = getFlowName(hist.flowId);

            return (
              <div 
                key={hist.id} 
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md transition-all"
              >
                {/* Header of Item */}
                <div 
                  onClick={() => toggleExpand(hist.id)}
                  className="p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {hist.status === 'success' ? (
                      <CheckCircle size={18} className="text-emerald-400 flex-shrink-0" />
                    ) : hist.status === 'failed' ? (
                      <XCircle size={18} className="text-rose-400 flex-shrink-0" />
                    ) : (
                      <Clock size={18} className="text-indigo-400 flex-shrink-0 animate-spin" />
                    )}

                    <div className="min-w-0">
                      <h4 className="text-white font-semibold text-sm truncate">{flowName}</h4>
                      <p className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                        <span className="font-mono bg-indigo-500/10 text-indigo-300 px-1.5 py-0.5 rounded">
                          ⚡ {hist.triggerType.toUpperCase()}
                        </span>
                        <span>•</span>
                        <span>{new Date(hist.timestamp).toLocaleString('th-TH')}</span>
                        <span>•</span>
                        <span className="font-mono text-slate-500">ID: {hist.id}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      hist.status === 'success' 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : hist.status === 'failed' 
                        ? 'bg-rose-500/10 text-rose-400' 
                        : 'bg-indigo-500/10 text-indigo-400 animate-pulse'
                    }`}>
                      {hist.status === 'success' ? 'สำเร็จ' : hist.status === 'failed' ? 'ล้มเหลว' : 'กำลังรัน'}
                    </span>
                    {isExpanded ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
                  </div>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t border-slate-800 p-5 bg-slate-950/40 space-y-5 text-xs">
                    {/* Trigger Input block */}
                    <div className="space-y-1.5">
                      <span className="text-slate-400 font-semibold tracking-wider uppercase text-[10px]">📥 ข้อมูลเริ่มต้นเวิร์กโฟลว์ (Trigger Input Payload)</span>
                      <pre className="bg-slate-950 border border-slate-900 rounded-lg p-3 font-mono text-[11px] text-indigo-300 overflow-x-auto max-h-40">
                        {JSON.stringify(hist.triggerPayload, null, 2)}
                      </pre>
                    </div>

                    {/* Step-by-Step execution details */}
                    <div className="space-y-3">
                      <span className="text-slate-400 font-semibold tracking-wider uppercase text-[10px]">⚙️ รายละเอียดความคืบหน้าของขั้นตอน (Action Step Execution Logs)</span>
                      <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                        {hist.steps.map((step, idx) => (
                          <div key={step.nodeId} className="flex gap-4 relative">
                            {/* Dot indicator */}
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 text-[10px] font-bold border flex-shrink-0 ${
                              step.status === 'success'
                                ? 'bg-emerald-950 text-emerald-400 border-emerald-500/30'
                                : 'bg-rose-950 text-rose-400 border-rose-500/30'
                            }`}>
                              {idx + 1}
                            </div>

                            {/* Content card */}
                            <div className="flex-1 bg-slate-900 border border-slate-800/80 rounded-lg p-4 space-y-2.5">
                              <div className="flex justify-between items-center gap-4">
                                <h5 className="text-white font-bold text-xs">{step.nodeName}</h5>
                                <span className={`text-[9px] font-semibold px-2 py-0.5 rounded ${
                                  step.status === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                                }`}>
                                  {step.status === 'success' ? 'เสร็จสมบูรณ์' : 'ข้อผิดพลาด'}
                                </span>
                              </div>

                              <div className="text-[10px] text-slate-400 flex items-center gap-1.5 font-mono">
                                <span>ประเภท: {step.nodeType.toUpperCase()}</span>
                                <span>•</span>
                                <span>ID: {step.nodeId}</span>
                              </div>

                              {/* Outputs or errors of step */}
                              {step.status === 'success' ? (
                                <div className="space-y-1">
                                  <span className="text-slate-500 text-[9px] uppercase font-bold">ผลลัพธ์ของขั้นตอน (Output):</span>
                                  <pre className="bg-slate-950/80 border border-slate-900 rounded p-2.5 font-mono text-[11px] text-emerald-400 overflow-x-auto max-h-52 whitespace-pre-wrap">
                                    {step.nodeType === 'gemini_ai' 
                                      ? step.output.text 
                                      : JSON.stringify(step.output, null, 2)}
                                  </pre>
                                </div>
                              ) : (
                                <div className="space-y-1 bg-rose-500/5 border border-rose-500/10 rounded p-2.5">
                                  <span className="text-rose-400 text-[9px] uppercase font-bold flex items-center gap-1">
                                    <AlertTriangle size={10} />
                                    <span>เหตุผลการล้มเหลว (Error detail):</span>
                                  </span>
                                  <p className="text-rose-300 font-mono text-[10px] mt-0.5 whitespace-pre-wrap leading-relaxed">
                                    {step.error || 'ไม่มีรายละเอียดเพิ่มเติม'}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Overall Flow Error message if applicable */}
                    {hist.errorMessage && (
                      <div className="bg-rose-950/20 border border-rose-500/20 p-3 rounded-lg text-rose-400 flex items-start gap-2.5">
                        <AlertTriangle className="flex-shrink-0 mt-0.5" size={16} />
                        <div>
                          <p className="font-bold">ข้อมูลแจ้งข้อขัดข้องของเวิร์กโฟลว์:</p>
                          <p className="text-[11px] mt-0.5 leading-relaxed text-rose-300">{hist.errorMessage}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
