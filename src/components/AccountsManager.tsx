import React, { useState, useEffect } from 'react';
import { 
  Plus, Trash2, Edit3, Save, Check, RefreshCw, Facebook, Video, Smartphone, 
  Key, Shield, AlertCircle, Info, Link2, ExternalLink, Sparkles
} from 'lucide-react';
import { ConnectedAccount, AccountPlatform } from '../types';

interface AccountsManagerProps {
  onAccountsChange?: () => void;
}

export const AccountsManager: React.FC<AccountsManagerProps> = ({ onAccountsChange }) => {
  const [accounts, setAccounts] = useState<ConnectedAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [isEditing, setIsEditing] = useState<string | null>(null); // 'new' or accountId
  const [platform, setPlatform] = useState<AccountPlatform>('facebook');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  
  // Credentials
  const [pageId, setPageId] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [clientKey, setClientKey] = useState('');
  const [refreshToken, setRefreshToken] = useState('');
  const [channelId, setChannelId] = useState('');
  const [customNote, setCustomNote] = useState('');

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/accounts');
      if (!res.ok) throw new Error('Failed to fetch accounts');
      const data = await res.json();
      setAccounts(data);
    } catch (err: any) {
      console.error(err);
      setError('ไม่สามารถดึงข้อมูลบัญชีผู้ใช้ได้');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleOpenNew = () => {
    setIsEditing('new');
    setPlatform('facebook');
    setName('');
    setUsername('');
    setAvatarUrl('');
    setPageId('');
    setAccessToken('');
    setClientKey('');
    setRefreshToken('');
    setChannelId('');
    setCustomNote('');
  };

  const handleOpenEdit = (acc: ConnectedAccount) => {
    setIsEditing(acc.id);
    setPlatform(acc.platform);
    setName(acc.name);
    setUsername(acc.username || '');
    setAvatarUrl(acc.avatarUrl || '');
    setPageId(acc.credentials.pageId || '');
    setAccessToken(acc.credentials.accessToken || '');
    setClientKey(acc.credentials.clientKey || '');
    setRefreshToken(acc.credentials.refreshToken || '');
    setChannelId(acc.credentials.channelId || '');
    setCustomNote(acc.credentials.customNote || '');
  };

  const handleDeleteAccount = async (id: string, accountName: string) => {
    if (!confirm(`คุณแน่ใจหรือไม่ที่จะลบและยกเลิกการเชื่อมต่อบัญชี "${accountName}"?`)) return;
    try {
      setLoading(true);
      const res = await fetch(`/api/accounts/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete account');
      await fetchAccounts();
      if (onAccountsChange) onAccountsChange();
    } catch (err) {
      console.error(err);
      alert('ไม่สามารถลบบัญชีผู้ใช้ได้');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('กรุณากรอกชื่อเรียกบัญชีผู้ใช้');
      return;
    }

    setSaving(true);
    const credentialsPayload: Record<string, any> = { customNote };
    if (platform === 'facebook') {
      credentialsPayload.pageId = pageId;
      credentialsPayload.accessToken = accessToken;
    } else if (platform === 'tiktok') {
      credentialsPayload.clientKey = clientKey;
      credentialsPayload.refreshToken = refreshToken;
    } else if (platform === 'youtube') {
      credentialsPayload.channelId = channelId;
      credentialsPayload.accessToken = accessToken;
    }

    // Default avatars if not provided
    let finalAvatar = avatarUrl;
    if (!finalAvatar) {
      if (platform === 'facebook') {
        finalAvatar = 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150&auto=format&fit=crop&q=60';
      } else if (platform === 'tiktok') {
        finalAvatar = 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=150&auto=format&fit=crop&q=60';
      } else {
        finalAvatar = 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=150&auto=format&fit=crop&q=60';
      }
    }

    const payload = {
      platform,
      name,
      username,
      avatarUrl: finalAvatar,
      credentials: credentialsPayload
    };

    try {
      let res;
      if (isEditing === 'new') {
        res = await fetch('/api/accounts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch(`/api/accounts/${isEditing}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (!res.ok) throw new Error('Failed to save account');
      setIsEditing(null);
      await fetchAccounts();
      if (onAccountsChange) onAccountsChange();
    } catch (err) {
      console.error(err);
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูลบัญชี');
    } finally {
      setSaving(false);
    }
  };

  const getPlatformIcon = (plat: AccountPlatform) => {
    switch (plat) {
      case 'facebook':
        return <Facebook className="text-blue-500" size={18} />;
      case 'tiktok':
        return <span className="font-extrabold text-pink-500 font-mono text-sm">🎵</span>;
      case 'youtube':
        return <Video className="text-red-500" size={18} />;
    }
  };

  const getPlatformBadgeColor = (plat: AccountPlatform) => {
    switch (plat) {
      case 'facebook':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case 'tiktok':
        return 'bg-pink-500/10 text-pink-400 border border-pink-500/20';
      case 'youtube':
        return 'bg-red-500/10 text-red-400 border border-red-500/20';
    }
  };

  return (
    <div className="space-y-6 font-sans text-slate-100">
      
      {/* Intro header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Shield className="text-emerald-400" size={20} />
            <span>Accounts Manager (ระบบจัดการบัญชีผู้ใช้งาน)</span>
          </h2>
          <p className="text-xs text-slate-400">
            เชื่อมต่อและจัดการข้อมูลความปลอดภัย / โทเค็น สำหรับหน้าเพจ Facebook, บัญชี TikTok และช่อง YouTube ของคุณเพื่อเป็นตัวเลือกในการรัน Workflow
          </p>
        </div>
        <button
          onClick={handleOpenNew}
          className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-lg shadow-emerald-600/20 self-start md:self-auto"
        >
          <Plus size={14} />
          <span>เชื่อมต่อบัญชีใหม่</span>
        </button>
      </div>

      {error && (
        <div className="bg-rose-950/20 border border-rose-500/20 p-4 rounded-xl flex items-start gap-2.5 text-xs text-rose-300">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Editor / Connection panel modal style overlay layout */}
      {isEditing && (
        <div className="bg-slate-900 border-2 border-indigo-500/40 rounded-2xl shadow-2xl p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles size={14} className="text-indigo-400" />
              <span>{isEditing === 'new' ? 'เชื่อมต่อบัญชีโซเชียลใหม่' : 'แก้ไขข้อมูลบัญชีผู้ใช้'}</span>
            </h3>
            <button
              onClick={() => setIsEditing(null)}
              className="text-xs text-slate-400 hover:text-slate-200 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800"
            >
              ยกเลิก
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Platform Selector */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-semibold">แพลตฟอร์มโซเชียล:</label>
                <select
                  disabled={isEditing !== 'new'}
                  value={platform}
                  onChange={(e) => {
                    const nextPlatform = e.target.value as AccountPlatform;
                    setPlatform(nextPlatform);
                    if (nextPlatform === 'facebook') {
                      setName('เพจสร้างสรรค์คอนเทนต์ AI');
                      setUsername('AI Insights Page');
                    } else if (nextPlatform === 'tiktok') {
                      setName('ช่องสั้นยอดนิยม TikTok');
                      setUsername('@ai.custom.channel');
                    } else {
                      setName('แชนเนลไอเดีย YouTube');
                      setUsername('@my.youtube.brand');
                    }
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-sans"
                >
                  <option value="facebook">Facebook Page (เพจ)</option>
                  <option value="tiktok">TikTok Profile (ช่องวิดีโอสั้น)</option>
                  <option value="youtube">YouTube Channel (แชนเนลวิดีโอ)</option>
                </select>
              </div>

              {/* Display Name */}
              <div className="space-y-1.5 col-span-2">
                <label className="text-xs text-slate-400 font-semibold">ชื่อเรียกบัญชี (Account Name):</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="เช่น เพจอาหารเพื่อสุขภาพแสนอร่อย หรือ ช่องพัฒนาตนเอง"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-sans"
                />
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Profile username/handle */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-semibold">ชื่อผู้ใช้ / Handle (Username):</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="เช่น @healthy.cooking หรือ @ai.creator.th"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-mono"
                />
              </div>

              {/* Avatar Url */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-semibold">ลิงก์รูปโปรไฟล์ (Avatar Image URL) - ไม่ใส่ระบบจะสุ่มให้:</label>
                <input
                  type="text"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="เช่น https://images.unsplash.com/photo-..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-mono"
                />
              </div>

            </div>

            {/* Dynamic Credentials block */}
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2">
                <Key className="text-indigo-400" size={14} />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  รายละเอียดข้อมูลการรับรอง (Credentials & API Config)
                </span>
              </div>

              {platform === 'facebook' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold">Facebook Page ID:</label>
                    <input
                      type="text"
                      value={pageId}
                      onChange={(e) => setPageId(e.target.value)}
                      placeholder="เช่น 1084291851249"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold">Page Access Token:</label>
                    <input
                      type="password"
                      value={accessToken}
                      onChange={(e) => setAccessToken(e.target.value)}
                      placeholder="ป้อน Access Token สำหรับโพสต์ผ่าน API"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-mono"
                    />
                  </div>
                </div>
              )}

              {platform === 'tiktok' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold">TikTok Client Key:</label>
                    <input
                      type="text"
                      value={clientKey}
                      onChange={(e) => setClientKey(e.target.value)}
                      placeholder="เช่น tt_client_abc123"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold">TikTok Refresh Token:</label>
                    <input
                      type="password"
                      value={refreshToken}
                      onChange={(e) => setRefreshToken(e.target.value)}
                      placeholder="ป้อน Refresh Token สำหรับอัปเดตสิทธิ์"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-mono"
                    />
                  </div>
                </div>
              )}

              {platform === 'youtube' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold">YouTube Channel ID (รหัสแชนเนล):</label>
                    <input
                      type="text"
                      value={channelId}
                      onChange={(e) => setChannelId(e.target.value)}
                      placeholder="เช่น UC-k948194a82194124"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold">OAuth Google Access/Refresh Token:</label>
                    <input
                      type="password"
                      value={accessToken}
                      onChange={(e) => setAccessToken(e.target.value)}
                      placeholder="ป้อน Google API Access Token หรือ Refresh Token"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-mono"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5 pt-1">
                <label className="text-xs text-slate-400 font-semibold">หมายเหตุ / ข้อมูลเพิ่มเติม:</label>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="เช่น บัญชีสำรองใช้เฉพาะแชร์ความรู้สั้น หรือ ใช้เพื่อวัตถุประสงค์เพื่อการเรียนรู้"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none text-white font-sans"
                />
              </div>

              <div className="bg-indigo-500/5 border border-indigo-500/10 p-2.5 rounded-lg text-[10px] text-indigo-300 leading-relaxed">
                💡 <strong className="text-white">คำแนะนำด้านความปลอดภัย:</strong> หากไม่ได้ใส่ Token หรือ API Key ระบบจะรันผ่านตัวจำลองความสำเร็จ (Simulation Engine) อย่างปลอดภัย เพื่อให้คุณสามารถเห็นตัวอย่างการแปลงสคริปต์สแกนผลลัพธ์ผ่านหน้าจอได้อย่างราบรื่น!
              </div>

            </div>

            <div className="flex justify-end gap-3.5">
              <button
                type="button"
                onClick={() => setIsEditing(null)}
                className="bg-slate-950 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl transition"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/15"
              >
                {saving ? (
                  <RefreshCw className="animate-spin" size={13} />
                ) : (
                  <Check size={14} />
                )}
                <span>{isEditing === 'new' ? 'เพิ่มบัญชีเข้าระบบ' : 'บันทึกข้อมูลแก้ไข'}</span>
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Grid List of connected accounts */}
      {loading && accounts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-3 bg-slate-900 border border-slate-800 rounded-2xl">
          <RefreshCw className="animate-spin text-indigo-400" size={24} />
          <p className="text-xs text-slate-400">กำลังโหลดรายการบัญชีโซเชียล...</p>
        </div>
      ) : accounts.length === 0 ? (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <p className="text-xs text-slate-400">ไม่มีการเชื่อมต่อบัญชีโซเชียลใดๆ ในระบบในขณะนี้</p>
          <button
            onClick={handleOpenNew}
            className="inline-flex items-center gap-1 bg-indigo-600/25 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/20 text-xs px-4 py-2 rounded-xl transition"
          >
            <Plus size={12} />
            <span>เชื่อมต่อบัญชีผู้ใช้ของคุณรายการแรก</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {accounts.map((acc) => (
            <div 
              key={acc.id} 
              className="bg-slate-900 border border-slate-800/80 hover:border-indigo-500/30 rounded-2xl p-4 flex flex-col justify-between space-y-4 transition hover:shadow-xl shadow-md relative group"
            >
              {/* Header card info */}
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex items-center gap-3">
                    <img 
                      src={acc.avatarUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60'} 
                      alt={acc.name} 
                      className="w-10 h-10 rounded-xl object-cover border border-slate-700 bg-slate-950"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white line-clamp-1">{acc.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{acc.username || '-'}</p>
                    </div>
                  </div>
                  
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${getPlatformBadgeColor(acc.platform)} flex items-center gap-1`}>
                    {getPlatformIcon(acc.platform)}
                    <span>{acc.platform}</span>
                  </span>
                </div>

                {/* Account configuration info */}
                <div className="bg-slate-950/60 rounded-xl p-2.5 text-[10px] space-y-1.5 font-mono text-slate-300 border border-slate-800/60">
                  {acc.platform === 'facebook' && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Page ID:</span>
                        <span className="text-slate-200">{acc.credentials.pageId || 'ไม่ได้ป้อนไว้'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">AccessToken:</span>
                        <span className="text-slate-200">{acc.credentials.accessToken ? '••••••••••••' : 'ใช้ Simulation เท่านั้น'}</span>
                      </div>
                    </>
                  )}

                  {acc.platform === 'tiktok' && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Client Key:</span>
                        <span className="text-slate-200">{acc.credentials.clientKey || 'ไม่ได้ป้อนไว้'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">RefreshToken:</span>
                        <span className="text-slate-200">{acc.credentials.refreshToken ? '••••••••••••' : 'ใช้ Simulation เท่านั้น'}</span>
                      </div>
                    </>
                  )}

                  {acc.platform === 'youtube' && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Channel ID:</span>
                        <span className="text-slate-200">{acc.credentials.channelId || 'ไม่ได้ป้อนไว้'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Google OAuth:</span>
                        <span className="text-slate-200">{acc.credentials.accessToken ? '••••••••••••' : 'ใช้ Simulation เท่านั้น'}</span>
                      </div>
                    </>
                  )}

                  {acc.credentials.customNote && (
                    <div className="pt-1.5 border-t border-slate-900 text-slate-400 font-sans italic text-[9px] line-clamp-1">
                      📝 {acc.credentials.customNote}
                    </div>
                  )}
                </div>
              </div>

              {/* Action buttons footer inside card */}
              <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-[10px]">
                <span className="text-[9px] text-slate-500 font-mono">
                  เชื่อมต่อเมื่อ: {new Date(acc.connectedAt).toLocaleDateString('th-TH')}
                </span>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(acc)}
                    className="p-1.5 bg-slate-950 border border-slate-800 hover:border-indigo-500/30 text-slate-400 hover:text-indigo-400 rounded-lg transition"
                    title="แก้ไขข้อมูลบัญชี"
                  >
                    <Edit3 size={11} />
                  </button>
                  <button
                    onClick={() => handleDeleteAccount(acc.id, acc.name)}
                    className="p-1.5 bg-slate-950 border border-slate-800 hover:border-rose-500/30 text-slate-400 hover:text-rose-400 rounded-lg transition"
                    title="ยกเลิกการเชื่อมต่อ"
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Info board */}
      <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl flex items-start gap-3 text-xs leading-relaxed text-slate-300">
        <Info className="text-indigo-400 shrink-0 mt-0.5" size={16} />
        <div className="space-y-1">
          <p className="font-bold text-white">เกี่ยวกับการเชื่อมต่อและการส่งออก API จริง:</p>
          <p>
            ระบบ AutoFlow ได้รับการออกแบบให้สามารถทำงานร่วมกับ Official APIs ของแต่ละแพลตฟอร์มได้อย่างไร้รอยต่อ 
            สำหรับการอัปโหลดวิดีโอหรือโพสต์ข้อมูลขึ้นจริง คุณสามารถนำ API Tokens มาระบุไว้ในบัญชีที่นี่ 
            ระบบจะสลับจากโหมดทดสอบจำลอง (Simulation Mode) ไปเขียนเนื้อหาและเผยแพร่ออนไลน์ทันทีเมื่อเวิร์กโฟลว์ถูกทริกเกอร์!
          </p>
        </div>
      </div>

    </div>
  );
};
