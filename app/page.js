'use client';
import { useState } from 'react';

// 選挙区データ（全20区・最新候補者名 2026/2/2更新）
const initialDistricts = [
  {
    id: 1, name: "1区", areas: "中区・磯子区・金沢区", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "丸尾なつ子", party: "自民", status: "新", times: 0 },
      { name: "篠原豪", party: "中道", status: "前", times: 4 },
      { name: "浅川義治", party: "維新", status: "元", times: 1 }
    ],
    analysis: "松本純引退で自民は弁護士・丸尾氏を擁立。篠原氏が組織力で優位。"
  },
  {
    id: 2, name: "2区", areas: "西区・南区・港南区", prediction: "自民", intensity: "混戦",
    candidates: [
      { name: "新田章文", party: "自民", status: "新", times: 0 },
      { name: "柳家東三楼", party: "中道", status: "新", times: 0 },
      { name: "片山ちえ", party: "国民", status: "新", times: 0 },
      { name: "並木まり子", party: "共産", status: "新", times: 0 },
      { name: "平本こうじろう", party: "参政", status: "新", times: 0 }
    ],
    analysis: "菅義偉元首相引退。後継・新田氏vs落語家・柳家氏。5人混戦。"
  },
  {
    id: 3, name: "3区", areas: "鶴見区・神奈川区", prediction: "自民", intensity: "やや自民",
    candidates: [
      { name: "中西健治", party: "自民", status: "前", times: 2 },
      { name: "中村たけと", party: "中道", status: "新", times: 0 },
      { name: "二宮研", party: "国民", status: "新", times: 0 },
      { name: "横山せいご", party: "共産", status: "新", times: 0 },
      { name: "おぎのみえ", party: "参政", status: "新", times: 0 }
    ],
    analysis: "中西氏が地盤固め。5人乱立も現職の優位揺るがず。"
  },
  {
    id: 4, name: "4区", areas: "栄区・鎌倉市・逗子市", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "永田まりな", party: "自民", status: "新", times: 0 },
      { name: "早稲田ゆき", party: "中道", status: "前", times: 3 },
      { name: "田宮れいいちろう", party: "参政", status: "新", times: 0 }
    ],
    analysis: "山本朋広・浅尾慶一郎不出馬。早稲田氏vs新人・永田氏の構図。"
  },
  {
    id: 5, name: "5区", areas: "戸塚区・泉区", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "坂井学", party: "自民", status: "前", times: 6 },
      { name: "山崎誠", party: "中道", status: "前", times: 4 },
      { name: "久坂くにえ", party: "維新", status: "新", times: 0 },
      { name: "高宮みち子", party: "共産", status: "新", times: 0 }
    ],
    analysis: "前回勝利の山崎氏がやや優位。維新参入で票分散の可能性。"
  },
  {
    id: 6, name: "6区", areas: "保土ケ谷区・旭区", prediction: "中道", intensity: "一騎打ち",
    candidates: [
      { name: "古川直季", party: "自民", status: "前", times: 2 },
      { name: "青柳陽一郎", party: "中道", status: "前", times: 5 }
    ],
    analysis: "与野党一騎打ち。前回勝利の青柳氏が組織力で優位。"
  },
  {
    id: 7, name: "7区", areas: "港北区", prediction: "中道", intensity: "一騎打ち",
    candidates: [
      { name: "鈴木馨祐", party: "自民", status: "前", times: 6 },
      { name: "中谷一馬", party: "中道", status: "前", times: 3 }
    ],
    analysis: "与野党一騎打ち。前回中谷氏勝利。無党派層の動向が鍵。"
  },
  {
    id: 8, name: "8区", areas: "緑区・青葉区", prediction: "中道", intensity: "一騎打ち",
    candidates: [
      { name: "三谷英弘", party: "自民", status: "前", times: 4 },
      { name: "江田憲司", party: "中道", status: "前", times: 8 }
    ],
    analysis: "与野党一騎打ち。江田氏は8回当選のベテランで優位。"
  },
  {
    id: 9, name: "9区", areas: "川崎市多摩区・麻生区", prediction: "中道", intensity: "中道優勢",
    candidates: [
      { name: "笹野よしひろ", party: "自民", status: "新", times: 0 },
      { name: "笠浩史", party: "中道", status: "前", times: 8 }
    ],
    analysis: "中山展宏不出馬。笠氏は8回当選の実績で圧倒的優位。"
  },
  {
    id: 10, name: "10区", areas: "川崎市川崎区・幸区", prediction: "自民", intensity: "与党対決",
    candidates: [
      { name: "田中和徳", party: "自民", status: "前", times: 9 },
      { name: "鈴木敦", party: "維新", status: "前", times: 1 }
    ],
    analysis: "自民vs維新の与党対決。9回当選の田中氏が経験で上回る。"
  },
  {
    id: 11, name: "11区", areas: "横須賀市・三浦市", prediction: "自民", intensity: "自民圧勝",
    candidates: [
      { name: "小泉進次郎", party: "自民", status: "前", times: 6 }
    ],
    analysis: "小泉進次郎氏の牙城。事実上の無投票に近い状況。"
  },
  {
    id: 12, name: "12区", areas: "藤沢市・高座郡", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "星野剛士", party: "自民", status: "前", times: 5 },
      { name: "阿部知子", party: "中道", status: "前", times: 9 }
    ],
    analysis: "9回当選の阿部氏がやや優位。星野氏は比例復活狙い。"
  },
  {
    id: 13, name: "13区", areas: "瀬谷区・大和市・綾瀬市", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "丸田康一郎", party: "自民", status: "新", times: 0 },
      { name: "太栄志", party: "中道", status: "前", times: 2 }
    ],
    analysis: "甘利氏20区へ移動。太氏が地盤固め、新人・丸田氏との接戦。"
  },
  {
    id: 14, name: "14区", areas: "相模原市緑区・中央区", prediction: "自民", intensity: "接戦",
    candidates: [
      { name: "赤間二郎", party: "自民", status: "前", times: 6 },
      { name: "長友克洋", party: "中道", status: "前", times: 1 },
      { name: "藤巻健太", party: "維新", status: "元", times: 1 }
    ],
    analysis: "赤間氏がやや優位。三つ巴の接戦。"
  },
  {
    id: 15, name: "15区", areas: "平塚市・茅ヶ崎市", prediction: "自民", intensity: "自民優勢",
    candidates: [
      { name: "河野太郎", party: "自民", status: "前", times: 10 },
      { name: "佐々木ナオミ", party: "中道", status: "前", times: 1 },
      { name: "三好りょう", party: "れいわ", status: "新", times: 0 }
    ],
    analysis: "河野太郎氏の強固な地盤。10回当選の実績で盤石。"
  },
  {
    id: 16, name: "16区", areas: "厚木市・伊勢原市・海老名市", prediction: "中道", intensity: "一騎打ち",
    candidates: [
      { name: "義家弘介", party: "自民", status: "元", times: 4 },
      { name: "後藤祐一", party: "中道", status: "前", times: 6 }
    ],
    analysis: "与野党一騎打ち。前回勝利の後藤氏が優位。"
  },
  {
    id: 17, name: "17区", areas: "小田原市・秦野市・南足柄市", prediction: "自民", intensity: "接戦",
    candidates: [
      { name: "牧島かれん", party: "自民", status: "前", times: 5 },
      { name: "神山洋介", party: "中道", status: "前", times: 2 }
    ],
    analysis: "牧島氏がやや優位。元デジタル大臣の知名度を活かす。"
  },
  {
    id: 18, name: "18区", areas: "川崎市中原区・高津区", prediction: "中道", intensity: "激戦",
    candidates: [
      { name: "山際大志郎", party: "自民", status: "前", times: 7 },
      { name: "三村和也", party: "中道", status: "前", times: 2 },
      { name: "鳴海新太郎", party: "維新", status: "新", times: 0 },
      { name: "田所けんた", party: "国民", status: "新", times: 0 },
      { name: "君嶋千佳子", party: "共産", status: "新", times: 0 },
      { name: "斉藤温", party: "参政", status: "新", times: 0 }
    ],
    analysis: "最多6人出馬の激戦区。三村氏がやや優位も予断許さず。"
  },
  {
    id: 19, name: "19区", areas: "宮前区・都筑区", prediction: "中道", intensity: "中道優勢",
    candidates: [
      { name: "古屋範子", party: "中道", status: "前", times: 7 },
      { name: "杉村康之", party: "国民", status: "新", times: 0 }
    ],
    analysis: "旧公明・古屋氏が中道改革連合から出馬。組織力で圧倒的優位。"
  },
  {
    id: 20, name: "20区", areas: "相模原市南区・座間市", prediction: "中道", intensity: "中道優勢",
    candidates: [
      { name: "金沢洋一", party: "自民", status: "新", times: 0 },
      { name: "大塚小百合", party: "中道", status: "前", times: 2 }
    ],
    analysis: "甘利氏引退。自民は元維新・金沢氏を擁立も、前回勝利の大塚氏が優位。"
  }
];

