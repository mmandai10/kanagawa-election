'use client';
import { useState } from 'react';

// 選挙区データ（全20区・最新候補者名 2026/2/2更新）
const districts = [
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
    id: 20, name: "20区", areas: "相模原市南区・座間市", prediction: "接戦", intensity: "激戦",
    candidates: [
      { name: "甘利明", party: "自民", status: "元", times: 13 },
      { name: "大塚小百合", party: "中道", status: "前", times: 1 }
    ],
    analysis: "甘利氏が13区から移動。大塚氏との一騎打ちは大接戦。"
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

const jiminSeats = districts.filter(d => d.prediction === '自民').length;
const chudoSeats = districts.filter(d => d.prediction === '中道').length;
const sessenSeats = districts.filter(d => d.prediction === '接戦').length;

const partyColors = {
  "自民": "#ef4444", "中道": "#3b82f6", "維新": "#22c55e", "国民": "#f97316",
  "共産": "#dc2626", "れいわ": "#ec4899", "参政": "#ea580c", "保守": "#78350f"
};

const partyBgColors = {
  "自民": "bg-red-500", "中道": "bg-blue-500", "維新": "bg-green-500", "国民": "bg-orange-500",
  "共産": "bg-red-700", "れいわ": "bg-pink-500", "参政": "bg-orange-600", "保守": "bg-amber-800"
};

export default function Home() {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showAllElected, setShowAllElected] = useState(false);

  const getPredictionColor = (prediction) => {
    if (prediction === '自民') return 'from-red-400 to-red-600';
    if (prediction === '中道') return 'from-blue-400 to-blue-600';
    return 'from-purple-400 to-purple-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <header className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 py-6 px-4 shadow-xl">
        <div className="max-w-4xl mx-auto">
          <p className="text-pink-100 text-xs font-bold tracking-wider">2026年2月8日投開票</p>
          <h1 className="text-3xl font-black text-white drop-shadow-lg tracking-tight">神奈川県衆議院選挙AI予測</h1>
          <p className="text-pink-100 text-sm mt-1 font-medium">小選挙区20区 + 南関東比例23議席</p>
        </div>
      </header>

      <nav className="bg-white/90 backdrop-blur-md border-b border-pink-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto flex">
          {[
            { key: 'overview', label: '概要', icon: '📊' },
            { key: 'districts', label: '小選挙区', icon: '🗳️' },
            { key: 'proportional', label: '比例代表', icon: '📈' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-4 text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === tab.key 
                  ? 'text-fuchsia-600 border-b-4 border-fuchsia-500 bg-fuchsia-50/50' 
                  : 'text-slate-500 hover:text-fuchsia-500 hover:bg-pink-50/50'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-4">
        {activeTab === 'overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white rounded-3xl p-5 shadow-lg border border-pink-100 hover:shadow-xl transition-shadow">
                <p className="text-slate-400 text-xs font-bold tracking-wider">小選挙区予測</p>
                <div className="flex items-end gap-2 mt-3">
                  <span className="text-4xl font-black text-red-500">{jiminSeats}</span>
                  <span className="text-sm text-slate-500 pb-1">自民</span>
                  <span className="text-slate-300 mx-1 pb-1">:</span>
                  <span className="text-4xl font-black text-blue-500">{chudoSeats}</span>
                  <span className="text-sm text-slate-500 pb-1">中道</span>
                </div>
                {sessenSeats > 0 && <p className="text-xs text-purple-500 mt-2 font-medium">接戦 {sessenSeats}区</p>}
              </div>
              <div className="bg-white rounded-3xl p-5 shadow-lg border border-pink-100 hover:shadow-xl transition-shadow">
                <p className="text-slate-400 text-xs font-bold tracking-wider">比例南関東</p>
                <p className="text-4xl font-black mt-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">23<span className="text-lg text-slate-400 ml-1">議席</span></p>
              </div>
              <div className="bg-white rounded-3xl p-5 shadow-lg border border-pink-100 hover:shadow-xl transition-shadow">
                <p className="text-slate-400 text-xs font-bold tracking-wider">神奈川比例復活</p>
                <p className="text-4xl font-black mt-3 text-amber-500">{kanagawaElected.length}<span className="text-lg text-slate-400 ml-1">名</span></p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <h2 className="text-sm font-black mb-4 text-slate-700 flex items-center gap-2">
                <span className="text-xl">🗾</span>選挙区マップ（タップで詳細）
              </h2>
              <div className="grid grid-cols-5 gap-2">
                {districts.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDistrict(d)}
                    className={`p-3 rounded-2xl text-center transition-all hover:scale-110 hover:-rotate-1 shadow-md bg-gradient-to-br ${getPredictionColor(d.prediction)} ${
                      selectedDistrict?.id === d.id ? 'ring-4 ring-yellow-400 ring-offset-2 scale-110' : ''
                    }`}
                  >
                    <p className="font-black text-white text-lg drop-shadow">{d.id}</p>
                    <p className="text-xs text-white/90 font-medium">{d.prediction === '接戦' ? '?' : d.prediction}</p>
                  </button>
                ))}
              </div>
            </div>

            {selectedDistrict && (
              <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-fuchsia-300 animate-in slide-in-from-bottom-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-black text-xl text-slate-800">神奈川{selectedDistrict.name}</h3>
                    <p className="text-slate-500 text-sm">{selectedDistrict.areas}</p>
                  </div>
                  <button onClick={() => setSelectedDistrict(null)} className="text-slate-300 hover:text-slate-600 text-3xl leading-none hover:rotate-90 transition-transform">&times;</button>
                </div>
                <div className="flex gap-2 mt-3 mb-4">
                  <span className={`px-4 py-2 rounded-full text-sm font-black text-white shadow-md bg-gradient-to-r ${getPredictionColor(selectedDistrict.prediction)}`}>
                    予測: {selectedDistrict.prediction}
                  </span>
                  <span className="px-4 py-2 rounded-full text-sm font-bold bg-slate-100 text-slate-600">{selectedDistrict.intensity}</span>
                </div>
                <div className="space-y-2 mb-4">
                  {selectedDistrict.candidates.map((c, i) => (
                    <div key={i} className="flex items-center justify-between bg-gradient-to-r from-slate-50 to-white rounded-2xl px-4 py-3 shadow-sm border border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className="w-4 h-4 rounded-full shadow-md" style={{ backgroundColor: partyColors[c.party] || '#94a3b8' }}></span>
                        <span className="font-bold text-slate-800">{c.name}</span>
                        <span className="text-xs text-slate-500 bg-slate-200 px-2 py-1 rounded-full font-medium">{c.status}{c.times > 0 ? ` ${c.times}回` : ''}</span>
                      </div>
                      <span className="text-sm font-black px-3 py-1 rounded-full text-white shadow-sm" style={{ backgroundColor: partyColors[c.party] || '#64748b' }}>{c.party}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-600 bg-gradient-to-r from-fuchsia-50 to-pink-50 p-4 rounded-2xl font-medium">{selectedDistrict.analysis}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'districts' && (
          <div className="space-y-4">
            {districts.map((d) => (
              <div key={d.id} className="bg-white rounded-3xl p-5 shadow-lg border border-pink-100 hover:shadow-xl transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white text-lg shadow-md bg-gradient-to-br ${getPredictionColor(d.prediction)}`}>{d.id}</span>
                    <div>
                      <span className="font-black text-lg text-slate-800">{d.id}区</span>
                      <p className="text-xs text-slate-500">{d.areas}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-black text-white shadow-sm bg-gradient-to-r ${getPredictionColor(d.prediction)}`}>
                      {d.prediction}
                    </span>
                    <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600">{d.intensity}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {d.candidates.map((c, i) => (
                    <div key={i} className="flex items-center justify-between text-sm bg-slate-50 rounded-xl px-4 py-2.5">
                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: partyColors[c.party] || '#94a3b8' }}></span>
                        <span className="font-bold text-slate-800">{c.name}</span>
                        <span className="text-xs text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">{c.status}{c.times > 0 ? `/${c.times}回` : ''}</span>
                      </div>
                      <span className="text-xs font-black px-2 py-1 rounded-full text-white" style={{ backgroundColor: partyColors[c.party] || '#64748b' }}>{c.party}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">{d.analysis}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'proportional' && (
          <div className="space-y-5">
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <h2 className="font-black mb-2 text-slate-800 flex items-center gap-2">
                <span className="text-xl">🏛️</span>南関東ブロック 比例代表 23議席
              </h2>
              <p className="text-xs text-slate-500 mb-4">神奈川・千葉・山梨</p>
              <div className="flex h-10 rounded-2xl overflow-hidden mb-4 shadow-inner">
                {proportionalData.map((p) => (
                  <div
                    key={p.party}
                    className="flex items-center justify-center text-xs font-black text-white"
                    style={{ width: `${(p.seats / 23) * 100}%`, backgroundColor: p.color }}
                  >
                    {p.seats >= 2 ? p.seats : ''}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {proportionalData.map((p) => (
                  <div key={p.party} className="flex justify-between bg-slate-50 rounded-xl px-4 py-3 items-center">
                    <span className="flex items-center gap-3">
                      <span className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: p.color }}></span>
                      <span className="text-slate-700 font-medium">{p.fullName}</span>
                    </span>
                    <span className="font-black text-lg" style={{ color: p.color }}>{p.seats}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <h3 className="font-black mb-4 text-slate-800 flex items-center gap-2">
                <span className="text-xl">🎯</span>神奈川関連 比例復活予測（{kanagawaElected.length}名）
              </h3>
              <div className="space-y-3">
                {kanagawaElected.sort((a, b) => b.sekihaiRate - a.sekihaiRate).map((c, i) => (
                  <div key={i} className="bg-gradient-to-r from-slate-50 to-white rounded-2xl p-4 shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-12 rounded-full" style={{ backgroundColor: c.color }}></span>
                        <div>
                          <p className="font-bold text-slate-800">{c.name}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-2">
                            <span className="font-bold px-2 py-0.5 rounded text-white text-xs" style={{ backgroundColor: c.color }}>{c.party}</span>
                            神奈川{c.district}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-amber-500">{c.sekihaiRate}%</p>
                        <p className="text-xs text-slate-400">惜敗率</p>
                      </div>
                    </div>
                    <div className="mt-3 h-3 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all bg-gradient-to-r from-amber-400 to-amber-500" style={{ width: `${c.sekihaiRate}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 rounded-3xl p-6 border-2 border-amber-200 shadow-lg">
              <h3 className="font-black mb-3 text-amber-800 flex items-center gap-2">
                <span className="text-xl">💡</span>惜敗率とは？
              </h3>
              <p className="text-sm text-amber-700 font-medium">惜敗率 = 自分の得票数 ÷ 当選者の得票数 × 100</p>
              <p className="text-xs text-amber-600 mt-2">同じ政党内で惜敗率が高い順に比例議席が割り当てられます。数字が高いほど復活当選しやすくなります。</p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gradient-to-r from-slate-800 to-slate-900 mt-10 py-6 px-4 text-center">
        <p className="text-slate-400 text-sm">AIによる予測です。実際の選挙結果を保証するものではありません。</p>
        <p className="text-slate-500 text-xs mt-2">最終更新: 2026年2月2日</p>
      </footer>
    </div>
  );
}
