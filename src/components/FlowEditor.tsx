import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Save, Play, Trash2, ArrowUp, ArrowDown, Plus, Sparkles, 
  MessageSquare, Facebook, Video, Globe, Settings, Eye, AlertCircle, CheckCircle, Mail,
  Search, BookOpen
} from 'lucide-react';
import { Flow, ActionNode, TriggerType, ActionType, ExecutionHistory, TriggerNode, ConnectedAccount } from '../types';
import { FacebookPreview, TikTokPreview, LineNotifyPreview, YouTubePreview, MultiAccountStatus, EmailPreview, NotebookResearchPreview, VideoPlayerPreview } from './VisualPreviews';

interface FlowEditorProps {
  flow: Flow;
  onBack: () => void;
  onSave: (updatedFlow: Flow) => Promise<void>;
  onTrigger: (flowId: string, payload: Record<string, any>) => Promise<{ success: boolean; history: ExecutionHistory }>;
}

export const FlowEditor: React.FC<FlowEditorProps> = ({ 
  flow, 
  onBack, 
  onSave, 
  onTrigger 
}) => {
  const [name, setName] = useState(flow.name);
  const [description, setDescription] = useState(flow.description);
  const [isActive, setIsActive] = useState(flow.isActive);
  const [notifyOnCompleteLine, setNotifyOnCompleteLine] = useState(flow.notifyOnCompleteLine || false);
  const [notifyLineToken, setNotifyLineToken] = useState(flow.notifyLineToken || '');
  
  const [trigger, setTrigger] = useState<TriggerNode>({ ...flow.trigger });
  const [actions, setActions] = useState<ActionNode[]>([...flow.actions]);
  
  // Test console state
  const [testPayload, setTestPayload] = useState(
    trigger.config.samplePayload || '{\n  "title": "ระบบแจ้งเตือน",\n  "severity": "ปกติ",\n  "details": "Server CPU ใช้งานปกติดี"\n}'
  );
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<ExecutionHistory | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  
  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>([]);

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        const res = await fetch('/api/accounts');
        if (res.ok) {
          const data = await res.json();
          setConnectedAccounts(data);
        }
      } catch (err) {
        console.error('Failed to load accounts in FlowEditor', err);
      }
    };
    loadAccounts();
  }, []);

  useEffect(() => {
    setName(flow.name);
    setDescription(flow.description);
    setIsActive(flow.isActive);
    setNotifyOnCompleteLine(flow.notifyOnCompleteLine || false);
    setNotifyLineToken(flow.notifyLineToken || '');
    setTrigger({ ...flow.trigger });
    setActions([...flow.actions]);
    setTestPayload(flow.trigger.config.samplePayload || '{\n  "title": "ระบบแจ้งเตือน",\n  "severity": "ปกติ",\n  "details": "Server CPU ใช้งานปกติดี"\n}');
    setTestResult(null);
  }, [flow]);

  // Sync sample payload to state if trigger configuration is updated
  const handleTriggerTypeChange = (type: TriggerType) => {
    let sample = '{\n  "title": "ระบบแจ้งเตือน",\n  "severity": "ปกติ",\n  "details": "Server CPU ใช้งานปกติดี"\n}';
    if (type === 'webhook') {
      sample = '{\n  "title": "สั่งซื้อสำเร็จ",\n  "customer": "คุณกิตติศักดิ์",\n  "product": "เก้าอี้เกมมิ่ง AI Pro",\n  "price": "4,990"\n}';
    } else if (type === 'scheduler') {
      sample = '{\n  "scheduled_at": "' + new Date().toISOString() + '"\n}';
    } else if (type === 'trend_alert') {
      sample = '{\n  "trendKeyword": "Gemini 3.5 Flash & AI Agents",\n  "trendScore": 98,\n  "summary": "โมเดล AI ล่าสุดจาก Google ที่ประมวลผลเร็วขึ้น 2 เท่า และรองรับการสั่งงาน Agent อัตโนมัติ",\n  "region": "TH"\n}';
    }
    setTrigger({
      ...trigger,
      type,
      config: {
        ...trigger.config,
        samplePayload: sample,
        trendCategory: type === 'trend_alert' ? 'ai_tech' : undefined,
        trendRegion: type === 'trend_alert' ? 'TH' : undefined
      }
    });
    setTestPayload(sample);
  };

  const handleAddAction = (type: ActionType) => {
    const newAction: ActionNode = {
      id: 'act-' + Math.random().toString(36).substring(2, 11),
      name: getActionDefaultName(type),
      type,
      config: getActionDefaultConfig(type)
    };
    setActions([...actions, newAction]);
  };

  const handleDeleteAction = (id: string) => {
    setActions(actions.filter(a => a.id !== id));
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const temp = [...actions];
    const item = temp[index];
    temp[index] = temp[index - 1];
    temp[index - 1] = item;
    setActions(temp);
  };

  const handleMoveDown = (index: number) => {
    if (index === actions.length - 1) return;
    const temp = [...actions];
    const item = temp[index];
    temp[index] = temp[index + 1];
    temp[index + 1] = item;
    setActions(temp);
  };

  const updateActionConfig = (index: number, key: string, value: any) => {
    const temp = [...actions];
    temp[index] = {
      ...temp[index],
      config: {
        ...temp[index].config,
        [key]: value
      }
    };
    setActions(temp);
  };

  const updateActionName = (index: number, val: string) => {
    const temp = [...actions];
    temp[index] = {
      ...temp[index],
      name: val
    };
    setActions(temp);
  };

  const handleSaveFlow = async () => {
    try {
      setIsSaved(false);
      setSaveError(null);
      
      let parsedPayload = {};
      try {
        parsedPayload = JSON.parse(testPayload);
      } catch {
        throw new Error('รูปแบบ JSON ของข้อมูลทดสอบไม่ถูกต้อง กรุณาตรวจสอบวงเล็บและเครื่องหมายคำพูด');
      }

      const updatedFlow: Flow = {
        ...flow,
        name,
        description,
        isActive,
        notifyOnCompleteLine,
        notifyLineToken,
        trigger: {
          ...trigger,
          config: {
            ...trigger.config,
            samplePayload: testPayload
          }
        },
        actions
      };

      await onSave(updatedFlow);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (err: any) {
      setSaveError(err.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    }
  };

  const handleRunTest = async () => {
    try {
      setIsTesting(true);
      setTestResult(null);
      
      let parsedPayload = {};
      try {
        parsedPayload = JSON.parse(testPayload);
      } catch {
        alert('รูปแบบ JSON ของข้อมูลทดสอบไม่ถูกต้อง กรุณาแก้ไขก่อนสั่งทดสอบ');
        setIsTesting(false);
        return;
      }

      // Automatically save first to ensure engine runs the latest nodes state
      const updatedFlow: Flow = {
        ...flow,
        name,
        description,
        isActive,
        trigger: {
          ...trigger,
          config: {
            ...trigger.config,
            samplePayload: testPayload
          }
        },
        actions
      };
      await onSave(updatedFlow);

      // Trigger flow run
      const res = await onTrigger(flow.id, parsedPayload);
      setTestResult(res.history);
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsTesting(false);
    }
  };

  // Helper selectors
  const getActionDefaultName = (type: ActionType): string => {
    switch (type) {
      case 'gemini_ai': return 'ร่างเนื้อหาด้วย Gemini AI';
      case 'line_notify': return 'แจ้งเตือน LINE Notify';
      case 'facebook_post': return 'โพสต์ขึ้น Facebook Page';
      case 'tiktok_post': return 'เขียนสคริปต์วิดีโอ TikTok';
      case 'youtube_post': return 'อัปโหลดวิดีโอขึ้น YouTube';
      case 'webhook_out': return 'ยิง Webhook ออกไปภายนอก';
      case 'email_send': return 'ส่งอีเมลอัตโนมัติ (Email Alert)';
      case 'notebook_research': return 'ค้นหาและสรุปประเด็น (NotebookLM)';
      case 'video_generation': return 'สร้างวิดีโออัจฉริยะ (AI Video Storyboard)';
    }
  };

  const getActionDefaultConfig = (type: ActionType): ActionNode['config'] => {
    switch (type) {
      case 'gemini_ai': return {
        systemInstruction: 'คุณคือ AI เขียนคอนเทนต์ภาษาไทย สรุปเนื้อหาได้กระชับ ชัดเจน',
        prompt: 'ช่วยเขียนแคปชั่นน่าดึงดูดจากข้อมูลนี้: {{trigger.json}}'
      };
      case 'line_notify': return {
        lineToken: '',
        messageTemplate: 'แจ้งเตือน AutoFlow:\n\n{{gemini.response}}'
      };
      case 'facebook_post': return {
        pageId: '1234567890',
        postTemplate: '🌟 อัปเดตใหม่วันนี้!\n\n{{gemini.response}}'
      };
      case 'tiktok_post': return {
        tiktokVideoTitle: 'ไอเดียความรู้จาก AI',
        tiktokDescription: '{{gemini.response}}'
      };
      case 'youtube_post': return {
        youtubeVideoTitle: 'เคล็ดลับความรู้ AI ประจำวัน',
        youtubeDescription: '{{gemini.response}}\n\n#AI #Education #AutoFlow',
        youtubeChannelId: 'UC-mockchannel123',
        youtubeVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
      };
      case 'webhook_out': return {
        method: 'POST' as const,
        url: '',
        headers: '{\n  "Content-Type": "application/json"\n}',
        bodyTemplate: '{\n  "alert": "Gemini generated alert",\n  "content": "{{gemini.response}}"\n}'
      };
      case 'email_send': return {
        emailServiceType: 'smtp',
        emailSmtpHost: 'smtp.mailtrap.io',
        emailSmtpPort: '2525',
        emailSmtpUser: 'autoflow-sender',
        emailSmtpPass: '',
        emailApiService: 'resend',
        emailApiKey: '',
        emailFrom: 'alert@autoflow.io',
        emailTo: 'receiver@example.com',
        emailSubject: '🔔 [AutoFlow] มีรายการประมวลผลสำเร็จ: {{trigger.time}}',
        emailBodyTemplate: 'เรียนผู้รับผิดชอบ,\n\nระบบ AutoFlow ได้ทำการประมวลผลตามคำสั่งเรียบร้อยแล้ว\n\nสรุปสคริปต์ที่สร้างด้วย AI:\n{{gemini.response}}\n\n---\nข้อความอัตโนมัติ กรุณาอย่าตอบกลับ'
      };
      case 'notebook_research': return {
        researchTopic: 'เทรนด์ AI และอาชีพใหม่ในทศวรรษหน้า',
        researchInstruction: 'เจาะลึกเฉพาะสถิติ ข้อมูลอัปเดตเด่นล่าสุดปี 2026 เพื่อนำไปเป็นวัตถุดิบผลิตเนื้อหาคุณภาพสูง'
      };
      case 'video_generation': return {
        videoScriptPrompt: 'ช่วยสรุปรายงานการศึกษาต่อไปนี้ออกมาเป็นบทพูดสำหรับทำวิดีโอ 3 ฉากสั้นๆ:\n\n{{notebook.response}}',
        videoVoiceName: 'Zephyr',
        videoAspectRatio: '9:16',
        videoStyle: 'Cinematic Hologram'
      };
    }
  };

  // Find simulated mock data outputs if available in test history
  const getGeminiOutput = () => {
    if (!testResult) return 'ข้อความตัวอย่างที่สร้างโดย Gemini AI จะมาแสดงผลตรงนี้ หลังจากรันการทดสอบ';
    const step = testResult.steps.find(s => s.nodeType === 'gemini_ai');
    return step?.status === 'success' ? (step.output.text || '') : 'ขั้นตอนเขียนเนื้อหาด้วย Gemini ล้มเหลว';
  };

  const getLineOutput = () => {
    if (!testResult) return 'ตัวอย่างแจ้งเตือนที่จะถูกจัดส่งไปยังห้องแชท LINE Notify';
    const step = testResult.steps.find(s => s.nodeType === 'line_notify');
    return step?.status === 'success' ? (step.output.message || '') : 'ขั้นตอนส่ง LINE Notify ล้มเหลว';
  };

  const getFBOutput = () => {
    if (!testResult) return 'ข้อความจำลองที่จะขึ้นหน้าฟีด Facebook Page';
    const step = testResult.steps.find(s => s.nodeType === 'facebook_post');
    return step?.status === 'success' ? (step.output.postText || '') : 'ขั้นตอนโพสต์ลง Facebook ล้มเหลว';
  };

  const getTikTokOutput = () => {
    if (!testResult) return 'รายละเอียดสคริปต์พูดที่จะขึ้นจำลองเป็นคลิป TikTok';
    const step = testResult.steps.find(s => s.nodeType === 'tiktok_post');
    return step?.status === 'success' ? (step.output.description || '') : 'ขั้นตอนโพสต์ TikTok ล้มเหลว';
  };

  const getTikTokTitleOutput = () => {
    if (!testResult) return 'หัวข้อคลิป TikTok';
    const step = testResult.steps.find(s => s.nodeType === 'tiktok_post');
    return step?.status === 'success' ? (step.output.title || '') : 'ล้มเหลว';
  };

  const getYouTubeOutput = () => {
    if (!testResult) return 'รายละเอียดสคริปต์พูดที่จะขึ้นบรรยายเป็นวิดีโอ YouTube';
    const step = testResult.steps.find(s => s.nodeType === 'youtube_post');
    return step?.status === 'success' ? (step.output.description || '') : 'ขั้นตอนอัปโหลด YouTube ล้มเหลว';
  };

  const getYouTubeTitleOutput = () => {
    if (!testResult) return 'หัวข้อวิดีโอ YouTube';
    const step = testResult.steps.find(s => s.nodeType === 'youtube_post');
    return step?.status === 'success' ? (step.output.title || '') : 'ล้มเหลว';
  };

  const getYouTubeVideoUrlOutput = () => {
    if (!testResult) return '';
    const step = testResult.steps.find(s => s.nodeType === 'youtube_post');
    return step?.status === 'success' ? (step.output.videoUrl || '') : '';
  };

  const getEmailFromOutput = (node: ActionNode) => {
    if (!testResult) return node.config.emailFrom || 'alert@autoflow.io';
    const step = testResult.steps.find(s => s.nodeId === node.id);
    return step?.status === 'success' ? (step.output.from || '') : (node.config.emailFrom || 'alert@autoflow.io');
  };

  const getEmailToOutput = (node: ActionNode) => {
    if (!testResult) return node.config.emailTo || 'receiver@example.com';
    const step = testResult.steps.find(s => s.nodeId === node.id);
    return step?.status === 'success' ? (step.output.to || '') : (node.config.emailTo || 'receiver@example.com');
  };

  const getEmailSubjectOutput = (node: ActionNode) => {
    if (!testResult) return node.config.emailSubject || '🔔 [AutoFlow] มีรายการประมวลผลสำเร็จ';
    const step = testResult.steps.find(s => s.nodeId === node.id);
    return step?.status === 'success' ? (step.output.subject || '') : (node.config.emailSubject || '🔔 [AutoFlow] มีรายการประมวลผลสำเร็จ');
  };

  const getEmailBodyOutput = (node: ActionNode) => {
    if (!testResult) return node.config.emailBodyTemplate || 'เรียนสมาชิกทีม,\n\n...รายละเอียดอีเมลของท่านจะนำมาจัดวางแสดงในกล่องสีขาวนี้หลังจากรันจำลองเวิร์กโฟลว์สำเร็จ...';
    const step = testResult.steps.find(s => s.nodeId === node.id);
    return step?.status === 'success' ? (step.output.body || '') : (node.config.emailBodyTemplate || 'เรียนสมาชิกทีม,\n\n...รายละเอียดอีเมลของท่านจะนำมาจัดวางแสดงในกล่องสีขาวนี้หลังจากรันจำลองเวิร์กโฟลว์สำเร็จ...');
  };

  const getNotebookTopicOutput = () => {
    if (!testResult) return '';
    const step = testResult.steps.find(s => s.nodeType === 'notebook_research');
    return step?.status === 'success' ? (step.output.topic || '') : '';
  };

  const getNotebookTextOutput = () => {
    if (!testResult) return '';
    const step = testResult.steps.find(s => s.nodeType === 'notebook_research');
    return step?.status === 'success' ? (step.output.text || '') : '';
  };

  const getNotebookSourcesOutput = () => {
    if (!testResult) return [];
    const step = testResult.steps.find(s => s.nodeType === 'notebook_research');
    return step?.status === 'success' ? (step.output.sources || []) : [];
  };

  const getVideoStoryboardOutput = () => {
    if (!testResult) return [];
    const step = testResult.steps.find(s => s.nodeType === 'video_generation');
    return step?.status === 'success' ? (step.output.storyboard || []) : [];
  };

  const getVideoVoiceOutput = (node: ActionNode) => {
    if (!testResult) return node.config.videoVoiceName || 'Zephyr';
    const step = testResult.steps.find(s => s.nodeId === node.id);
    return step?.status === 'success' ? (step.output.voiceName || 'Zephyr') : (node.config.videoVoiceName || 'Zephyr');
  };

  const getVideoAspectRatioOutput = (node: ActionNode) => {
    if (!testResult) return node.config.videoAspectRatio || '9:16';
    const step = testResult.steps.find(s => s.nodeId === node.id);
    return step?.status === 'success' ? (step.output.aspectRatio || '9:16') : (node.config.videoAspectRatio || '9:16');
  };

  const getVideoStyleOutput = (node: ActionNode) => {
    if (!testResult) return node.config.videoStyle || 'Cinematic Hologram';
    const step = testResult.steps.find(s => s.nodeId === node.id);
    return step?.status === 'success' ? (step.output.style || 'Cinematic Hologram') : (node.config.videoStyle || 'Cinematic Hologram');
  };

  const getVideoAudioOutput = () => {
    if (!testResult) return '';
    const step = testResult.steps.find(s => s.nodeType === 'video_generation');
    return step?.status === 'success' ? (step.output.base64Audio || '') : '';
  };

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Header toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg text-slate-300 transition active:scale-95"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <span className="text-[10px] bg-indigo-500/10 text-indigo-400 font-mono font-bold px-2 py-0.5 rounded border border-indigo-500/20">
              FLOW EDITOR
            </span>
            <div className="flex items-center gap-2 mt-1">
              <h1 className="text-xl font-bold text-white">{name || 'ไม่ได้ระบุชื่อโฟลว์'}</h1>
              <div className="flex items-center gap-1.5 ml-2">
                <input
                  type="checkbox"
                  id="active-toggle"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="active-toggle" className="text-xs text-slate-400 cursor-pointer select-none">
                  {isActive ? 'เปิดทำงานอัตโนมัติ' : 'ปิดทำงานอยู่'}
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Action button bar */}
        <div className="flex items-center gap-3 flex-wrap">
          {isSaved && (
            <span className="text-xs text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-3 py-1.5 border border-emerald-500/20 rounded-xl">
              <CheckCircle size={14} />
              <span>บันทึกโมดูลเรียบร้อยแล้ว</span>
            </span>
          )}
          {saveError && (
            <span className="text-xs text-rose-400 flex items-center gap-1 bg-rose-500/10 px-3 py-1.5 border border-rose-500/20 rounded-xl">
              <AlertCircle size={14} />
              <span>ข้อผิดพลาด: {saveError}</span>
            </span>
          )}

          <button
            onClick={handleSaveFlow}
            className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold text-xs px-4 py-2.5 rounded-xl transition active:scale-95"
          >
            <Save size={14} />
            <span>บันทึกเวิร์กโฟลว์</span>
          </button>

          <button
            onClick={handleRunTest}
            disabled={isTesting}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-700/50 disabled:cursor-not-allowed text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/20 active:scale-95"
          >
            <Play size={12} className="fill-current" />
            <span>{isTesting ? 'กำลังทดสอบ...' : 'บันทึก & ทดลองรันโฟลว์'}</span>
          </button>
        </div>
      </div>

      {/* Editor Main Content Area */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Side: Setup of nodes (Trigger and Actions list) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Metadata edit */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-white font-bold text-sm flex items-center gap-2">
              <Settings size={16} className="text-indigo-400" />
              <span>1. ตั้งค่าเวิร์กโฟลว์เบื้องต้น</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-semibold">ชื่อเวิร์กโฟลว์:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none transition"
                  placeholder="เช่น ส่งรายงานขึ้นเพจรายวัน"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-semibold">คำอธิบายงาน:</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none transition"
                  placeholder="เขียนอธิบายคร่าวๆ ให้เพื่อนเข้าใจ..."
                />
              </div>
            </div>

            {/* LINE Notify Completion Alert Settings */}
            <div className="border-t border-slate-800/80 pt-4 mt-2 space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="notifyOnCompleteLine"
                  checked={notifyOnCompleteLine}
                  onChange={(e) => setNotifyOnCompleteLine(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-950 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-900 w-4 h-4"
                />
                <label htmlFor="notifyOnCompleteLine" className="text-slate-200 text-xs font-bold cursor-pointer flex items-center gap-1.5 select-none">
                  💬 แจ้งเตือนผลลัพธ์ผ่าน LINE Notify ทันทีเมื่อเวิร์กโฟลว์ทำงานเสร็จสิ้น
                </label>
              </div>
              
              {notifyOnCompleteLine && (
                <div className="space-y-1.5 pl-6">
                  <label className="text-slate-400 text-[11px] font-semibold flex items-center gap-1">
                    <span>LINE Notify Access Token เฉพาะเวิร์กโฟลว์นี้:</span>
                    <span className="text-[10px] text-slate-500 font-normal">(หากปล่อยว่าง จะใช้ค่าเริ่มต้น)</span>
                  </label>
                  <input
                    type="password"
                    value={notifyLineToken}
                    onChange={(e) => setNotifyLineToken(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs focus:border-indigo-500 focus:outline-none transition font-mono"
                    placeholder="ใส่ LINE Notify Token เฉพาะสำหรับ Flow นี้..."
                  />
                </div>
              )}
            </div>
          </div>

          {/* Trigger Node Setup Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 relative overflow-hidden">
            {/* Visual indicator lines */}
            <div className="absolute top-0 bottom-0 left-0 w-1 bg-indigo-500" />

            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-500/20">
                  ⚡
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">2. ตัวกระตุ้นเริ่มรันงาน (Trigger Event)</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">เลือกช่องทางหรือเงื่อนไขที่ใช้เพื่อสั่งให้ระบบเริ่มรันงานออโต้</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-semibold">ประเภททริกเกอร์:</label>
                <select
                  value={trigger.type}
                  onChange={(e) => handleTriggerTypeChange(e.target.value as TriggerType)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none transition"
                >
                  <option value="manual">Manual (กดสั่งรันด้วยตัวเองเท่านั้น)</option>
                  <option value="webhook">Webhook (ทำงานเมื่อมี HTTP POST ยิงเข้ามา)</option>
                  <option value="scheduler">Scheduler (รันอัตโนมัติเป็นรอบเวลา)</option>
                  <option value="trend_alert">🔎 AI Trend Alert (ตรวจจับเทรนด์ด่วนบน Google/Social)</option>
                </select>
              </div>

              {trigger.type === 'scheduler' && (
                <div className="space-y-1.5">
                  <label className="text-slate-400 text-xs font-semibold">ความถี่รอบเวลาทำงาน:</label>
                  <select
                    value={trigger.config.interval || '1d'}
                    onChange={(e) => setTrigger({
                      ...trigger,
                      config: { ...trigger.config, interval: e.target.value as any }
                    })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none transition"
                  >
                    <option value="1m">ทุกๆ 1 นาที (สำหรับทดสอบ)</option>
                    <option value="5m">ทุกๆ 5 นาที</option>
                    <option value="1h">ทุกๆ 1 ชั่วโมง</option>
                    <option value="1d">ทุกๆ 1 วัน (รันรายวัน)</option>
                  </select>
                </div>
              )}

              {trigger.type === 'webhook' && (
                <div className="md:col-span-2 space-y-1 bg-indigo-500/5 border border-indigo-500/10 p-3 rounded-lg text-slate-300">
                  <p className="font-bold text-[11px] text-indigo-400">🔗 Webhook Endpoint URL:</p>
                  <p className="font-mono text-[10px] text-slate-400 truncate select-all">
                    {window.location.origin}/api/webhooks/{flow.id}
                  </p>
                  <p className="text-[9px] text-slate-500 mt-1">
                    *เมื่อเวิร์กโฟลว์นี้เปิดใช้ (Active) คุณสามารถสั่งรันจากระบบนอกโดยยิงข้อมูล JSON เข้ามาที่ลิงก์นี้ได้ทันที
                  </p>
                </div>
              )}

              {trigger.type === 'trend_alert' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-slate-400 text-xs font-semibold">หมวดหมู่เทรนด์ที่จะตรวจจับ (Trend Category):</label>
                    <select
                      value={trigger.config.trendCategory || 'ai_tech'}
                      onChange={(e) => setTrigger({
                        ...trigger,
                        config: { ...trigger.config, trendCategory: e.target.value as any }
                      })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none transition"
                    >
                      <option value="ai_tech">เทคโนโลยี AI & Machine Learning</option>
                      <option value="digital_marketing">การตลาดดิจิทัล & คอนเทนต์สั้น</option>
                      <option value="passive_income">หาเงินออนไลน์ & นายหน้า (Affiliate)</option>
                      <option value="general_tech">แวดวงไอที และแกดเจ็ตทั่วไป</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-400 text-xs font-semibold">ภูมิภาคเป้าหมาย (Region Filter):</label>
                    <select
                      value={trigger.config.trendRegion || 'TH'}
                      onChange={(e) => setTrigger({
                        ...trigger,
                        config: { ...trigger.config, trendRegion: e.target.value as any }
                      })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none transition"
                    >
                      <option value="TH">ประเทศไทย (Thailand - TH)</option>
                      <option value="US">สหรัฐอเมริกา (United States - US)</option>
                    </select>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Action Step Nodes List */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-white font-bold text-sm">3. ขั้นตอนงานที่ทำงานต่อกัน (Actions Pipeline)</h3>
                <p className="text-slate-400 text-xs">ระบบจะรันขั้นตอนเหล่านี้ตามลำดับจากบนลงล่างอย่างอัตโนมัติ</p>
              </div>
            </div>

            {actions.length === 0 ? (
              <div className="text-center py-12 bg-slate-900 border border-slate-800 border-dashed rounded-xl space-y-3">
                <p className="text-slate-400 text-xs">ยังไม่ได้ใส่ขั้นตอนการทำงาน</p>
                <p className="text-slate-500 text-[10px]">กรุณากดเลือกแอ็กชันด้านล่างเพื่อเพิ่มขั้นตอนการประมวลผล</p>
              </div>
            ) : (
              <div className="space-y-4">
                {actions.map((act, index) => {
                  return (
                    <div 
                      key={act.id}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden"
                    >
                      {/* Left color bar based on action type */}
                      <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                        act.type === 'gemini_ai' ? 'bg-purple-500' :
                        act.type === 'line_notify' ? 'bg-emerald-500' :
                        act.type === 'facebook_post' ? 'bg-blue-500' :
                        act.type === 'tiktok_post' ? 'bg-pink-500' :
                        act.type === 'email_send' ? 'bg-amber-500' :
                        'bg-cyan-500'
                      }`} />

                      {/* Header row: title, order controls, and delete */}
                      <div className="flex justify-between items-center gap-4 border-b border-slate-800 pb-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold bg-slate-800 text-slate-300 w-5 h-5 rounded-full flex items-center justify-center">
                            {index + 1}
                          </span>
                          <input
                            type="text"
                            value={act.name}
                            onChange={(e) => updateActionName(index, e.target.value)}
                            className="bg-transparent text-white font-bold text-sm border-b border-transparent hover:border-slate-700 focus:border-indigo-500 focus:outline-none transition px-1 py-0.5"
                          />
                        </div>

                        {/* Order and delete tools */}
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleMoveUp(index)}
                            disabled={index === 0}
                            className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition"
                            title="เลื่อนขึ้น"
                          >
                            <ArrowUp size={14} />
                          </button>
                          <button
                            onClick={() => handleMoveDown(index)}
                            disabled={index === actions.length - 1}
                            className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition"
                            title="เลื่อนลง"
                          >
                            <ArrowDown size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteAction(act.id)}
                            className="p-1.5 hover:bg-rose-950/40 rounded text-slate-400 hover:text-rose-400 transition ml-2"
                            title="ลบขั้นตอน"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Configurations based on action type */}
                      <div className="space-y-4">
                        {/* 1. Gemini AI Content Generator */}
                        {act.type === 'gemini_ai' && (
                          <div className="space-y-4 text-xs">
                            <div className="grid grid-cols-1 gap-3">
                              <div className="space-y-1.5">
                                <label className="text-slate-400 font-semibold flex items-center gap-1">
                                  <Sparkles size={12} className="text-purple-400" />
                                  <span>บทบาทและคำสั่งระบบ (System Instruction) ของ AI:</span>
                                </label>
                                <textarea
                                  rows={2}
                                  value={act.config.systemInstruction || ''}
                                  onChange={(e) => updateActionConfig(index, 'systemInstruction', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-sans focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                  placeholder="เขียนบอกบทบาท AI เช่น: คุณคือบล็อกเกอร์ท่องเที่ยวผู้เชี่ยวชาญ คอยแนะนำสถานที่ในไทย..."
                                />
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <label className="text-slate-400 font-semibold">คำสั่งที่ใช้สร้างเนื้อหา (Prompt Template):</label>
                                  <span className="text-[10px] text-slate-500 font-mono">{"{{trigger.data.key}} หรือ {{trigger.json}}"}</span>
                                </div>
                                <textarea
                                  rows={4}
                                  value={act.config.prompt || ''}
                                  onChange={(e) => updateActionConfig(index, 'prompt', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-mono focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                  placeholder="ใส่คำสั่งพร้อมคีย์อ้างอิง เช่น: เขียนสคริปต์พูดเกี่ยวกับหัวข้อ {{trigger.data.title}}"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 2. Line Notify Sender */}
                        {act.type === 'line_notify' && (
                          <div className="space-y-4 text-xs">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-slate-400 font-semibold flex items-center gap-1">
                                  <MessageSquare size={12} className="text-emerald-400" />
                                  <span>LINE Notify Token:</span>
                                </label>
                                <input
                                  type="password"
                                  value={act.config.lineToken || ''}
                                  onChange={(e) => updateActionConfig(index, 'lineToken', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none transition font-mono"
                                  placeholder="ใส่ Line Token ของคุณที่แชร์มาจาก Line Notify..."
                                />
                                <p className="text-[9px] text-slate-500">
                                  *หากปล่อยว่างไว้ ระบบจะทำรันจำลองการส่งพร้อมแสดงข้อความตัวอย่างบนแผงควบคุมเพื่อให้ตรวจความถูกต้อง
                                </p>
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <label className="text-slate-400 font-semibold">เทมเพลตข้อความแชท (Message Template):</label>
                                  <span className="text-[10px] text-slate-500 font-mono">{"ใช้ {{gemini.response}} ได้"}</span>
                                </div>
                                <textarea
                                  rows={3}
                                  value={act.config.messageTemplate || ''}
                                  onChange={(e) => updateActionConfig(index, 'messageTemplate', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-sans focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                  placeholder="ข้อความที่ต้องการส่งแชท เช่น:\n🚨 มีออร์เดอร์ใหม่:\n{{gemini.response}}"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 3. Facebook Post Simulator */}
                        {act.type === 'facebook_post' && (
                          <div className="space-y-4 text-xs">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold flex items-center gap-1">
                                    <Facebook size={12} className="text-blue-400" />
                                    <span>เชื่อมโยงบัญชี Facebook Page:</span>
                                  </label>
                                  <select
                                    value={act.config.facebookAccountId || ''}
                                    onChange={(e) => {
                                      const accId = e.target.value;
                                      updateActionConfig(index, 'facebookAccountId', accId || undefined);
                                      if (accId) {
                                        const found = connectedAccounts.find(a => a.id === accId);
                                        if (found) {
                                          updateActionConfig(index, 'pageId', found.credentials.pageId || '');
                                          updateActionConfig(index, 'pageAccessToken', found.credentials.accessToken || '');
                                        }
                                      }
                                    }}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 focus:border-indigo-500 focus:outline-none transition font-sans"
                                  >
                                    <option value="">-- ป้อนกำหนดค่าอิสระ (Manual Settings) --</option>
                                    {connectedAccounts.filter(a => a.platform === 'facebook').map(acc => (
                                      <option key={acc.id} value={acc.id}>
                                        {acc.name} ({acc.username || 'No Handle'})
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold">Facebook Page ID:</label>
                                  <input
                                    type="text"
                                    value={act.config.pageId || ''}
                                    onChange={(e) => updateActionConfig(index, 'pageId', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none transition font-mono"
                                    placeholder="เช่น 10594382591..."
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold">Page Access Token (คีย์การเข้าถึง - ไม่จำเป็น):</label>
                                  <input
                                    type="password"
                                    value={act.config.pageAccessToken || ''}
                                    onChange={(e) => updateActionConfig(index, 'pageAccessToken', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none transition font-mono"
                                    placeholder="ใส่ Token เพื่อเชื่อมโพสต์จริง (หรือปล่อยว่างไว้เพื่อเปิดโหมดจำลอง)"
                                  />
                                </div>
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <label className="text-slate-400 font-semibold">รูปแบบข้อความโพสต์ (Post Body Template):</label>
                                  <span className="text-[10px] text-slate-500 font-mono">{"{{gemini.response}}"}</span>
                                </div>
                                <textarea
                                  rows={5}
                                  value={act.config.postTemplate || ''}
                                  onChange={(e) => updateActionConfig(index, 'postTemplate', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-sans focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                  placeholder="แคปชั่นอัปเดต เช่น:\n💡 เคล็ดลับการแต่งภาพวันนี้:\n\n{{gemini.response}}"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 4. TikTok Video Script Generator */}
                        {act.type === 'tiktok_post' && (
                          <div className="space-y-4 text-xs">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold flex items-center gap-1">
                                    <span>🎵 เชื่อมโยงบัญชี TikTok:</span>
                                  </label>
                                  <select
                                    value={act.config.tiktokAccountId || ''}
                                    onChange={(e) => {
                                      const accId = e.target.value;
                                      updateActionConfig(index, 'tiktokAccountId', accId || undefined);
                                    }}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 focus:border-indigo-500 focus:outline-none transition font-sans"
                                  >
                                    <option value="">-- ป้อนกำหนดค่าอิสระ (Manual Settings) --</option>
                                    {connectedAccounts.filter(a => a.platform === 'tiktok').map(acc => (
                                      <option key={acc.id} value={acc.id}>
                                        {acc.name} ({acc.username || 'No Handle'})
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold flex items-center gap-1">
                                    <Video size={12} className="text-pink-400" />
                                    <span>หัวข้อคลิป TikTok:</span>
                                  </label>
                                  <input
                                    type="text"
                                    value={act.config.tiktokVideoTitle || ''}
                                    onChange={(e) => updateActionConfig(index, 'tiktokVideoTitle', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none transition font-sans"
                                    placeholder="เช่น เขียนบทพากย์ AI ทำงานแทนเรา 10 เท่า"
                                  />
                                </div>
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <label className="text-slate-400 font-semibold">สคริปต์พูดหรือคำบรรยายใต้คลิป (Script / Cap Template):</label>
                                  <span className="text-[10px] text-slate-500 font-mono">{"{{gemini.response}}"}</span>
                                </div>
                                <textarea
                                  rows={4}
                                  value={act.config.tiktokDescription || ''}
                                  onChange={(e) => updateActionConfig(index, 'tiktokDescription', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-sans focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                  placeholder="สคริปต์หรือเนื้อหาพากย์เสียงสั้น..."
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 4.5. YouTube Video Post */}
                        {act.type === 'youtube_post' && (
                          <div className="space-y-4 text-xs">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold flex items-center gap-1">
                                    <Video size={12} className="text-red-500" />
                                    <span>เชื่อมโยงช่อง YouTube:</span>
                                  </label>
                                  <select
                                    value={act.config.youtubeAccountId || ''}
                                    onChange={(e) => {
                                      const accId = e.target.value;
                                      updateActionConfig(index, 'youtubeAccountId', accId || undefined);
                                      if (accId) {
                                        const found = connectedAccounts.find(a => a.id === accId);
                                        if (found) {
                                          updateActionConfig(index, 'youtubeChannelId', found.credentials.channelId || '');
                                        }
                                      }
                                    }}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 focus:border-indigo-500 focus:outline-none transition font-sans"
                                  >
                                    <option value="">-- ป้อนกำหนดค่าอิสระ (Manual Settings) --</option>
                                    {connectedAccounts.filter(a => a.platform === 'youtube').map(acc => (
                                      <option key={acc.id} value={acc.id}>
                                        {acc.name} ({acc.username || 'No Handle'})
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold flex items-center gap-1">
                                    <span>หัวข้อ/ชื่อคลิปวิดีโอ YouTube:</span>
                                  </label>
                                  <input
                                    type="text"
                                    value={act.config.youtubeVideoTitle || ''}
                                    onChange={(e) => updateActionConfig(index, 'youtubeVideoTitle', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none transition font-sans"
                                    placeholder="เช่น เขียนชื่อวิดีโอแนะนำเคล็ดลับสร้างตัวตน"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold">แชนเนลเป้าหมาย / Channel ID:</label>
                                  <input
                                    type="text"
                                    value={act.config.youtubeChannelId || ''}
                                    onChange={(e) => updateActionConfig(index, 'youtubeChannelId', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none transition font-mono"
                                    placeholder="เช่น UC-k948194a82194124"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold flex items-center gap-1">
                                    <span>ลิงก์ไฟล์วิดีโอต้นทาง (Video URL):</span>
                                  </label>
                                  <input
                                    type="text"
                                    value={act.config.youtubeVideoUrl || ''}
                                    onChange={(e) => updateActionConfig(index, 'youtubeVideoUrl', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none transition font-mono"
                                    placeholder="เช่น https://www.w3schools.com/html/mov_bbb.mp4"
                                  />
                                </div>
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <label className="text-slate-400 font-semibold">คำอธิบายรายละเอียดใต้คลิป (Video Description):</label>
                                  <span className="text-[10px] text-slate-500 font-mono">{"{{gemini.response}}"}</span>
                                </div>
                                <textarea
                                  rows={6}
                                  value={act.config.youtubeDescription || ''}
                                  onChange={(e) => updateActionConfig(index, 'youtubeDescription', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-sans focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                  placeholder="คำอธิบายรายละเอียดใต้คลิป และแฮชแท็กหลัก..."
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 5. Webhook Out */}
                        {act.type === 'webhook_out' && (
                          <div className="space-y-4 text-xs">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold flex items-center gap-1">
                                    <Globe size={12} className="text-cyan-400" />
                                    <span>Webhook Endpoint URL ปลายทาง:</span>
                                  </label>
                                  <input
                                    type="text"
                                    value={act.config.url || ''}
                                    onChange={(e) => updateActionConfig(index, 'url', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none transition font-mono"
                                    placeholder="เช่น https://api.mycrm.com/v1/alerts"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold">Method และ Custom Headers (JSON):</label>
                                  <div className="flex gap-2">
                                    <select
                                      value={act.config.method || 'POST'}
                                      onChange={(e) => updateActionConfig(index, 'method', e.target.value as any)}
                                      className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 transition"
                                    >
                                      <option value="POST">POST</option>
                                      <option value="GET">GET</option>
                                    </select>
                                    <input
                                      type="text"
                                      value={act.config.headers || ''}
                                      onChange={(e) => updateActionConfig(index, 'headers', e.target.value)}
                                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono focus:border-indigo-500 focus:outline-none"
                                      placeholder='{"Authorization": "Bearer key"}'
                                    />
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <label className="text-slate-400 font-semibold">โครงสร้าง JSON Body (POST):</label>
                                  <span className="text-[10px] text-slate-500 font-mono">{"ใช้ {{gemini.response}} ได้"}</span>
                                </div>
                                <textarea
                                  rows={5}
                                  value={act.config.bodyTemplate || ''}
                                  onChange={(e) => updateActionConfig(index, 'bodyTemplate', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-mono focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                  placeholder='{\n  "message": "{{gemini.response}}"\n}'
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 7. Email Sender */}
                        {act.type === 'email_send' && (
                          <div className="space-y-4 text-xs">
                            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/60 space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold">ช่องทางการส่งอีเมล (Delivery Channel):</label>
                                  <select
                                    value={act.config.emailServiceType || 'smtp'}
                                    onChange={(e) => updateActionConfig(index, 'emailServiceType', e.target.value as any)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none transition"
                                  >
                                    <option value="smtp">ส่งผ่าน SMTP Server (เช่น Mailtrap, Gmail, Custom SMTP)</option>
                                    <option value="api_service">ส่งผ่าน API Service (เช่น Resend, SendGrid, Mailgun)</option>
                                  </select>
                                </div>
                                <div className="space-y-1.5">
                                  {act.config.emailServiceType === 'api_service' ? (
                                    <>
                                      <label className="text-slate-400 font-semibold">ผู้ให้บริการ API (API Provider):</label>
                                      <select
                                        value={act.config.emailApiService || 'resend'}
                                        onChange={(e) => updateActionConfig(index, 'emailApiService', e.target.value as any)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none transition"
                                      >
                                        <option value="resend">Resend API</option>
                                        <option value="sendgrid">SendGrid API</option>
                                        <option value="mailgun">Mailgun API</option>
                                      </select>
                                    </>
                                  ) : (
                                    <>
                                      <label className="text-slate-400 font-semibold">เซิร์ฟเวอร์ SMTP (SMTP Host):</label>
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          value={act.config.emailSmtpHost || ''}
                                          onChange={(e) => updateActionConfig(index, 'emailSmtpHost', e.target.value)}
                                          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none font-mono"
                                          placeholder="เช่น smtp.mailtrap.io"
                                        />
                                        <input
                                          type="text"
                                          value={act.config.emailSmtpPort || ''}
                                          onChange={(e) => updateActionConfig(index, 'emailSmtpPort', e.target.value)}
                                          className="w-20 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-center focus:border-indigo-500 focus:outline-none font-mono"
                                          placeholder="2525"
                                        />
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>

                              {act.config.emailServiceType === 'api_service' ? (
                                <div className="space-y-1.5">
                                  <label className="text-slate-400 font-semibold">กุญแจเข้าใช้งาน API Key:</label>
                                  <input
                                    type="password"
                                    value={act.config.emailApiKey || ''}
                                    onChange={(e) => updateActionConfig(index, 'emailApiKey', e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none font-mono text-indigo-400"
                                    placeholder="ใส่ API Key ประจำบัญชีผู้ใช้บริการ..."
                                  />
                                </div>
                              ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-1.5">
                                    <label className="text-slate-400 font-semibold">ชื่อบัญชีผู้ใช้ (SMTP Username):</label>
                                    <input
                                      type="text"
                                      value={act.config.emailSmtpUser || ''}
                                      onChange={(e) => updateActionConfig(index, 'emailSmtpUser', e.target.value)}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none font-mono"
                                      placeholder="เช่น smtp-username-123"
                                    />
                                  </div>
                                  <div className="space-y-1.5">
                                    <label className="text-slate-400 font-semibold">รหัสผ่าน (SMTP Password):</label>
                                    <input
                                      type="password"
                                      value={act.config.emailSmtpPass || ''}
                                      onChange={(e) => updateActionConfig(index, 'emailSmtpPass', e.target.value)}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none font-mono"
                                      placeholder="รหัสผ่านผู้ใช้ SMTP..."
                                    />
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-slate-400 font-semibold">อีเมลผู้ส่ง (From Address):</label>
                                <input
                                  type="text"
                                  value={act.config.emailFrom || ''}
                                  onChange={(e) => updateActionConfig(index, 'emailFrom', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none font-mono"
                                  placeholder="noreply@mydomain.com"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-slate-400 font-semibold">อีเมลผู้รับ (To Address / Recipients):</label>
                                <input
                                  type="text"
                                  value={act.config.emailTo || ''}
                                  onChange={(e) => updateActionConfig(index, 'emailTo', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none font-mono"
                                  placeholder="admin@mydomain.com"
                                />
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center">
                                <label className="text-slate-400 font-semibold">หัวข้อจดหมาย (Email Subject Template):</label>
                                <span className="text-[10px] text-slate-500 font-mono">{"ใช้ {{trigger.time}} หรือ {{trigger.json}} ได้"}</span>
                              </div>
                              <input
                                type="text"
                                value={act.config.emailSubject || ''}
                                onChange={(e) => updateActionConfig(index, 'emailSubject', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none"
                                placeholder="แจ้งเตือนด่วน: {{trigger.data.title}}"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center">
                                <label className="text-slate-400 font-semibold">โครงร่างเนื้อความจดหมาย (Email Body Template):</label>
                                <span className="text-[10px] text-slate-500 font-mono">{"ใช้ {{gemini.response}} ได้"}</span>
                              </div>
                              <textarea
                                rows={6}
                                value={act.config.emailBodyTemplate || ''}
                                onChange={(e) => updateActionConfig(index, 'emailBodyTemplate', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-mono focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                placeholder="เขียนโครงร่างแบบจำลองเนื้อจดหมาย..."
                              />
                            </div>
                          </div>
                        )}

                        {/* 8. Notebook Research */}
                        {act.type === 'notebook_research' && (
                          <div className="space-y-4 border-l-2 border-indigo-500/30 pl-4 mt-2">
                            <div className="space-y-1.5">
                              <label className="text-slate-400 font-semibold block text-xs">หัวข้อที่ต้องการศึกษา ค้นหา และวิจัยเชิงลึก (Research Topic):</label>
                              <input
                                type="text"
                                value={act.config.researchTopic || ''}
                                onChange={(e) => updateActionConfig(index, 'researchTopic', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none text-slate-100 text-xs"
                                placeholder="เทรนด์เทคโนโลยีการทำเงินด้วย AI ในปี 2026"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-slate-400 font-semibold block text-xs">คำแนะนำและขอบเขตเพิ่มเติมสำหรับการรวบรวม (Research Instructions):</label>
                              <textarea
                                rows={3}
                                value={act.config.researchInstruction || ''}
                                onChange={(e) => updateActionConfig(index, 'researchInstruction', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-mono text-xs focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                placeholder="เจาะลึกกรณีศึกษาเด่นๆ แยกหมวดหมู่ให้อ่านง่าย มีหัวข้อ General Summary, Key Themes"
                              />
                            </div>
                          </div>
                        )}

                        {/* 9. Video Generation */}
                        {act.type === 'video_generation' && (
                          <div className="space-y-4 border-l-2 border-sky-500/30 pl-4 mt-2">
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center">
                                <label className="text-slate-400 font-semibold text-xs">โครงร่างสคริปต์และข้อความเพื่อสังเคราะห์เสียง (Script Prompt Template):</label>
                                <span className="text-[10px] text-slate-500 font-mono">{"ใช้ {{notebook.response}} ได้"}</span>
                              </div>
                              <textarea
                                rows={4}
                                value={act.config.videoScriptPrompt || ''}
                                onChange={(e) => updateActionConfig(index, 'videoScriptPrompt', e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 font-mono text-xs focus:border-indigo-500 focus:outline-none transition leading-relaxed"
                                placeholder="ช่วยสรุปเนื้อหารายงานต่อไปนี้มาทำเป็นบทพากย์วิดีโอสั้นๆ:\n\n{{notebook.response}}"
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-slate-400 font-semibold block text-xs">เสียงพากย์ AI (AI Voice Actor):</label>
                                <select
                                  value={act.config.videoVoiceName || 'Zephyr'}
                                  onChange={(e) => updateActionConfig(index, 'videoVoiceName', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none text-slate-100 text-xs"
                                >
                                  <option value="Zephyr">Zephyr (Warm & Professional)</option>
                                  <option value="Kore">Kore (Male / High Tech)</option>
                                  <option value="Puck">Puck (Cheerful & Friendly)</option>
                                  <option value="Charon">Charon (Deep & Cinematic)</option>
                                  <option value="Fenrir">Fenrir (Authoritative / Bold)</option>
                                </select>
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-slate-400 font-semibold block text-xs">อัตราส่วนเฟรมภาพ (Frame Aspect Ratio):</label>
                                <select
                                  value={act.config.videoAspectRatio || '9:16'}
                                  onChange={(e) => updateActionConfig(index, 'videoAspectRatio', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none text-slate-100 text-xs"
                                >
                                  <option value="9:16">9:16 (แนวตั้ง / TikTok / Shorts)</option>
                                  <option value="16:9">16:9 (แนวนอน / YouTube Standard)</option>
                                </select>
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-slate-400 font-semibold block text-xs">สไตล์ภาพยนต์ (Visual Art Style):</label>
                                <input
                                  type="text"
                                  value={act.config.videoStyle || ''}
                                  onChange={(e) => updateActionConfig(index, 'videoStyle', e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 focus:border-indigo-500 focus:outline-none text-slate-100 text-xs"
                                  placeholder="Cinematic Hologram, Minimalist 3D Render, Anime..."
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Quick action insertion toolbox */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">➕ กดปุ่มด้านล่างเพื่อแทรกขั้นตอนการทำงานใหม่:</span>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => handleAddAction('gemini_ai')}
                  className="flex items-center gap-1.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <Sparkles size={13} />
                  <span>🧠 ร่างเนื้อหาด้วย AI (Gemini)</span>
                </button>
                <button
                  onClick={() => handleAddAction('line_notify')}
                  className="flex items-center gap-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <MessageSquare size={13} />
                  <span>💬 แจ้งเตือนแชท LINE Notify</span>
                </button>
                <button
                  onClick={() => handleAddAction('facebook_post')}
                  className="flex items-center gap-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <Facebook size={13} />
                  <span>🔵 โพสต์อัปเดต Facebook Page</span>
                </button>
                <button
                  onClick={() => handleAddAction('tiktok_post')}
                  className="flex items-center gap-1.5 bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 border border-pink-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <Video size={13} />
                  <span>🎵 ร่างวิดีโอสคริปต์ TikTok</span>
                </button>
                <button
                  onClick={() => handleAddAction('youtube_post')}
                  className="flex items-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <Video size={13} className="text-red-400" />
                  <span>📺 อัปโหลดวิดีโอ YouTube</span>
                </button>
                <button
                  onClick={() => handleAddAction('webhook_out')}
                  className="flex items-center gap-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <Globe size={13} />
                  <span>🌐 ยิงส่ง Webhook (HTTP Out)</span>
                </button>
                <button
                  onClick={() => handleAddAction('email_send')}
                  className="flex items-center gap-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <Mail size={13} />
                  <span>📧 ส่งอีเมลอัตโนมัติ (Email Alert)</span>
                </button>
                <button
                  onClick={() => handleAddAction('notebook_research')}
                  className="flex items-center gap-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <Search size={13} />
                  <span>🔎 ค้นหาและเตรียมข้อมูลด้วย NotebookLM</span>
                </button>
                <button
                  onClick={() => handleAddAction('video_generation')}
                  className="flex items-center gap-1.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <Video size={13} className="text-sky-400" />
                  <span>🎬 สร้างวิดีโอและบทพากย์อัจฉริยะ (AI Video)</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Flow Testing and Realtime Social Previews */}
        <div className="space-y-6">
          
          {/* Test run console */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-white font-bold text-sm flex items-center gap-2">
              <Play size={15} className="text-indigo-400" />
              <span>แผงควบคุมทดสอบบอร์ดรันงาน</span>
            </h3>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">ป้อนข้อมูล JSON ขาเข้าทริกเกอร์ (Input JSON):</span>
                <button 
                  onClick={() => {
                    const sample = '{\n  "title": "ระบบดาวน์",\n  "severity": "วิกฤต",\n  "details": "Server CPU 98% Overload"\n}';
                    setTestPayload(sample);
                  }}
                  className="text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  โหลดชุดจำลองอื่น
                </button>
              </div>
              
              <textarea
                rows={5}
                value={testPayload}
                onChange={(e) => setTestPayload(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-indigo-300 focus:outline-none focus:border-indigo-500 transition leading-relaxed"
              />
            </div>

            <button
              onClick={handleRunTest}
              disabled={isTesting}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-700/50 disabled:cursor-not-allowed text-white font-bold text-xs py-3 rounded-xl transition shadow-lg active:scale-98"
            >
              <Play size={12} className="fill-current animate-pulse" />
              <span>{isTesting ? 'กำลังประมวลผลขั้นตอน AI...' : 'ยิงสั่งรันงานและอัปเดตโมดูล'}</span>
            </button>

            {/* Live step outputs indicator */}
            {testResult && (
              <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-xs">สถานะรอบรันล่าสุุด:</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    testResult.status === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {testResult.status === 'success' ? 'ประมวลผลสำเร็จ' : 'ล้มเหลว'}
                  </span>
                </div>

                <div className="space-y-2 text-[11px] leading-relaxed">
                  {testResult.steps.map((st, i) => (
                    <div key={st.nodeId} className="flex items-start gap-2 border-b border-slate-900/60 pb-1.5 last:border-0 last:pb-0">
                      {st.status === 'success' ? (
                        <CheckCircle size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={14} className="text-rose-400 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-semibold text-slate-200">{i+1}. {st.nodeName}</p>
                        {st.status === 'failed' && (
                          <p className="text-[10px] text-rose-300 leading-tight mt-0.5">{st.error}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Realtime Live Visual Preview Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-white font-bold text-sm flex items-center gap-2">
              <Eye size={16} className="text-indigo-400" />
              <span>หน้าจอพรีวิวจริง (Real-Time Previews)</span>
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              ส่องดูผลลัพธ์การเขียนและจัดระเบียบคอนเทนต์ที่จะโพสต์จริง โดยระบบจำลองหน้าตา UI ของแพลตฟอร์มต่างๆ ให้เห็นได้ทันที
            </p>

            <div className="space-y-6 pt-2 flex flex-col items-center">
              {/* Conditional Facebook preview */}
              {actions.some(a => a.type === 'facebook_post') && (
                <div className="w-full space-y-2 border-t border-slate-800/80 pt-4 first:border-0 first:pt-0">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">📷 หน้าฟีด Facebook Page:</span>
                  <FacebookPreview pageName="My Business Page" content={getFBOutput()} />
                </div>
              )}

              {/* Conditional TikTok preview */}
              {actions.some(a => a.type === 'tiktok_post') && (
                <div className="w-full space-y-2 border-t border-slate-800/80 pt-4 first:border-0 first:pt-0 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider self-start block">🎵 สกรีนโมบายล์ TikTok:</span>
                  <TikTokPreview title={getTikTokTitleOutput()} description={getTikTokOutput()} />
                </div>
              )}

              {/* Conditional Line chat preview */}
              {actions.some(a => a.type === 'line_notify') && (
                <div className="w-full space-y-2 border-t border-slate-800/80 pt-4 first:border-0 first:pt-0 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider self-start block">💬 ห้องแชทแอป LINE Notify:</span>
                  <LineNotifyPreview message={getLineOutput()} />
                </div>
              )}

              {/* Conditional YouTube preview */}
              {actions.some(a => a.type === 'youtube_post') && (
                <div className="w-full space-y-2 border-t border-slate-800/80 pt-4 first:border-0 first:pt-0 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider self-start block">📺 วิดีโอ YouTube Player:</span>
                  <YouTubePreview 
                    title={getYouTubeTitleOutput()} 
                    description={getYouTubeOutput()} 
                    videoUrl={getYouTubeVideoUrlOutput()} 
                  />
                </div>
              )}

              {/* Conditional Email previews */}
              {actions.filter(a => a.type === 'email_send').map((node, i) => (
                <div key={node.id} className="w-full space-y-2 border-t border-slate-800/80 pt-4 first:border-0 first:pt-0 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider self-start block">
                    📧 หน้าจออีเมลจำลอง ({node.name}):
                  </span>
                  <EmailPreview 
                    from={getEmailFromOutput(node)}
                    to={getEmailToOutput(node)}
                    subject={getEmailSubjectOutput(node)}
                    body={getEmailBodyOutput(node)}
                    serviceType={node.config.emailServiceType || 'smtp'}
                    smtpHost={node.config.emailSmtpHost}
                    apiService={node.config.emailApiService}
                  />
                </div>
              ))}

              {/* Conditional Notebook Research preview */}
              {actions.some(a => a.type === 'notebook_research') && (
                <div className="w-full space-y-2 border-t border-slate-800/80 pt-4 first:border-0 first:pt-0 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider self-start block">🔎 รายงานวิจัยสไตล์ NotebookLM:</span>
                  <NotebookResearchPreview 
                    topic={getNotebookTopicOutput() || actions.find(a => a.type === 'notebook_research')?.config.researchTopic || 'สืบค้นข้อมูลเชิงลึก'} 
                    text={getNotebookTextOutput()} 
                    sources={getNotebookSourcesOutput()} 
                  />
                </div>
              )}

              {/* Conditional Video Generation preview */}
              {actions.filter(a => a.type === 'video_generation').map((node) => (
                <div key={node.id} className="w-full space-y-2 border-t border-slate-800/80 pt-4 first:border-0 first:pt-0 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider self-start block">🎬 เครื่องเล่นวิดีโอจำลอง AI Video ({node.name}):</span>
                  <VideoPlayerPreview 
                    storyboard={getVideoStoryboardOutput()} 
                    voiceName={getVideoVoiceOutput(node)} 
                    aspectRatio={getVideoAspectRatioOutput(node)} 
                    style={getVideoStyleOutput(node)} 
                    base64Audio={getVideoAudioOutput()} 
                  />
                </div>
              ))}

              {/* Dynamic Multi-Account Distribution Panel */}
              {actions.some(a => ['facebook_post', 'tiktok_post', 'youtube_post'].includes(a.type)) && (
                <div className="w-full border-t border-slate-800/85 pt-4">
                  <MultiAccountStatus 
                    facebookCount={10} 
                    tiktokCount={5} 
                    youtubeCount={3} 
                    postFrequencyDays={30}
                  />
                </div>
              )}

              {/* Empty state of preview */}
              {!actions.some(a => ['facebook_post', 'tiktok_post', 'youtube_post', 'line_notify', 'email_send', 'notebook_research', 'video_generation'].includes(a.type)) && (
                <div className="text-center py-6 text-slate-500 text-xs">
                  ไม่มีหัวข้อแอ็กชัน Facebook, TikTok, YouTube, LINE Notify, Email Alert, NotebookLM หรือ AI Video จึงไม่มีการแสดงตัวอย่างจำลอง UI ขึ้นในหน้านี้
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