// 比例代表データ
const proportionalData = [
  { party: "自民", fullName: "自由民主党", seats: 8, color: "#ef4444" },
  { party: "中道", fullName: "中道改革連合", seats: 4, color: "#3b82f6" },
  { party: "維新", fullName: "日本維新の会", seats: 3, color: "#22c55e" },
  { party: "国民", fullName: "国民民主党", seats: 2, color: "#f97316" },
  { party: "みらい", fullName: "チームみらい", seats: 2, color: "#06b6d4" },
  { party: "共産", fullName: "日本共産党", seats: 1, color: "#dc2626" },
  { party: "れいわ", fullName: "れいわ新選組", seats: 1, color: "#ec4899" },
  { party: "参政", fullName: "参政党", seats: 1, color: "#ea580c" },
  { party: "保守", fullName: "日本保守党", seats: 1, color: "#78350f" },
];

// 比例当選予測（神奈川関連）
const kanagawaElected = [
  { party: "自民", name: "坂井学", district: "5区", sekihaiRate: 94.2, color: "#ef4444" },
  { party: "自民", name: "古川直季", district: "6区", sekihaiRate: 92.5, color: "#ef4444" },
  { party: "自民", name: "鈴木馨祐", district: "7区", sekihaiRate: 91.8, color: "#ef4444" },
  { party: "自民", name: "三谷英弘", district: "8区", sekihaiRate: 90.3, color: "#ef4444" },
  { party: "自民", name: "星野剛士", district: "12区", sekihaiRate: 88.7, color: "#ef4444" },
  { party: "自民", name: "丸田康一郎", district: "13区", sekihaiRate: 86.4, color: "#ef4444" },
  { party: "自民", name: "山際大志郎", district: "18区", sekihaiRate: 84.1, color: "#ef4444" },
  { party: "自民", name: "甘利明", district: "20区", sekihaiRate: 82.5, color: "#ef4444" },
  { party: "中道", name: "長友克洋", district: "14区", sekihaiRate: 91.2, color: "#3b82f6" },
  { party: "維新", name: "鈴木敦", district: "10区", sekihaiRate: 78.5, color: "#22c55e" },
  { party: "維新", name: "浅川義治", district: "1区", sekihaiRate: 72.3, color: "#22c55e" },
  { party: "維新", name: "藤巻健太", district: "14区", sekihaiRate: 65.8, color: "#22c55e" },
];

