import React, { useState } from 'react';
import { 
  TrendingUp, Users, Play, DollarSign, ArrowUpRight, ArrowDownRight, 
  BarChart2, Award, AlertCircle, RefreshCw, Smartphone, Eye, Calendar, ThumbsUp, MessageSquare, Share2
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  BarChart, Bar, Legend, CartesianGrid 
} from 'recharts';

interface PerformanceMetrics {
  views: number;
  viewsGrowth: number;
  engagementRate: number;
  engagementGrowth: number;
  followers: number;
  followersGrowth: number;
  estRevenue: number;
  revenueGrowth: number;
}

export const AnalyticsDashboard: React.FC = () => {
  const [platformFilter, setPlatformFilter] = useState<'all' | 'facebook' | 'tiktok' | 'youtube'>('all');
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulated metrics data
  const platformMetrics: Record<string, PerformanceMetrics> = {
    all: { views: 842500, viewsGrowth: 18.4, engagementRate: 8.7, engagementGrowth: 2.1, followers: 48900, followersGrowth: 12.8, estRevenue: 24500, revenueGrowth: 24.5 },
    facebook: { views: 185000, viewsGrowth: 8.2, engagementRate: 6.4, engagementGrowth: -1.2, followers: 15200, followersGrowth: 4.5, estRevenue: 4800, revenueGrowth: 11.2 },
    tiktok: { views: 425000, viewsGrowth: 32.6, engagementRate: 11.2, engagementGrowth: 5.4, followers: 24500, followersGrowth: 22.1, estRevenue: 12200, revenueGrowth: 42.1 },
    youtube: { views: 232500, viewsGrowth: 14.1, engagementRate: 7.9, engagementGrowth: 0.8, followers: 9200, followersGrowth: 8.9, estRevenue: 7500, revenueGrowth: 18.4 }
  };

  const currentMetrics = platformMetrics[platformFilter];

  // Daily views breakdown data
  const viewsChartData = [
    { name: '01 ก.ค.', Facebook: 4200, TikTok: 12000, YouTube: 6800 },
    { name: '05 ก.ค.', Facebook: 5800, TikTok: 15400, YouTube: 7200 },
    { name: '10 ก.ค.', Facebook: 8100, TikTok: 18900, YouTube: 9400 },
    { name: '15 ก.ค.', Facebook: 7200, TikTok: 22000, YouTube: 11000 },
    { name: '20 ก.ค.', Facebook: 9500, TikTok: 31000, YouTube: 10500 },
    { name: '25 ก.ค.', Facebook: 12000, TikTok: 42500, YouTube: 14200 },
    { name: '30 ก.ค.', Facebook: 11200, TikTok: 38000, YouTube: 13900 },
  ];

  // Top performing video lists
  const topContents = [
    {
      id: '1',
      title: '3 เครื่องมือ AI ล่าสุดปี 2026 ที่คนไทยต้องเริ่มใช้ทำเงิน',
      platform: 'tiktok',
      publishDate: '28 ก.ค. 2026',
      views: 124500,
      likes: 12400,
      shares: 4500,
      estimatedRev: 3600,
      thumbnail: '🤖'
    },
    {
      id: '2',
      title: 'เจาะลึกฟีเจอร์ใหม่ Google NotebookLM แปลงเอกสารเป็นสคริปต์พูดได้',
      platform: 'youtube',
      publishDate: '25 ก.ค. 2026',
      views: 78200,
      likes: 6200,
      shares: 1800,
      estimatedRev: 2400,
      thumbnail: '📚'
    },
    {
      id: '3',
      title: 'แจกแจงวิธีเซ็ตระบบ AutoFlow โพสต์อัตโนมัติ 5 โซเชียลมีเดีย',
      platform: 'facebook',
      publishDate: '20 ก.ค. 2026',
      views: 45000,
      likes: 3800,
      shares: 2100,
      estimatedRev: 1200,
      thumbnail: '⚡'
    },
    {
      id: '4',
      title: 'เมื่อ AI เขียนแคปชั่นโพสต์ดีขึ้นจนมนุษย์แทบตกงาน!',
      platform: 'tiktok',
      publishDate: '15 ก.ค. 2026',
      views: 112000,
      likes: 9800,
      shares: 3100,
      estimatedRev: 2900,
      thumbnail: '🧠'
    }
  ].filter(c => platformFilter === 'all' || c.platform === platformFilter);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="space-y-6 font-sans text-slate-100">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <BarChart2 className="text-indigo-400" size={22} />
            <span>แดชบอร์ดประสิทธิภาพและการเงิน (Unified Analytics)</span>
          </h2>
          <p className="text-slate-400 text-xs mt-0.5">วิเคราะห์สถิติจำลองยอดวิว การมีส่วนร่วม และรายได้นายหน้าจากการแชร์คอนเทนต์ AI</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 self-stretch md:self-auto">
          <div className="flex bg-slate-900 border border-slate-800 p-0.5 rounded-xl text-xs font-semibold">
            <button 
              onClick={() => setPlatformFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition ${platformFilter === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              รวมทั้งหมด
            </button>
            <button 
              onClick={() => setPlatformFilter('facebook')}
              className={`px-3 py-1.5 rounded-lg transition ${platformFilter === 'facebook' ? 'bg-blue-600/20 text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Facebook
            </button>
            <button 
              onClick={() => setPlatformFilter('tiktok')}
              className={`px-3 py-1.5 rounded-lg transition ${platformFilter === 'tiktok' ? 'bg-pink-600/20 text-pink-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              TikTok
            </button>
            <button 
              onClick={() => setPlatformFilter('youtube')}
              className={`px-3 py-1.5 rounded-lg transition ${platformFilter === 'youtube' ? 'bg-red-600/20 text-red-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              YouTube
            </button>
          </div>

          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 transition active:scale-95 disabled:opacity-50"
          >
            <RefreshCw size={14} className={isRefreshing ? 'animate-spin text-indigo-400' : ''} />
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Views */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/5 rounded-full blur-xl" />
          <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
            <span>ยอดวิวทั้งหมด (Views)</span>
            <Eye size={14} className="text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{currentMetrics.views.toLocaleString()}</span>
            <span className={`text-[10px] font-bold flex items-center gap-0.5 ${currentMetrics.viewsGrowth >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {currentMetrics.viewsGrowth >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
              {Math.abs(currentMetrics.viewsGrowth)}%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">เทียบกับรอบ 30 วันที่ผ่านมา</p>
        </div>

        {/* Card 2: Engagement Rate */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-pink-500/5 rounded-full blur-xl" />
          <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
            <span>การมีส่วนร่วม (Engagement)</span>
            <TrendingUp size={14} className="text-pink-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{currentMetrics.engagementRate}%</span>
            <span className={`text-[10px] font-bold flex items-center gap-0.5 ${currentMetrics.engagementGrowth >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {currentMetrics.engagementGrowth >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
              {Math.abs(currentMetrics.engagementGrowth)}%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">เฉลี่ยต่อคลิปวิดีโอและโพสต์</p>
        </div>

        {/* Card 3: Followers */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/5 rounded-full blur-xl" />
          <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
            <span>ผู้ติดตามรวม (Followers)</span>
            <Users size={14} className="text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{currentMetrics.followers.toLocaleString()}</span>
            <span className={`text-[10px] font-bold flex items-center gap-0.5 ${currentMetrics.followersGrowth >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {currentMetrics.followersGrowth >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
              {Math.abs(currentMetrics.followersGrowth)}%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">เพิ่มขึ้นจากเนื้อหา AutoFlow</p>
        </div>

        {/* Card 4: Estimated Revenue */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl" />
          <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
            <span>รายได้ประมาณการ (Est. Affiliate)</span>
            <DollarSign size={14} className="text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">฿{currentMetrics.estRevenue.toLocaleString()}</span>
            <span className={`text-[10px] font-bold flex items-center gap-0.5 ${currentMetrics.revenueGrowth >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {currentMetrics.revenueGrowth >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
              {Math.abs(currentMetrics.revenueGrowth)}%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">ค่านายหน้าพันธมิตรจากลิงก์แนบ</p>
        </div>
      </div>

      {/* Main Charts & List Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Area charts */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-white font-bold text-sm">กราฟอัตราการเติบโตยอดผู้ชมจำลอง</h3>
              <p className="text-slate-400 text-[10px]">แยกสถิติจุดเด่นจาก Facebook, TikTok และ YouTube</p>
            </div>
            <span className="text-[9px] bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20 font-mono">
              DAILY AUDIENCE REACH
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={viewsChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorYt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '9px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '9px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px', color: '#f8fafc' }}
                  labelStyle={{ fontWeight: 'bold', color: '#818cf8' }}
                />
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                {(platformFilter === 'all' || platformFilter === 'facebook') && (
                  <Area type="monotone" dataKey="Facebook" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorFb)" />
                )}
                {(platformFilter === 'all' || platformFilter === 'tiktok') && (
                  <Area type="monotone" dataKey="TikTok" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#colorTt)" />
                )}
                {(platformFilter === 'all' || platformFilter === 'youtube') && (
                  <Area type="monotone" dataKey="YouTube" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorYt)" />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Col: AI Conversion recommendations */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <div className="p-1.5 bg-indigo-500/10 rounded-lg text-indigo-400">
                <Award size={16} />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">กลยุทธ์ AI วิเคราะห์วันนี้</h3>
                <p className="text-slate-400 text-[10px]">ข้อเสนอแนะอัจฉริยะปรับปรุงคุณภาพวิดีโอ</p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-xl p-3 text-xs leading-relaxed space-y-1">
                <span className="font-bold text-indigo-300 block">💡 ข้อมูลเชิงลึก TikTok โตแรง:</span>
                <p className="text-slate-300 text-[11px]">
                  หัวข้อ <strong>"การใช้ AI ทำเงินด้วยสคริปต์วิดีโอสั้น"</strong> มี CTR พุ่งสูงที่สุดถึง 12.5% แนะขยายแนวผลิตวิดีโอสเปก 9:16 ด้วยเสียง <em>Zephyr</em> เพิ่มเติม
                </p>
              </div>

              <div className="bg-pink-500/5 border border-pink-500/10 rounded-xl p-3 text-xs leading-relaxed space-y-1">
                <span className="font-bold text-pink-300 block">📹 คำบรรยาย (Auto-Subtitles):</span>
                <p className="text-slate-300 text-[11px]">
                  จากสถิติของคลิปสั้น ผู้ใช้อ่านซับไตเติลภาษาไทยมากกว่าการฟังเสียงพากย์อย่างเดียวถึง 64% แนะนำตั้งค่า <strong>เปิดฟังก์ชันสร้างซับไตเติล</strong> เสมอ
                </p>
              </div>

              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3 text-xs leading-relaxed space-y-1">
                <span className="font-bold text-emerald-300 block">📅 เวลาโพสต์ที่คุ้มค่า:</span>
                <p className="text-slate-300 text-[11px]">
                  ยอดผู้ชมหนาแน่นที่สุดบน Facebook และ TikTok ในย่าน TH คือ <strong>19:30 - 21:00 น.</strong> ควรวางแผนในปฏิทินส่งคิวล่วงหน้าเวลาดังกล่าว
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-[10px] text-slate-500 text-center flex items-center justify-center gap-1.5">
            <AlertCircle size={12} className="text-indigo-400" />
            <span>คำนวณและประมวลผลโมเดลสถิติเรียลไทม์</span>
          </div>
        </div>
      </div>

      {/* Top Performing Contents Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-white font-bold text-sm">จัดอันดับเนื้อหาพรีเมียม (Top Content Performance)</h3>
            <p className="text-slate-400 text-[10px]">รายการคลิปและโพสต์แชร์ผ่านระบบ AutoFlow ที่ครองยอดวิวดียอดนิยมสูงสุด</p>
          </div>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
            HIGH CONVERSION RATE
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3 pl-2">หัวข้อเรื่องที่โพสต์</th>
                <th className="pb-3">แพลตฟอร์ม</th>
                <th className="pb-3">วันที่เผยแพร่</th>
                <th className="pb-3 text-right">ยอดวิวผู้ชม</th>
                <th className="pb-3 text-right">ยอดกดไลก์</th>
                <th className="pb-3 text-right">ยอดแชร์</th>
                <th className="pb-3 text-right pr-2">ประมาณการรายได้</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              {topContents.map((content) => (
                <tr key={content.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 pl-2 font-semibold text-white flex items-center gap-2.5 max-w-sm truncate">
                    <span className="text-lg">{content.thumbnail}</span>
                    <span className="truncate">{content.title}</span>
                  </td>
                  <td className="py-3.5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      content.platform === 'facebook' ? 'bg-blue-500/15 text-blue-400' :
                      content.platform === 'tiktok' ? 'bg-pink-500/15 text-pink-400' :
                      'bg-red-500/15 text-red-400'
                    }`}>
                      {content.platform === 'facebook' ? '🔵 Facebook' :
                       content.platform === 'tiktok' ? '🎵 TikTok' :
                       '🔴 YouTube'}
                    </span>
                  </td>
                  <td className="py-3.5 text-slate-400 font-mono text-[11px]">{content.publishDate}</td>
                  <td className="py-3.5 text-right font-mono text-white font-medium">{content.views.toLocaleString()}</td>
                  <td className="py-3.5 text-right font-mono text-slate-300">{content.likes.toLocaleString()}</td>
                  <td className="py-3.5 text-right font-mono text-slate-300">{content.shares.toLocaleString()}</td>
                  <td className="py-3.5 text-right font-mono text-emerald-400 font-bold pr-2">฿{content.estimatedRev.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
