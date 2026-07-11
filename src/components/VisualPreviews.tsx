import React from 'react';
import { ThumbsUp, MessageCircle, Share2, Heart, Music, Send, MessageSquare } from 'lucide-react';

interface FacebookPreviewProps {
  pageName: string;
  content: string;
}

export const FacebookPreview: React.FC<FacebookPreviewProps> = ({ pageName, content }) => {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 max-w-md w-full shadow-lg font-sans">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
          {pageName.charAt(0)}
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm hover:underline cursor-pointer">{pageName || 'My Page'}</h4>
          <span className="text-slate-400 text-xs flex items-center gap-1">
            Just now · <span className="text-[10px]">🌐</span>
          </span>
        </div>
      </div>

      <div className="text-slate-100 text-sm whitespace-pre-wrap mb-4 max-h-60 overflow-y-auto pr-1">
        {content || 'ไม่มีข้อความโพสต์'}
      </div>

      <div className="flex items-center justify-between text-slate-400 text-xs py-2 border-t border-b border-slate-800">
        <button className="flex items-center gap-2 hover:text-blue-500 transition">
          <ThumbsUp size={16} />
          <span>ถูกใจ</span>
        </button>
        <button className="flex items-center gap-2 hover:text-slate-200 transition">
          <MessageCircle size={16} />
          <span>แสดงความคิดเห็น</span>
        </button>
        <button className="flex items-center gap-2 hover:text-slate-200 transition">
          <Share2 size={16} />
          <span>แชร์</span>
        </button>
      </div>
    </div>
  );
};

interface TikTokPreviewProps {
  title: string;
  description: string;
}

export const TikTokPreview: React.FC<TikTokPreviewProps> = ({ title, description }) => {
  return (
    <div className="relative bg-slate-950 rounded-3xl border-8 border-slate-800 p-4 max-w-[280px] w-full aspect-[9/16] shadow-xl overflow-hidden font-sans text-white flex flex-col justify-between">
      {/* Phone status bar */}
      <div className="flex justify-between items-center text-[10px] text-slate-400 px-2">
        <span>09:41</span>
        <div className="flex items-center gap-1">
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Top tabs */}
      <div className="flex justify-center gap-4 text-xs font-semibold py-1">
        <span className="text-slate-400">Following</span>
        <span className="border-b-2 border-white pb-1">For You</span>
      </div>

      {/* Main visual center area */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-0 rounded-xl" />
        
        {/* Play icon placeholder */}
        <div className="w-16 h-16 rounded-full bg-black/40 border border-white/20 flex items-center justify-center z-10 backdrop-blur-sm cursor-pointer hover:scale-105 transition">
          <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" />
        </div>

        {/* Video script visual block */}
        <div className="w-full max-h-36 overflow-y-auto bg-slate-900/90 border border-white/10 p-2.5 rounded-lg text-[10px] text-emerald-400 font-mono z-10 mt-auto mb-2 backdrop-blur-sm">
          <div className="text-white font-bold mb-1 border-b border-white/10 pb-1">🎬 บทพากย์/สคริปต์วิดีโอ:</div>
          <p className="whitespace-pre-wrap">{description || 'รอสร้างสคริปต์...'}</p>
        </div>
      </div>

      {/* Right side interaction bar */}
      <div className="absolute right-2 bottom-20 flex flex-col items-center gap-4 z-10">
        <div className="flex flex-col items-center">
          <div className="w-9 h-9 rounded-full bg-pink-500 border border-white flex items-center justify-center text-xs font-bold text-white shadow-md">
            AI
          </div>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <div className="w-9 h-9 rounded-full bg-slate-900/60 flex items-center justify-center cursor-pointer hover:text-red-500 transition">
            <Heart size={20} fill="currentColor" />
          </div>
          <span className="text-[10px] text-slate-300">12.5K</span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <div className="w-9 h-9 rounded-full bg-slate-900/60 flex items-center justify-center cursor-pointer">
            <MessageSquare size={18} />
          </div>
          <span className="text-[10px] text-slate-300">432</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-800 animate-spin flex items-center justify-center border border-white/20">
          <Music size={14} className="text-slate-300" />
        </div>
      </div>

      {/* Bottom overlay info */}
      <div className="z-10 px-2 pb-2">
        <h5 className="font-bold text-xs">@autoflow_creator</h5>
        <p className="text-[10px] text-slate-300 line-clamp-2 mt-0.5">
          {title || 'หัวข้อโพสต์ TikTok'}
        </p>
        <div className="flex items-center gap-1.5 mt-1 text-[9px] text-slate-300 bg-black/30 w-max px-2 py-0.5 rounded-full">
          <Music size={10} />
          <span className="truncate max-w-[100px]">Original Sound - AI Creator</span>
        </div>
      </div>
    </div>
  );
};

