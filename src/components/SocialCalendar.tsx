import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, Clock, Share2, Plus, Sparkles, Filter, 
  ChevronLeft, ChevronRight, Eye, Play, CheckCircle, Clock3, AlertCircle, FileText
} from 'lucide-react';

interface ScheduledPost {
  id: string;
  title: string;
  platform: 'facebook' | 'tiktok' | 'youtube';
  scheduledTime: string;
  status: 'published' | 'queued' | 'draft';
  script: string;
  voiceName?: string;
  aspectRatio?: string;
}

export const SocialCalendar: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'facebook' | 'tiktok' | 'youtube'>('all');
  const [selectedDate, setSelectedDate] = useState<number | null>(9); // Default to July 9th (today in metadata)
  const [currentMonth, setCurrentMonth] = useState('กรกฎาคม 2026');

  // Simulated list of scheduled posts for July 2026
  const initialScheduledPosts: ScheduledPost[] = [
    {
      id: 'p1',
      title: '3 ขอบเขตความปลอดภัย AI ในปี 2026',
      platform: 'facebook',
      scheduledTime: '2026-07-01T08:00:00Z',
      status: 'published',
      script: '💡 วันนี้เรามารู้จักขอบเขตความปลอดภัยของ AI กันครับ... #AI2026 #SmartAutomation'
    },
    {
      id: 'p2',
      title: 'พามารู้จักเครื่องมือนายหน้า TikTok ยุคใหม่',
      platform: 'tiktok',
      scheduledTime: '2026-07-05T12:30:00Z',
      status: 'published',
      script: 'สคริปต์สั้น: "รู้ไหมครับ? ว่าคุณก็เป็นครีเอเตอร์สายเทคได้โดยไม่ต้องเปิดหน้า!" [ฉาก 1: ภาพเรนเดอร์แท็บเล็ตสวยๆ]'
    },
    {
      id: 'p3',
      title: 'รีวิวฟีเจอร์ NotebookLM แหล่งอ้างอิงอัจฉริยะ',
      platform: 'youtube',
      scheduledTime: '2026-07-08T18:00:00Z',
      status: 'published',
      script: 'สวัสดีครับแฟนๆ ช่อง AutoFlow วันนี้เรามาศึกษาฟีเจอร์ล่าสุดของ NotebookLM กันแบบละเอียดยิบ...'
    },
    {
      id: 'p4',
      title: 'อัปเดตเทรนด์ AI และอาชีพใหม่ในทศวรรษหน้า',
      platform: 'tiktok',
      scheduledTime: '2026-07-09T14:00:00Z',
      status: 'published',
      script: 'สรุปเทรนด์งานวิจัย AI ทั่วโลกในปี 2026! อาชีพ Prompt Engineer และ AI Agent Designer จะกลายเป็นสายหลัก...'
    },
    {
      id: 'p5',
      title: 'แจกสูตรโพสต์คอนเทนต์แบบมัลติแชนแนลเพื่อปั้นยอดขาย',
      platform: 'facebook',
      scheduledTime: '2026-07-09T20:30:00Z',
      status: 'queued',
      script: '📣 แจกฟรีสูตรเด็ดทำมัลติแชนแนลแบรนด์ดิ้ง! โพสต์ตัวเดียว ดึงยอดชมจาก 3 โซเชียลหลัก...'
    },
    {
      id: 'p6',
      title: 'เทคโนโลยีการทำเงินด้วยเวิร์กโฟลว์ AI ไร้โค้ด',
      platform: 'youtube',
      scheduledTime: '2026-07-12T19:00:00Z',
      status: 'queued',
      script: 'คลิปนี้เจาะลึกวิธีการออกแบบและประยุกต์ใช้ AutoFlow เพื่อจัดการแชร์ลิงก์ Affiliate อัตโนมัติ'
    },
    {
      id: 'p7',
      title: 'แคปชั่นกระตุ้นไอเดียสู้ชีวิตวันจันทร์หน้า',
      platform: 'facebook',
      scheduledTime: '2026-07-13T07:30:00Z',
      status: 'draft',
      script: '🌱 สวัสดีเช้าวันจันทร์! ก้าวออกจาก comfort zone เล็กๆ น้อยๆ วันนี้ เพื่อความสำเร็จในอนาคตนะทุกคน'
    },
    {
      id: 'p8',
      title: 'สาธิต AI Video 3 ฉากสไตล์ Cinematic Hologram',
      platform: 'tiktok',
      scheduledTime: '2026-07-15T15:00:00Z',
      status: 'queued',
      script: 'สคริปต์พูด: "นี่คือภาพจำลองโฮโลแกรมสัญชาติไทยแท้ที่สร้างด้วย AI!" [ฉาก 1: เอฟเฟกต์แสงไฟโฮโลแกรมสีน้ำเงินนีออน]'
    }
  ];

  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>(initialScheduledPosts);

  // Filter posts based on platform
  const filteredPosts = scheduledPosts.filter(
    p => selectedPlatform === 'all' || p.platform === selectedPlatform
  );

  // Helper to extract the day of the month from ISO string (Assuming July 2026)
  const getDayFromISO = (isoStr: string) => {
    return new Date(isoStr).getDate();
  };

  // Get posts scheduled for a specific day
  const getPostsForDay = (day: number) => {
    return filteredPosts.filter(p => getDayFromISO(p.scheduledTime) === day);
  };

  const selectedDayPosts = scheduledPosts.filter(p => getDayFromISO(p.scheduledTime) === selectedDate);

  // Calendar configuration
  // July 2026 starts on a Wednesday (3rd column in a 0-indexed Sun-Sat week)
  const daysInJuly = 31;
  const startOffset = 3; 

  const handleSimulatePublish = (postId: string) => {
    setScheduledPosts(prev => 
      prev.map(p => p.id === postId ? { ...p, status: 'published' } : p)
    );
    alert('จำลองการสั่งโพสต์ไปยังหน้าจอโซเชียลมีเดียที่เลือกสำเร็จ!');
  };

  return (
    <div className="space-y-6 font-sans text-slate-100">
      
      {/* Upper header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <CalendarIcon className="text-indigo-400" size={22} />
            <span>ปฏิทินวางแผนสื่อและเครื่องมือตั้งเวลาโพสต์ (Smart Social Calendar)</span>
          </h2>
          <p className="text-slate-400 text-xs mt-0.5">บริหารจัดการคอนเทนต์บทพากย์วิดีโอ คลิปสั้น และบทความโพสต์ลงโซเชียลของคุณอย่างเป็นสัดส่วน</p>
        </div>

        {/* Platform filter controls */}
        <div className="flex items-center gap-2 self-stretch md:self-auto">
          <div className="flex bg-slate-900 border border-slate-800 p-0.5 rounded-xl text-xs font-semibold">
            <button 
              onClick={() => setSelectedPlatform('all')}
              className={`px-3 py-1.5 rounded-lg transition ${selectedPlatform === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              ทั้งหมด
            </button>
            <button 
              onClick={() => setSelectedPlatform('facebook')}
              className={`px-3 py-1.5 rounded-lg transition ${selectedPlatform === 'facebook' ? 'bg-blue-600/20 text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Facebook
            </button>
            <button 
              onClick={() => setSelectedPlatform('tiktok')}
              className={`px-3 py-1.5 rounded-lg transition ${selectedPlatform === 'tiktok' ? 'bg-pink-600/20 text-pink-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              TikTok
            </button>
            <button 
              onClick={() => setSelectedPlatform('youtube')}
              className={`px-3 py-1.5 rounded-lg transition ${selectedPlatform === 'youtube' ? 'bg-red-600/20 text-red-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              YouTube
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Calendar Grid Panel */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-white">{currentMonth}</span>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-500/20 font-semibold uppercase tracking-wide">
                Active Queue
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-1.5 bg-slate-950 border border-slate-800 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition active:scale-95">
                <ChevronLeft size={14} />
              </button>
              <button className="p-1.5 bg-slate-950 border border-slate-800 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition active:scale-95">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Calendar Table Grid */}
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold">
            {/* Days label row */}
            {['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'].map((d, idx) => (
              <div key={idx} className={`py-1 text-[11px] ${idx === 0 || idx === 6 ? 'text-indigo-400' : 'text-slate-400'}`}>
                {d}
              </div>
            ))}

            {/* Empty offset squares */}
            {Array.from({ length: startOffset }).map((_, idx) => (
              <div key={`offset-${idx}`} className="h-16 md:h-20 bg-slate-950/20 border border-slate-800/20 rounded-xl" />
            ))}

            {/* Days in July */}
            {Array.from({ length: daysInJuly }).map((_, idx) => {
              const day = idx + 1;
              const isToday = day === 9; // Simulated metadata date: July 9
              const dayPosts = getPostsForDay(day);
              const isSelected = selectedDate === day;

              return (
                <div 
                  key={`day-${day}`}
                  onClick={() => setSelectedDate(day)}
                  className={`h-16 md:h-20 p-1.5 rounded-xl border cursor-pointer flex flex-col justify-between transition-all relative ${
                    isSelected 
                      ? 'bg-slate-800/80 border-indigo-500 shadow-lg shadow-indigo-500/10 scale-[1.02]' 
                      : isToday 
                        ? 'bg-indigo-950/20 border-indigo-500/50 hover:bg-slate-800/40' 
                        : 'bg-slate-950 border-slate-800/50 hover:bg-slate-800/20'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-mono font-bold leading-none ${
                      isToday ? 'w-5 h-5 bg-indigo-500 rounded-full text-white flex items-center justify-center' : 'text-slate-400'
                    }`}>
                      {day}
                    </span>
                    {dayPosts.length > 0 && (
                      <span className="text-[8px] bg-slate-800 text-slate-300 px-1 py-0.5 rounded font-bold scale-90">
                        {dayPosts.length}
                      </span>
                    )}
                  </div>

                  {/* Badges container inside cell */}
                  <div className="flex flex-col gap-0.5 mt-1 overflow-hidden max-h-10 text-left">
                    {dayPosts.slice(0, 2).map(p => (
                      <div 
                        key={p.id}
                        className={`text-[8px] truncate rounded px-1 py-0.5 font-medium leading-tight ${
                          p.platform === 'facebook' ? 'bg-blue-950 text-blue-300 border border-blue-500/10' :
                          p.platform === 'tiktok' ? 'bg-pink-950 text-pink-300 border border-pink-500/10' :
                          'bg-red-950/40 text-red-300 border border-red-500/10'
                        }`}
                        title={p.title}
                      >
                        {p.platform === 'facebook' ? 'FB: ' : p.platform === 'tiktok' ? 'TT: ' : 'YT: '}
                        {p.title}
                      </div>
                    ))}
                    {dayPosts.length > 2 && (
                      <span className="text-[7px] text-slate-500 font-bold pl-1">+{dayPosts.length - 2} รายการ</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Selected Day Post Queue Details */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
            <div>
              <h3 className="text-white font-bold text-sm">คิวโพสต์วันที่ {selectedDate} กรกฎาคม</h3>
              <p className="text-slate-400 text-[10px]">รายละเอียดสคริปต์ แคปชั่น และเวลาส่งตัวจำลอง</p>
            </div>
            <span className="text-[9px] bg-indigo-500/15 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/25 font-bold">
              {selectedDayPosts.length} โพสต์ที่ตั้งไว้
            </span>
          </div>

          {selectedDayPosts.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs flex flex-col items-center justify-center space-y-2">
              <FileText size={28} className="text-slate-700" />
              <span>ไม่มีโพสต์หรือเนื้อหาใดๆ ที่ตั้งเวลาไว้ในวันนี้</span>
              <button 
                onClick={() => alert('สร้างเวิร์กโฟลว์ด้วย trigger สไตล์ scheduler หรือจัดระเบียบส่งโพสต์ในหน้าแก้ไขได้ครับ')}
                className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2.5 py-1.5 rounded-lg font-bold border border-indigo-500/20 hover:bg-indigo-500/20 transition mt-2"
              >
                + ตั้งเวลาโพสต์ใหม่
              </button>
            </div>
          ) : (
            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
              {selectedDayPosts.map((post) => (
                <div 
                  key={post.id}
                  className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 space-y-3 relative group"
                >
                  {/* Badge for platform */}
                  <div className="flex justify-between items-center">
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wide ${
                      post.platform === 'facebook' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/10' :
                      post.platform === 'tiktok' ? 'bg-pink-500/10 text-pink-400 border border-pink-500/10' :
                      'bg-red-500/10 text-red-400 border border-red-500/10'
                    }`}>
                      {post.platform === 'facebook' ? '🔵 Facebook' :
                       post.platform === 'tiktok' ? '🎵 TikTok' :
                       '🔴 YouTube'}
                    </span>

                    {/* Status badge */}
                    <div className="flex items-center gap-1.5 text-[9px] font-semibold">
                      {post.status === 'published' && (
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCircle size={10} /> เผยแพร่แล้ว
                        </span>
                      )}
                      {post.status === 'queued' && (
                        <span className="text-amber-400 flex items-center gap-1">
                          <Clock3 size={10} /> ในคิวส่ง
                        </span>
                      )}
                      {post.status === 'draft' && (
                        <span className="text-slate-400 flex items-center gap-1">
                          <AlertCircle size={10} /> ฉบับร่าง
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title and Time */}
                  <div className="space-y-1">
                    <h4 className="text-white font-bold text-xs">{post.title}</h4>
                    <p className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                      <Clock size={10} />
                      <span>{new Date(post.scheduledTime).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.</span>
                    </p>
                  </div>

                  {/* Script Text Box */}
                  <div className="bg-slate-900 border border-slate-800/40 rounded-lg p-2.5">
                    <p className="text-slate-300 font-mono text-[10px] leading-relaxed line-clamp-3">
                      {post.script}
                    </p>
                  </div>

                  {/* Control actions for post */}
                  <div className="flex justify-end gap-1.5 pt-1">
                    {post.status === 'queued' && (
                      <button 
                        onClick={() => handleSimulatePublish(post.id)}
                        className="flex items-center gap-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 px-2 py-1 rounded-lg text-[9px] font-bold transition active:scale-95"
                      >
                        <Play size={8} />
                        <span>จำลองยิงสด</span>
                      </button>
                    )}
                    <button 
                      onClick={() => alert(`สคริปต์บทพากย์วิดีโอ:\n\n${post.script}`)}
                      className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-2 py-1 rounded-lg text-[9px] font-bold transition active:scale-95"
                    >
                      <Eye size={8} />
                      <span>ดูข้อความเต็ม</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
