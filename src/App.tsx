import { useState, useEffect } from 'react';
import { 
  Zap, Activity, Terminal, Sparkles, LogOut, CheckCircle, 
  Trash2, Plus, ArrowRight, Loader2, RefreshCw, Users, Calendar, BarChart2
} from 'lucide-react';
import { Flow, ExecutionHistory } from './types';
import { FlowDashboard } from './components/FlowDashboard';
import { FlowEditor } from './components/FlowEditor';
import { FlowHistory } from './components/FlowHistory';
import { WebhookGuide } from './components/WebhookGuide';
import { AccountsManager } from './components/AccountsManager';
import { SocialCalendar } from './components/SocialCalendar';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';

export default function App() {
  const [flows, setFlows] = useState<Flow[]>([]);
  const [history, setHistory] = useState<ExecutionHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'calendar' | 'analytics' | 'history' | 'guide' | 'accounts'>('dashboard');
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(null);

  // Fetch all flows and compute consolidated history log list sorted by date
  const fetchFlows = async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);
      const res = await fetch('/api/flows');
      if (!res.ok) throw new Error('Failed to fetch flows');
      const data: Flow[] = await res.json();
      setFlows(data);

      // Consolidate history from all flows and sort by timestamp descending
      const allHist: ExecutionHistory[] = [];
      data.forEach(flow => {
        if (flow.history) {
          allHist.push(...flow.history);
        }
      });
      allHist.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setHistory(allHist);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlows(true);
  }, []);

  const handleCreateFlow = async (templateType?: 'webhook_line' | 'fb_writer' | 'tiktok_script') => {
    let payload: Partial<Flow> = {};

    if (templateType === 'webhook_line') {
      payload = {
        name: 'LINE Alert แปลสรุปข่าวสารจาก Webhook ด้วย AI',
        description: 'รับข้อความใดๆ จาก Webhook ย่อย แล้วส่งสรุปสั้นด้วย AI แปลงเป็นภาษาไทย เข้า Line Notify ทันที',
        trigger: {
          id: 'trig-' + Math.random().toString(36).substring(2, 7),
          name: 'รับข้อมูลผ่าน Webhook',
          type: 'webhook',
          config: {
            samplePayload: '{\n  "title": "ข่าวไอทีเร่งด่วน",\n  "details": "Google releases Gemini 3.5 Flash featuring lightweight reasoning capabilities"\n}'
          }
        },
        actions: [
          {
            id: 'act-gem',
            name: '🧠 Gemini AI สรุปข่าว',
            type: 'gemini_ai',
            config: {
              systemInstruction: 'คุณคือ AI ถอดคำสรุปข่าวสั้น คอยแชร์คำตอบเป็นภาษาไทย ไม่เกิน 2 ประโยค กระชับ เข้าใจง่าย',
              prompt: 'ช่วยแปลสรุปข่าวนี้เป็นไทย:\nหัวข้อ: {{trigger.data.title}}\nรายละเอียด: {{trigger.data.details}}'
            }
          },
          {
            id: 'act-line',
            name: '💬 แจ้งข่าวเข้า LINE Notify',
            type: 'line_notify',
            config: {
              lineToken: '',
              messageTemplate: '📰 อัปเดตข่าวใหม่ประจำวันนี้:\n\n{{gemini.response}}'
            }
          }
        ]
      };
    } else if (templateType === 'fb_writer') {
      payload = {
        name: 'โพสต์ความรู้รอบตัวลง Facebook รายวันด้วย AI',
        description: 'แต่งเขียนแคปชั่นไอเดียและแรงบันดาลใจด้วย Gemini AI แล้วจัดเตรียมโพสต์ลง Facebook Page อัตโนมัติ',
        trigger: {
          id: 'trig-' + Math.random().toString(36).substring(2, 7),
          name: 'Scheduler สั่งการรายวัน',
          type: 'scheduler',
          config: { interval: '1d' }
        },
        actions: [
          {
            id: 'act-gem',
            name: '🧠 Gemini แต่งข้อคิดดีๆ',
            type: 'gemini_ai',
            config: {
              systemInstruction: 'คุณคือครีเอเตอร์สายพัฒนาตนเอง ชอบโพสต์แนะข้อคิดสั้นๆ คมๆ น่าคิด สนุก มีแฮชแท็กสร้างพลังใจ',
              prompt: 'ช่วยแต่งข้อความสั้นโพสต์เช้าวันนี้ เรื่องความสำคัญของการก้าวออกจาก comfort zone วันละนิด'
            }
          },
          {
            id: 'act-fb',
            name: '📷 โพสต์เพจ Facebook',
            type: 'facebook_post',
            config: {
              pageId: '123456789',
              postTemplate: '🌱 Morning Inspiration:\n\n{{gemini.response}}'
            }
          }
        ]
      };
    } else if (templateType === 'tiktok_script') {
      payload = {
        name: 'จัดสคริปต์สั้น TikTok แนะนำ AI ยอดฮิต',
        description: 'ใช้ Gemini ช่วยเขียนสคริปต์แนวพูดแบ่งตอนลงวิดีโอ TikTok และแจ้งเตือนบทพูดเข้า LINE เพื่ออัดคลิป',
        trigger: {
          id: 'trig-' + Math.random().toString(36).substring(2, 7),
          name: 'เริ่มงานด้วยตัวเอง',
          type: 'manual',
          config: {}
        },
        actions: [
          {
            id: 'act-gem',
            name: '🧠 Gemini ร่างบท TikTok',
            type: 'gemini_ai',
            config: {
              systemInstruction: 'คุณคือผู้กำกับคลิปสั้น เขียนสคริปต์พูด 30 วินาที ดึงคนดูให้อยู่ เขียนแบ่งบทพูดให้ชัดเจนน่าตื่นเต้น',
              prompt: 'แต่งสคริปต์วิดีโอสั้นลง TikTok เรื่อง 3 ประโยชน์ของการเขียน AI Workflow ในปีนี้'
            }
          },
          {
            id: 'act-tt',
            name: '🎵 ร่างวิดีโอสคริปต์ TikTok',
            type: 'tiktok_post',
            config: {
              tiktokVideoTitle: 'สร้าง AI Workflow ง่ายๆ ใน 1 นาที',
              tiktokDescription: '{{gemini.response}}'
            }
          },
          {
            id: 'act-line',
            name: '💬 แจ้งสคริปต์สั้นเข้า LINE เพื่ออัดคลิป',
            type: 'line_notify',
            config: {
              lineToken: '',
              messageTemplate: '🎬 สคริปต์พากย์คลิปพร้อมแล้วสำหรับการบันทึกเสียง:\n\n{{gemini.response}}'
            }
          }
        ]
      };
    }

    try {
      const res = await fetch('/api/flows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Failed to create flow');
      const newFlow: Flow = await res.json();
      await fetchFlows();
      setSelectedFlowId(newFlow.id); // Open editor immediately
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveFlow = async (updatedFlow: Flow) => {
    try {
      const res = await fetch(`/api/flows/${updatedFlow.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFlow)
      });
      if (!res.ok) throw new Error('Failed to save flow');
      await fetchFlows();
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleDeleteFlow = async (flowId: string) => {
    if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการลบเวิร์กโฟลว์นี้?')) return;
    try {
      const res = await fetch(`/api/flows/${flowId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete flow');
      await fetchFlows();
      setSelectedFlowId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleTriggerFlow = async (flowId: string, payload: Record<string, any>) => {
    try {
      const res = await fetch(`/api/flows/${flowId}/trigger`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payload })
      });
      if (!res.ok) throw new Error('Trigger run failed');
      const data = await res.json();
      // Reload flows to fetch updated histories
      await fetchFlows();
      return data;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const selectedFlow = flows.find(f => f.id === selectedFlowId);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Upper Navigation Header bar */}
      <header className="bg-slate-900/80 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Logo brand */}
          <div 
            onClick={() => { setSelectedFlowId(null); setActiveTab('dashboard'); }}
            className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 active:scale-95 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Zap size={18} className="fill-current" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-white block">AutoFlow</span>
              <span className="text-[10px] text-slate-400 font-medium block">AI Automation Workspace</span>
            </div>
          </div>

          {/* Navigation tabs (Only visible if not inside editor mode) */}
          {!selectedFlowId && (
            <nav className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto max-w-full no-scrollbar">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition shrink-0 ${
                  activeTab === 'dashboard' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles size={13} />
                <span>แดชบอร์ด</span>
              </button>
              <button
                onClick={() => setActiveTab('calendar')}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition shrink-0 ${
                  activeTab === 'calendar' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Calendar size={13} />
                <span>ปฏิทินคอนเทนต์</span>
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition shrink-0 ${
                  activeTab === 'analytics' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <BarChart2 size={13} />
                <span>วิเคราะห์ข้อมูล</span>
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition shrink-0 ${
                  activeTab === 'history' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Activity size={13} />
                <span>ประวัติรันระบบ</span>
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition shrink-0 ${
                  activeTab === 'guide' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Terminal size={13} />
                <span>คู่มือ Webhook</span>
              </button>
              <button
                onClick={() => setActiveTab('accounts')}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition shrink-0 ${
                  activeTab === 'accounts' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Users size={13} />
                <span>จัดการบัญชี</span>
              </button>
            </nav>
          )}

          {/* Manual sync button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchFlows()}
              title="รีเฟรชข้อมูล"
              className="p-2 bg-slate-950 border border-slate-800 hover:bg-slate-900 rounded-xl text-slate-400 hover:text-slate-200 transition active:scale-95"
            >
              <RefreshCw size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8">
        {loading ? (
          <div className="h-96 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="animate-spin text-indigo-500" size={36} />
            <p className="text-slate-400 text-sm">กำลังเชื่อมต่อบอร์ดรันเวิร์กโฟลว์อัตโนมัติ...</p>
          </div>
        ) : selectedFlowId && selectedFlow ? (
          // Flow Editor Mode
          <div className="space-y-4">
            {/* Delete button option placed in the workspace outer wrap */}
            <div className="flex justify-end">
              <button
                onClick={() => handleDeleteFlow(selectedFlow.id)}
                className="flex items-center gap-1.5 bg-rose-950/25 hover:bg-rose-950/50 text-rose-400 border border-rose-500/10 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition active:scale-95"
              >
                <Trash2 size={12} />
                <span>ลบเวิร์กโฟลว์นี้</span>
              </button>
            </div>
            
            <FlowEditor 
              flow={selectedFlow}
              onBack={() => setSelectedFlowId(null)}
              onSave={handleSaveFlow}
              onTrigger={handleTriggerFlow}
            />
          </div>
        ) : (
          // Multi-tab workspace views
          <div>
            {activeTab === 'dashboard' && (
              <FlowDashboard 
                flows={flows} 
                onSelectFlow={setSelectedFlowId} 
                onCreateFlow={handleCreateFlow}
                history={history}
              />
            )}
            {activeTab === 'calendar' && (
              <SocialCalendar />
            )}
            {activeTab === 'analytics' && (
              <AnalyticsDashboard />
            )}
            {activeTab === 'history' && (
              <FlowHistory 
                history={history} 
                flows={flows} 
              />
            )}
            {activeTab === 'guide' && (
              <WebhookGuide 
                flows={flows} 
              />
            )}
            {activeTab === 'accounts' && (
              <AccountsManager />
            )}
          </div>
        )}
      </main>

      {/* Professional Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 mt-12 text-slate-500 text-xs text-center font-sans space-y-2">
        <p className="font-semibold text-slate-400 flex items-center justify-center gap-1.5">
          <Zap size={14} className="text-indigo-400" />
          <span>AutoFlow - AI Automation Studio</span>
        </p>
        <p>ขับเคลื่อนด้วยขุมพลัง Gemini 3.5 Flash และ Google Cloud Workspace</p>
        <p className="text-[10px] text-slate-600">© 2026 AutoFlow Studio. All rights reserved.</p>
      </footer>
    </div>
  );
}