interface LineNotifyPreviewProps {
  message: string;
}

export const LineNotifyPreview: React.FC<LineNotifyPreviewProps> = ({ message }) => {
  return (
    <div className="bg-[#5b78a6] rounded-2xl border border-slate-700 max-w-sm w-full p-4 shadow-lg font-sans text-slate-900">
      <div className="text-center text-white/70 text-xs font-semibold mb-3">Line Notify Room</div>

      <div className="flex gap-2.5 items-start">
        {/* Line Notify green icon */}
        <div className="w-10 h-10 rounded-full bg-[#39b54a] flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
          LINE
        </div>

        <div className="flex-1">
          <div className="text-white text-xs font-semibold mb-1">LINE Notify</div>
          
          <div className="relative bg-[#ffffff] text-slate-800 text-sm p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[90%] whitespace-pre-wrap break-all inline-block">
            {message || 'กรุณาใส่ข้อความแจ้งเตือน'}
          </div>
          
          <span className="text-white/50 text-[9px] ml-1.5 align-bottom">09:41</span>
        </div>
      </div>

      {/* Send message bottom bar placeholder */}
      <div className="flex items-center gap-2 mt-4 bg-black/10 rounded-full px-3 py-1.5 border border-white/10">
        <input 
          disabled 
          type="text" 
          placeholder="ส่งข้อความจำลอง..." 
          className="bg-transparent border-none text-xs text-white/80 placeholder-white/40 focus:outline-none flex-1"
        />
        <Send size={12} className="text-white/60" />
      </div>
    </div>
  );
};

interface YouTubePreviewProps {
  title: string;
  description: string;
  videoUrl?: string;
}

export const YouTubePreview: React.FC<YouTubePreviewProps> = ({ title, description, videoUrl }) => {
  return (
    <div className="bg-zinc-950 text-white rounded-xl border border-zinc-800 overflow-hidden max-w-md w-full shadow-lg font-sans">
      {/* Header bar styled like YouTube Desktop */}
      <div className="bg-zinc-900 px-4 py-2.5 flex items-center gap-2 border-b border-zinc-800">
        <span className="text-red-600 font-extrabold text-sm tracking-tighter">YouTube</span>
        <span className="text-[10px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded uppercase font-mono">Shorts & Video Creator</span>
      </div>

      {/* Embedded style simulated player */}
      <div className="relative aspect-video bg-zinc-900 flex items-center justify-center overflow-hidden">
        {videoUrl ? (
          <video 
            src={videoUrl} 
            className="w-full h-full object-cover" 
            controls 
            muted 
            loop 
            playsInline
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-tr from-red-950/40 via-zinc-900 to-zinc-900 flex flex-col items-center justify-center p-4">
            {/* Animated play button */}
            <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center hover:scale-105 transition cursor-pointer">
              <div className="w-0 h-0 border-t-6 border-t-transparent border-l-10 border-l-white border-b-6 border-b-transparent ml-0.5" />
            </div>
            <span className="text-[10px] text-zinc-500 mt-3 font-mono">Simulated Video Player</span>
          </div>
        )}
      </div>

      {/* Metadata layout */}
      <div className="p-4 space-y-2">
        <h4 className="text-sm font-bold text-zinc-100 line-clamp-1">{title || 'วิดีโอแนะนำจาก AI'}</h4>
        <div className="flex items-center gap-2 text-[10px] text-zinc-400">
          <span className="text-red-500 font-semibold">AI Generated</span>
          <span>•</span>
          <span>1,200 views</span>
          <span>•</span>
          <span>Just now</span>
        </div>

        {/* Video description collapse style */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-[11px] leading-relaxed text-zinc-300 max-h-24 overflow-y-auto font-mono">
          <span className="text-[10px] font-bold text-zinc-400 block mb-1">คำอธิบายวิดีโอ (Description):</span>
          <p className="whitespace-pre-wrap">{description || 'รายละเอียดสคริปต์วิดีโอที่กำหนดไว้ในขั้นตอน...'}</p>
        </div>
      </div>
    </div>
  );
};

interface MultiAccountStatusProps {
  facebookCount?: number;
  tiktokCount?: number;
  youtubeCount?: number;
  postFrequencyDays?: number;
}

export const MultiAccountStatus: React.FC<MultiAccountStatusProps> = ({ 
  facebookCount = 10, 
  tiktokCount = 5, 
  youtubeCount = 3, 
  postFrequencyDays = 30 
}) => {
  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 w-full text-xs font-sans space-y-3.5">
      <div className="flex justify-between items-center">
        <div>
          <h5 className="text-white font-bold text-xs flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>ช่องทางการกระจายเนื้อหาแบบ Multi-Account</span>
          </h5>
          <p className="text-[10px] text-slate-400 mt-0.5">ระบบจะแจกจ่ายข้อมูลโพสต์/วิดีโอไปยังทุกบัญชีที่เชื่อมต่อไว้พร้อมกัน</p>
        </div>
        <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">
          ACTIVE {postFrequencyDays} DAYS
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-slate-950/60 border border-blue-500/10 rounded-lg p-2.5">
          <span className="text-blue-400 text-lg font-black block">{facebookCount}</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">Facebook Pages</span>
        </div>
        <div className="bg-slate-950/60 border border-pink-500/10 rounded-lg p-2.5">
          <span className="text-pink-400 text-lg font-black block">{tiktokCount}</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">TikTok Users</span>
        </div>
        <div className="bg-slate-950/60 border border-red-500/10 rounded-lg p-2.5">
          <span className="text-red-400 text-lg font-black block">{youtubeCount}</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">YouTube Channels</span>
        </div>
      </div>

      <div className="bg-indigo-950/15 border border-indigo-500/15 p-2.5 rounded-lg text-[10px] text-indigo-300 leading-relaxed">
        💡 <strong className="text-white">แผนการรันอัตโนมัติ 1 เดือน:</strong> เมื่อทริกเกอร์ Scheduler สั่งทำงานครบทุกรอบ ระบบจะยิงข้อความสคริปต์และอัปโหลดไฟล์วิดีโอจำลองเข้า API ทั้งหมด {facebookCount + tiktokCount + youtubeCount} บัญชีเป็นเวลา {postFrequencyDays} วันอย่างสม่ำเสมอโดยไม่ต้องทำมือทีละเครื่อง!
      </div>
    </div>
  );
};