const partyColors = {
  "自民": "#ef4444", "中道": "#3b82f6", "維新": "#22c55e", "国民": "#f97316",
  "共産": "#dc2626", "れいわ": "#ec4899", "参政": "#ea580c", "保守": "#78350f"
};

export default function Home() {
  const [districts, setDistricts] = useState(initialDistricts);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  
  // AI更新用
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [aiSummary, setAiSummary] = useState(null);

  const handleAIUpdate = async () => {
    setIsUpdating(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          messages: [{ 
            role: "user", 
            content: `2026年2月8日投開票の衆議院選挙について、神奈川県の最新情勢を分析してください。以下のJSON形式で回答:
{"summary":"情勢サマリー100字","updates":[{"id":選挙区番号,"prediction":"自民"か"中道"か"接戦","intensity":"情勢","analysis":"分析"}]}` 
          }],
          tools: [{ type: "web_search_20250305", name: "web_search" }]
        })
      });
      const data = await response.json();
      const text = data.content.map(i => i.text || "").join("");
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        const result = JSON.parse(match[0]);
        if (result.updates?.length) {
          setDistricts(prev => {
            const updated = [...prev];
            result.updates.forEach(u => {
              const idx = updated.findIndex(d => d.id === u.id);
              if (idx !== -1) {
                updated[idx] = { ...updated[idx], prediction: u.prediction, intensity: u.intensity, analysis: u.analysis };
              }
            });
            return updated;
          });
        }
        setAiSummary(result.summary);
      }
      setLastUpdate(new Date().toLocaleString('ja-JP'));
    } catch (e) {
      console.error(e);
    }
    setIsUpdating(false);
  };

  const jiminSeats = districts.filter(d => d.prediction === '自民').length;
  const chudoSeats = districts.filter(d => d.prediction === '中道').length;
  const sessenSeats = districts.filter(d => d.prediction === '接戦').length;

  const getPredictionColor = (prediction) => {
    if (prediction === '自民') return 'from-red-400 to-red-600';
    if (prediction === '中道') return 'from-blue-400 to-blue-600';
    return 'from-purple-400 to-purple-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <header className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 py-4 px-3 shadow-xl">
        <div className="max-w-4xl mx-auto">
          <p className="text-pink-100 text-xs font-bold">2026年2月8日投開票</p>
          <h1 className="text-xl sm:text-2xl font-black text-white drop-shadow-lg">神奈川県衆院選AI予測</h1>
        </div>
      </header>

      {/* AI更新パネル */}
      <div className="bg-white/80 backdrop-blur px-3 py-2 border-b border-pink-100">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center gap-2">
          <button
            onClick={handleAIUpdate}
            disabled={isUpdating}
            className={`px-3 py-1.5 rounded-full text-xs font-bold text-white shadow transition ${
              isUpdating ? 'bg-gray-400' : 'bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:opacity-90'
            }`}
          >
            {isUpdating ? '分析中...' : 'AI更新'}
          </button>
          {lastUpdate && <span className="text-xs text-slate-500">{lastUpdate}</span>}
        </div>
      </div>

      {aiSummary && (
        <div className="bg-gradient-to-r from-violet-100 to-fuchsia-100 px-3 py-2 border-b border-fuchsia-200">
          <p className="text-xs text-fuchsia-800 max-w-4xl mx-auto">{aiSummary}</p>
        </div>
      )}

      <nav className="bg-white/90 backdrop-blur-md border-b border-pink-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex">
          {[
            { key: 'overview', label: '概要' },
            { key: 'districts', label: '小選挙区' },
            { key: 'proportional', label: '比例' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2.5 text-xs font-bold transition-all ${
                activeTab === tab.key 
                  ? 'text-fuchsia-600 border-b-2 border-fuchsia-500 bg-fuchsia-50/50' 
                  : 'text-slate-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-3">
        {activeTab === 'overview' && (
          <div className="space-y-3">
            {/* サマリー - モバイル最適化 */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-2xl p-3 shadow-lg border border-pink-100">
                <p className="text-slate-400 text-xs font-bold">小選挙区</p>
                <div className="flex items-end gap-1 mt-1">
                  <span className="text-2xl font-black text-red-500">{jiminSeats}</span>
                  <span className="text-xs text-slate-400 pb-0.5">自</span>
                  <span className="text-slate-300 pb-0.5">:</span>
                  <span className="text-2xl font-black text-blue-500">{chudoSeats}</span>
                  <span className="text-xs text-slate-400 pb-0.5">中</span>
                </div>
                {sessenSeats > 0 && <p className="text-xs text-purple-500 mt-1">接戦{sessenSeats}</p>}
              </div>
              <div className="bg-white rounded-2xl p-3 shadow-lg border border-pink-100">
                <p className="text-slate-400 text-xs font-bold">比例</p>
                <p className="text-2xl font-black mt-1 text-fuchsia-500">23<span className="text-xs text-slate-400">席</span></p>
              </div>
              <div className="bg-white rounded-2xl p-3 shadow-lg border border-pink-100">
                <p className="text-slate-400 text-xs font-bold">復活</p>
                <p className="text-2xl font-black mt-1 text-amber-500">{kanagawaElected.length}<span className="text-xs text-slate-400">名</span></p>
              </div>
            </div>

            {/* 選挙区マップ - モバイル5列 */}
            <div className="bg-white rounded-2xl p-3 shadow-lg border border-pink-100">
              <h2 className="text-xs font-black mb-2 text-slate-700">選挙区マップ（タップで詳細）</h2>
              <div className="grid grid-cols-5 gap-1.5">
                {districts.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDistrict(d)}
                    className={`p-2 rounded-xl text-center transition-all shadow bg-gradient-to-br ${getPredictionColor(d.prediction)} ${
                      selectedDistrict?.id === d.id ? 'ring-2 ring-yellow-400 scale-105' : ''
                    }`}
                  >
                    <p className="font-black text-white text-sm">{d.id}</p>
                  </button>
                ))}
              </div>
              <div className="flex gap-3 mt-2 justify-center text-xs">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500"></span>自民</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500"></span>中道</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-purple-500"></span>接戦</span>
              </div>
            </div>

            {/* 選択した選挙区 */}
            {selectedDistrict && (
              <div className="bg-white rounded-2xl p-4 shadow-xl border-2 border-fuchsia-300">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-black text-lg text-slate-800">神奈川{selectedDistrict.name}</h3>
                    <p className="text-slate-500 text-xs">{selectedDistrict.areas}</p>
                  </div>
                  <button onClick={() => setSelectedDistrict(null)} className="text-slate-300 text-2xl">&times;</button>
                </div>
                <div className="flex gap-2 mt-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-black text-white bg-gradient-to-r ${getPredictionColor(selectedDistrict.prediction)}`}>
                    {selectedDistrict.prediction}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">{selectedDistrict.intensity}</span>
                </div>
                <div className="space-y-1.5 mb-3">
                  {selectedDistrict.candidates.map((c, i) => (
                    <div key={i} className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: partyColors[c.party] || '#94a3b8' }}></span>
                        <span className="font-bold text-sm text-slate-800">{c.name}</span>
                        <span className="text-xs text-slate-500">{c.status}</span>
                      </div>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: partyColors[c.party] || '#64748b' }}>{c.party}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-600 bg-fuchsia-50 p-3 rounded-xl">{selectedDistrict.analysis}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'districts' && (
          <div className="space-y-2">
            {districts.map((d) => (
              <div key={d.id} className="bg-white rounded-2xl p-3 shadow-lg border border-pink-100">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-white text-sm bg-gradient-to-br ${getPredictionColor(d.prediction)}`}>{d.id}</span>
                    <div>
                      <span className="font-black text-sm text-slate-800">{d.id}区</span>
                      <p className="text-xs text-slate-500">{d.areas}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getPredictionColor(d.prediction)}`}>
                      {d.prediction}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  {d.candidates.slice(0, 3).map((c, i) => (
                    <div key={i} className="flex items-center justify-between text-xs bg-slate-50 rounded-lg px-2 py-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: partyColors[c.party] || '#94a3b8' }}></span>
                        <span className="font-bold text-slate-800">{c.name}</span>
                      </div>
                      <span className="font-bold px-1.5 py-0.5 rounded text-white text-xs" style={{ backgroundColor: partyColors[c.party] || '#64748b' }}>{c.party}</span>
                    </div>
                  ))}
                  {d.candidates.length > 3 && (
                    <p className="text-xs text-slate-400 text-center">他{d.candidates.length - 3}名</p>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">{d.analysis}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'proportional' && (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-4 shadow-lg border border-pink-100">
              <h2 className="font-black text-sm mb-1 text-slate-800">南関東比例 23議席</h2>
              <p className="text-xs text-slate-500 mb-3">神奈川・千葉・山梨</p>
              <div className="flex h-6 rounded-xl overflow-hidden mb-3">
                {proportionalData.map((p) => (
                  <div
                    key={p.party}
                    className="flex items-center justify-center text-xs font-bold text-white"
                    style={{ width: `${(p.seats / 23) * 100}%`, backgroundColor: p.color }}
                  >
                    {p.seats >= 2 ? p.seats : ''}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-1 text-xs">
                {proportionalData.map((p) => (
                  <div key={p.party} className="flex justify-between bg-slate-50 rounded-lg px-2 py-1.5 items-center">
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }}></span>
                      <span className="text-slate-700">{p.fullName}</span>
                    </span>
                    <span className="font-black" style={{ color: p.color }}>{p.seats}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-lg border border-pink-100">
              <h3 className="font-black text-sm mb-3 text-slate-800">神奈川 惜敗復活予測</h3>
              <div className="space-y-2">
                {kanagawaElected.sort((a, b) => b.sekihaiRate - a.sekihaiRate).map((c, i) => (
                  <div key={i} className="bg-slate-50 rounded-xl p-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-6 rounded-full" style={{ backgroundColor: c.color }}></span>
                        <div>
                          <p className="font-bold text-sm text-slate-800">{c.name}</p>
                          <p className="text-xs text-slate-500">{c.party} {c.district}</p>
                        </div>
                      </div>
                      <span className="text-lg font-black text-amber-500">{c.sekihaiRate}%</span>
                    </div>
                    <div className="mt-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-amber-400" style={{ width: `${c.sekihaiRate}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-slate-800 mt-6 py-4 px-3 text-center">
        <p className="text-slate-400 text-xs">AI予測です。選挙結果を保証するものではありません。</p>
        <p className="text-slate-500 text-xs mt-1">更新: {lastUpdate || '2026年2月2日'}</p>
      </footer>
    </div>
  );
}
