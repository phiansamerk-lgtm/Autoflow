import React, { useState } from 'react';
import { Copy, Check, Terminal, ExternalLink, Code, Play } from 'lucide-react';
import { Flow } from '../types';

interface WebhookGuideProps {
  flows: Flow[];
}

export const WebhookGuide: React.FC<WebhookGuideProps> = ({ flows }) => {
  const webhookFlows = flows.filter(f => f.trigger.type === 'webhook');
  const [selectedFlowId, setSelectedFlowId] = useState<string>(webhookFlows[0]?.id || '');
  const [copiedType, setCopiedType] = useState<string | null>(null);
  
  // Get host URL
  const hostUrl = window.location.origin;
  const webhookUrl = selectedFlowId 
    ? `${hostUrl}/api/webhooks/${selectedFlowId}`
    : `${hostUrl}/api/webhooks/{flowId}`;

  const selectedFlow = flows.find(f => f.id === selectedFlowId);
  const samplePayload = selectedFlow?.trigger.config.samplePayload || '{\n  "message": "Hello AutoFlow",\n  "status": "active"\n}';

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const curlCode = `curl -X POST ${webhookUrl} \\
  -H "Content-Type: application/json" \\
  -d '${samplePayload.replace(/\n/g, '').replace(/\s+/g, ' ')}'`;

  const fetchCode = `fetch("${webhookUrl}", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(${samplePayload.trim()})
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error(err));`;

  const pythonCode = `import requests

url = "${webhookUrl}"
data = ${samplePayload.trim()}

response = requests.post(url, json=data)
print(response.status_code)
print(response.json())`;

  return (
    <div className="space-y-6 font-sans text-slate-100">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Terminal size={20} className="text-indigo-400" />
          <span>คู่มือติดตั้งและเรียกใช้ Webhooks</span>
        </h2>
        <p className="text-slate-400 text-xs">คุณสามารถยิง Webhook จากระบบภายนอกเข้ามาเพื่อสั่งรันเวิร์กโฟลว์อัตโนมัติได้ทันที</p>
      </div>

      {webhookFlows.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl text-center space-y-3">
          <p className="text-slate-400 text-xs">คุณยังไม่มีเวิร์กโฟลว์ใดๆ ที่ใช้ทริกเกอร์ประเภท "Webhook"</p>
          <p className="text-slate-500 text-[11px]">แก้ไขหรือสร้างเวิร์กโฟลว์โดยเปลี่ยนทริกเกอร์เริ่มงานเป็น "Webhook" เพื่อทดลองใช้ฟีเจอร์นี้</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel: select flow and see URL */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-white font-bold text-sm">1. เลือกเวิร์กโฟลว์</h3>
            <div className="space-y-1">
              <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">เลือกโฟลว์ปลายทาง:</label>
              <select
                value={selectedFlowId}
                onChange={(e) => setSelectedFlowId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none transition"
              >
                {webhookFlows.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Webhook URL เฉพาะของคุณ:</span>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-3 overflow-hidden">
                <span className="font-mono text-[10px] text-indigo-400 truncate select-all">{webhookUrl}</span>
                <button
                  onClick={() => copyToClipboard(webhookUrl, 'url')}
                  className="bg-slate-900 hover:bg-slate-800 p-1.5 rounded-lg text-slate-300 hover:text-white transition flex-shrink-0"
                >
                  {copiedType === 'url' ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                ส่ง HTTP POST ขออนุมัติยิงข้อมูล (JSON Payload) เข้ามาที่ URL นี้เพื่อสั่งให้ระบบเริ่มทำงานโดยอัตโนมัติ
              </p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">รูปแบบข้อมูลตัวอย่าง (Sample Payload):</span>
              <pre className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 font-mono text-[10px] text-emerald-400 overflow-x-auto">
                {samplePayload}
              </pre>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                คุณสามารถเรียกอ้างอิงฟิลด์ข้อมูลได้ผ่านตัวแปรในแคปชั่น/สคริปต์ เช่น <code className="text-indigo-400 font-mono">{"{{trigger.data.title}}"}</code> หรือ <code className="text-indigo-400 font-mono">{"{{trigger.data.severity}}"}</code>
              </p>
            </div>
          </div>

          {/* Right panel: code snippets */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-white font-bold text-sm flex items-center gap-1.5">
              <Code size={16} className="text-indigo-400" />
              <span>2. ตัวอย่างการเขียนโค้ดเรียกใช้งาน (Code Snippets)</span>
            </h3>

            <div className="space-y-4">
              {/* CURL Block */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-mono text-[10px] font-bold">cURL Command (Terminal)</span>
                  <button
                    onClick={() => copyToClipboard(curlCode, 'curl')}
                    className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300"
                  >
                    {copiedType === 'curl' ? (
                      <>
                        <Check size={10} className="text-emerald-400" />
                        <span>คัดลอกสำเร็จ</span>
                      </>
                    ) : (
                      <>
                        <Copy size={10} />
                        <span>คัดลอก cURL</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-[10px] text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                  {curlCode}
                </pre>
              </div>

              {/* JS Block */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-mono text-[10px] font-bold">JavaScript (Fetch API)</span>
                  <button
                    onClick={() => copyToClipboard(fetchCode, 'fetch')}
                    className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300"
                  >
                    {copiedType === 'fetch' ? (
                      <>
                        <Check size={10} className="text-emerald-400" />
                        <span>คัดลอกสำเร็จ</span>
                      </>
                    ) : (
                      <>
                        <Copy size={10} />
                        <span>คัดลอกโค้ด JS</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-[10px] text-slate-300 overflow-x-auto leading-relaxed">
                  {fetchCode}
                </pre>
              </div>

              {/* Python Block */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-mono text-[10px] font-bold">Python (Requests Library)</span>
                  <button
                    onClick={() => copyToClipboard(pythonCode, 'python')}
                    className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300"
                  >
                    {copiedType === 'python' ? (
                      <>
                        <Check size={10} className="text-emerald-400" />
                        <span>คัดลอกสำเร็จ</span>
                      </>
                    ) : (
                      <>
                        <Copy size={10} />
                        <span>คัดลอกโค้ด Python</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-[10px] text-slate-300 overflow-x-auto leading-relaxed">
                  {pythonCode}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