interface EmailPreviewProps {
  from: string;
  to: string;
  subject: string;
  body: string;
  serviceType: 'smtp' | 'api_service';
  smtpHost?: string;
  apiService?: string;
}

export const EmailPreview: React.FC<EmailPreviewProps> = ({ 
  from, 
  to, 
  subject, 
  body, 
  serviceType,
  smtpHost = 'smtp.mailtrap.io',
  apiService = 'resend'
}) => {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden max-w-md w-full shadow-lg font-sans text-xs">
      {/* Top browser/mail client control bar */}
      <div className="bg-slate-950 px-4 py-3 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
        </div>
        <div className="text-[10px] font-mono text-slate-400 font-medium">
          {serviceType === 'smtp' ? `SMTP: ${smtpHost}` : `API Service: ${apiService}`}
        </div>
        <div className="w-6" /> {/* Spacer */}
      </div>

      {/* Email header fields */}
      <div className="p-4 border-b border-slate-800/80 bg-slate-950/40 space-y-2">
        <div className="flex items-start gap-1">
          <span className="text-slate-500 font-semibold w-12 shrink-0">From:</span>
          <span className="text-slate-300 font-mono break-all bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800/50">
            {from || 'noreply@autoflow.io'}
          </span>
        </div>
        <div className="flex items-start gap-1">
          <span className="text-slate-500 font-semibold w-12 shrink-0">To:</span>
          <span className="text-slate-300 font-mono break-all bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800/50">
            {to || 'receiver@example.com'}
          </span>
        </div>
        <div className="flex items-start gap-1 pt-1">
          <span className="text-slate-500 font-semibold w-12 shrink-0">Subject:</span>
          <span className="text-white font-bold break-words">
            {subject || 'หัวข้อจดหมายตอบกลับอัตโนมัติ'}
          </span>
        </div>
      </div>

      {/* Email body visual canvas */}
      <div className="p-5 bg-white text-slate-800 min-h-[180px] max-h-[300px] overflow-y-auto leading-relaxed whitespace-pre-wrap font-sans text-xs select-text">
        {body || 'ป้อนโครงร่างรูปแบบหรือข้อความจำลองที่จะนำมาแสดงผลที่นี่...'}
      </div>

      {/* Email footer actions */}
      <div className="bg-slate-950/80 border-t border-slate-800 px-4 py-2.5 flex items-center justify-between text-[10px] text-slate-400">
        <span>📧 AutoFlow Dynamic Template Engine</span>
        <span className="text-emerald-400 font-mono font-medium flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Ready to send
        </span>
      </div>
    </div>
  );
};

interface NotebookResearchPreviewProps {
  topic: string;
  text: string;
  sources: Array<{ title: string; uri: string }>;
}

export const NotebookResearchPreview: React.FC<NotebookResearchPreviewProps> = ({ topic, text, sources = [] }) => {
  return (
    <div className="bg-[#0f172a] rounded-2xl border border-indigo-900/40 p-5 max-w-lg w-full shadow-2xl font-sans text-slate-100 flex flex-col gap-4 relative overflow-hidden">
      {/* Glow decorative background */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-2xl pointer-events-none" />
      
      {/* Title bar resembling NotebookLM */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center font-bold text-white text-xs shadow-md">
            LM
          </div>
          <div>
            <h4 className="text-white font-bold text-xs">Notebook AI Research</h4>
            <p className="text-[10px] text-slate-400 font-medium">Google Search Grounding Active</p>
          </div>
        </div>
        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-semibold border border-emerald-500/20 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> SYNTHESIZED
        </span>
      </div>

      {/* Searched Topic */}
      <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-3">
        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">หัวข้อที่ทำการศึกษา (Research Topic)</span>
        <h5 className="text-white font-semibold text-sm mt-0.5">{topic || 'กำลังโหลดหัวข้อวิจัย...'}</h5>
      </div>

      {/* Reference Sources */}
      <div className="space-y-1.5">
        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">🔍 แหล่งอ้างอิงล่าสุดจากเว็บบอร์ด (Sources: {sources.length})</span>
        <div className="flex gap-2 overflow-x-auto pb-1.5 max-w-full">
          {sources.length > 0 ? (
            sources.map((src, idx) => (
              <a 
                key={idx} 
                href={src.uri} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-slate-950/60 hover:bg-slate-950 hover:text-indigo-400 border border-slate-800/80 rounded-lg px-2.5 py-1.5 text-[10px] text-slate-300 font-medium whitespace-nowrap flex items-center gap-1 shrink-0 transition"
              >
                <span>🌐 {src.title.length > 20 ? src.title.slice(0, 20) + '...' : src.title}</span>
              </a>
            ))
          ) : (
            <div className="text-xs text-slate-500 py-1 italic">กำลังสืบค้นอินเทอร์เน็ตเพื่อหาประเด็นใหม่...</div>
          )}
        </div>
      </div>

      {/* Synthesized Output content block */}
      <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3.5 space-y-2.5 max-h-[220px] overflow-y-auto leading-relaxed text-xs">
        <span className="text-[9px] text-indigo-400 font-bold uppercase tracking-wider block border-b border-indigo-950/60 pb-1">📚 เอกสารผลลัพธ์การรวบรวม (Compiled Documents)</span>
        <div className="text-slate-300 whitespace-pre-wrap font-mono leading-relaxed text-[11px]">
          {text || 'รอการทดสอบเพื่อดึงผลสรุปการวิจัยสไตล์ NotebookLM...'}
        </div>
      </div>

      {/* Action button */}
      <div className="flex justify-between items-center text-[10px] text-slate-500 border-t border-slate-800/60 pt-3">
        <span>🤖 ข้อมูลเชื่อมต่อกับ Prompt ล่าสุด</span>
        <span className="text-indigo-400 font-semibold font-mono bg-indigo-500/5 border border-indigo-500/10 px-2 py-0.5 rounded">
          {'{{notebook.response}}'}
        </span>
      </div>
    </div>
  );
};

interface StoryboardScene {
  scene: number;
  visual: string;
  narration: string;
}

interface VideoPlayerPreviewProps {
  storyboard: StoryboardScene[];
  voiceName: string;
  aspectRatio: '16:9' | '9:16';
  style: string;
  base64Audio?: string;
}

export const VideoPlayerPreview: React.FC<VideoPlayerPreviewProps> = ({
  storyboard = [],
  voiceName = 'Zephyr',
  aspectRatio = '9:16',
  style = 'Cinematic Hologram',
  base64Audio = ''
}) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [activeSceneIdx, setActiveSceneIdx] = React.useState(0);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveSceneIdx((prev) => {
          const currentStoryboard = storyboard.length > 0 ? storyboard : [
            { scene: 1, visual: `A sleek futuristic workspace, ${style} style`, narration: 'เตรียมตัวรับมือกับอนาคตของการทำงานอัตโนมัติ' },
            { scene: 2, visual: `Futuristic AI neural networks networking seamlessly, ${style} style`, narration: 'วิจัยลึก ดึงจุดสำคัญสไตล์ Notebook LM' },
            { scene: 3, visual: `Neon visual success screen, dynamic charts rising, ${style} style`, narration: 'โพสต์ลงโซเชียลมีเดียได้ทันที อัปโหลดอัตโนมัติ!' }
          ];
          if (prev >= currentStoryboard.length - 1) {
            setIsPlaying(false);
            if (audioRef.current) {
              audioRef.current.pause();
              audioRef.current.currentTime = 0;
            }
            return 0;
          }
          return prev + 1;
        });
      }, 4000); // Transition scenes every 4 seconds
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, storyboard, style]);

  const togglePlay = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      if (base64Audio && audioRef.current) {
        audioRef.current.play().catch(err => console.log("Audio play error:", err));
      }
    } else {
      setIsPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
  };

  const defaultStoryboard: StoryboardScene[] = [
    { scene: 1, visual: `A sleek futuristic workspace, ${style} style`, narration: 'เตรียมตัวรับมือกับอนาคตของการทำงานอัตโนมัติ' },
    { scene: 2, visual: `Futuristic AI neural networks networking seamlessly, ${style} style`, narration: 'วิจัยลึก ดึงจุดสำคัญสไตล์ Notebook LM' },
    { scene: 3, visual: `Neon visual success screen, dynamic charts rising, ${style} style`, narration: 'โพสต์ลงโซเชียลมีเดียได้ทันที อัปโหลดอัตโนมัติ!' }
  ];

  const scenes = storyboard && storyboard.length > 0 ? storyboard : defaultStoryboard;
  const activeScene = scenes[activeSceneIdx] || scenes[0];

  return (
    <div className="bg-slate-950 rounded-3xl border-8 border-slate-800 p-4 max-w-[280px] w-full shadow-2xl relative overflow-hidden font-sans text-white flex flex-col justify-between"
         style={{ aspectRatio: aspectRatio === '16:9' ? '16/9' : '9/16', minHeight: aspectRatio === '16:9' ? '200px' : '450px' }}>
      
      {/* Audio Element */}
      {base64Audio && (
        <audio 
          ref={audioRef} 
          src={`data:audio/mp3;base64,${base64Audio}`} 
          onEnded={() => {
            setIsPlaying(false);
            setActiveSceneIdx(0);
          }}
        />
      )}

      {/* Header Info */}
      <div className="z-10 flex justify-between items-center text-[10px] text-slate-400 bg-slate-900/80 px-2 py-1 rounded-full backdrop-blur-sm">
        <span className="font-mono flex items-center gap-1 text-[8px]">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> AI VIDEO GENERATOR
        </span>
        <span className="text-[8px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded">
          {style} · {aspectRatio}
        </span>
      </div>

      {/* Simulated Video Frame Canvas */}
      <div className="flex-1 flex flex-col items-center justify-center relative mt-2 mb-2 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-indigo-950/10 to-black/80 z-0" />
        
        {/* Render a beautiful abstract visual mockup or text */}
        <div className="z-10 text-center p-3 flex flex-col items-center justify-center h-full gap-2">
          {/* Animated visual representation */}
          <div className="w-12 h-12 rounded-full bg-indigo-500/10 border-2 border-indigo-400/40 flex items-center justify-center text-xs text-indigo-400 animate-pulse font-bold">
            🎬 #{activeScene.scene}
          </div>
          
          <div className="space-y-1 mt-1 px-1">
            <span className="text-[7px] text-indigo-400 font-bold uppercase tracking-widest block">คำอธิบายฉาก (Scene Prompt)</span>
            <p className="text-[9px] text-slate-300 italic leading-snug line-clamp-3">"{activeScene.visual}"</p>
          </div>
        </div>

        {/* Caption Overlay */}
        <div className="absolute bottom-2 left-2 right-2 bg-black/60 border border-slate-800/80 backdrop-blur-sm p-2 rounded-lg text-center z-10">
          <p className="text-[9px] text-white font-medium whitespace-pre-wrap">{activeScene.narration}</p>
        </div>
      </div>

      {/* Control overlay */}
      <div className="z-10 bg-slate-900/80 border border-slate-800 p-2 rounded-xl space-y-1.5 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <button 
            onClick={togglePlay}
            className="flex items-center justify-center gap-1.5 bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white font-bold text-[9px] px-2.5 py-1.5 rounded-lg transition-all w-full shadow-lg"
          >
            {isPlaying ? '⏸ หยุดเล่น' : '▶ เล่นตัวอย่างวิดีโอ'}
          </button>
        </div>

        <div className="flex justify-between items-center text-[7px] text-slate-400 font-mono">
          <span>เสียง: {voiceName}</span>
          <span className="text-emerald-400">{base64Audio ? '🔊 มีเสียงพากย์ Real-TTS' : '🔇 สังเคราะห์เสียงจำลอง'}</span>
        </div>
      </div>
    </div>
  );
};

