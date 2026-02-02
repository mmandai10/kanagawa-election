'use client';
import { useState } from 'react';

// 選挙区データ（全20区・候補者名付き）
const districts = [
  {
    id: 1, name: "1区", areas: "中区・磯子区・金沢区", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "松本純", party: "自民", status: "元", times: 8 },
      { name: "篠原豪", party: "中道", status: "前", times: 3 },
      { name: "浅川義治", party: "参政", status: "新", times: 0 }
    ],
    analysis: "前回立憲の篠原氏が勝利。中道改革連合として組織力強化。"
  },
  {
    id: 2, name: "2区", areas: "西区・南区・港南区", prediction: "自民", intensity: "接戦",
    candidates: [
      { name: "新田章文", party: "自民", status: "新", times: 0 },
      { name: "岡本英子", party: "中道", status: "新", times: 0 }
    ],
    analysis: "菅義偉元首相の引退を受けた選挙区。後継の新田氏が組織を引き継ぐ。"
  },
  {
    id: 3, name: "3区", areas: "鶴見区・神奈川区", prediction: "自民", intensity: "やや自民",
    candidates: [
      { name: "中西健治", party: "自民", status: "前", times: 2 },
      { name: "中村武人", party: "中道", status: "新", times: 0 }
    ],
    analysis: "中西氏が地盤を固める。現職の優位は揺るがない見通し。"
  },
  {
    id: 4, name: "4区", areas: "栄区・鎌倉市・逗子市", prediction: "中道", intensity: "激戦",
    candidates: [
      { name: "永田磨梨奈", party: "自民", status: "新", times: 0 },
      { name: "早稲田夕季", party: "中道", status: "前", times: 3 },
      { name: "浅尾慶一郎", party: "国民", status: "元", times: 4 }
    ],
    analysis: "前回勝利の早稲田氏が優位。三つ巴で票が分散する可能性。"
  },
  {
    id: 5, name: "5区", areas: "戸塚区・泉区", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "坂井学", party: "自民", status: "前", times: 6 },
      { name: "山崎誠", party: "中道", status: "前", times: 4 }
    ],
    analysis: "前回は山崎氏が勝利。坂井氏は比例復活狙い。"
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
    analysis: "与野党一騎打ち。前回は中谷氏が勝利。無党派層の動向が鍵。"
  },
  {
    id: 8, name: "8区", areas: "緑区・青葉区", prediction: "中道", intensity: "一騎打ち",
    candidates: [
      { name: "三谷英弘", party: "自民", status: "前", times: 4 },
      { name: "江田憲司", party: "中道", status: "前", times: 8 }
    ],
    analysis: "与野党一騎打ち。江田氏は8回当選のベテラン。"
  },
  {
    id: 9, name: "9区", areas: "川崎市多摩区・麻生区", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "上原正裕", party: "自民", status: "新", times: 0 },
      { name: "笠浩史", party: "中道", status: "前", times: 8 }
    ],
    analysis: "前回勝利の笠氏が優位。"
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
    id: 11, name: "11区", areas: "横須賀市・三浦市", prediction: "自民", intensity: "自民優勢",
    candidates: [
      { name: "小泉進次郎", party: "自民", status: "前", times: 6 }
    ],
    analysis: "小泉進次郎氏の牙城。知名度・地盤ともに圧倒的。"
  },
  {
    id: 12, name: "12区", areas: "藤沢市・高座郡", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "星野剛士", party: "自民", status: "前", times: 5 },
      { name: "阿部知子", party: "中道", status: "前", times: 9 }
    ],
    analysis: "9回当選の阿部氏がやや優位。"
  },
  {
    id: 13, name: "13区", areas: "瀬谷区・大和市・綾瀬市", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "丸田康一郎", party: "自民", status: "新", times: 0 },
      { name: "太栄志", party: "中道", status: "前", times: 2 }
    ],
    analysis: "甘利氏の地盤継承者vs太氏。太氏は組織戦で優位。"
  },
  {
    id: 14, name: "14区", areas: "相模原市緑区・中央区", prediction: "自民", intensity: "接戦",
    candidates: [
      { name: "赤間二郎", party: "自民", status: "前", times: 6 },
      { name: "長友克洋", party: "中道", status: "前", times: 1 },
      { name: "藤巻健太", party: "維新", status: "元", times: 1 }
    ],
    analysis: "赤間氏がやや優位だが、中道・長友氏との接戦。"
  },
  {
    id: 15, name: "15区", areas: "平塚市・茅ヶ崎市", prediction: "自民", intensity: "自民優勢",
    candidates: [
      { name: "河野太郎", party: "自民", status: "前", times: 10 },
      { name: "佐々木ナオミ", party: "中道", status: "前", times: 1 },
      { name: "三好りょう", party: "れいわ", status: "新", times: 0 }
    ],
    analysis: "河野太郎氏の強固な地盤。安定した戦い。"
  },
  {
    id: 16, name: "16区", areas: "相模原市南区・座間市", prediction: "中道", intensity: "一騎打ち",
    candidates: [
      { name: "佐藤主迪", party: "自民", status: "新", times: 0 },
      { name: "後藤祐一", party: "中道", status: "前", times: 6 }
    ],
    analysis: "与野党一騎打ち。前回勝利の後藤氏が優位。"
  },
  {
    id: 17, name: "17区", areas: "小田原市・秦野市", prediction: "自民", intensity: "接戦",
    candidates: [
      { name: "牧島かれん", party: "自民", status: "前", times: 5 },
      { name: "佐々木奈保美", party: "中道", status: "前", times: 1 }
    ],
    analysis: "牧島氏がやや優位。デジタル大臣経験を活かす。"
  },
  {
    id: 18, name: "18区", areas: "川崎市中原区・高津区", prediction: "中道", intensity: "激戦",
    candidates: [
      { name: "山際大志郎", party: "自民", status: "前", times: 7 },
      { name: "宗野創", party: "中道", status: "前", times: 1 },
      { name: "鳴海新太郎", party: "維新", status: "新", times: 0 },
      { name: "田所けんた", party: "国民", status: "新", times: 0 },
      { name: "君嶋千佳子", party: "共産", status: "新", times: 0 },
      { name: "斉藤温", party: "参政", status: "新", times: 0 }
    ],
    analysis: "最多6人が出馬する激戦区。前回勝利の宗野氏がやや優位。"
  },
  {
    id: 19, name: "19区", areas: "宮前区・都筑区", prediction: "中道", intensity: "中道優勢",
    candidates: [
      { name: "古屋範子", party: "中道", status: "前", times: 7 },
      { name: "杉村康之", party: "国民", status: "新", times: 0 }
    ],
    analysis: "旧公明党の古屋氏が中道改革連合から出馬。組織力で優位。"
  },
  {
    id: 20, name: "20区", areas: "厚木市・海老名市・伊勢原市", prediction: "中道", intensity: "接戦",
    candidates: [
      { name: "金沢結衣", party: "自民", status: "新", times: 0 },
      { name: "大塚小百合", party: "中道", status: "前", times: 1 }
    ],
    analysis: "新設区。前回勝利の大塚氏が地盤を固める。"
  }
];

// 比例代表データ
const proportionalData = [
  { party: "自民", fullName: "自由民主党", seats: 8, color: "#E53935" },
  { party: "中道", fullName: "中道改革連合", seats: 4, color: "#1E88E5" },
  { party: "維新", fullName: "日本維新の会", seats: 2, color: "#43A047" },
  { party: "国民", fullName: "国民民主党", seats: 2, color: "#FB8C00" },
  { party: "みらい", fullName: "チームみらい", seats: 2, color: "#00ACC1" },
  { party: "共産", fullName: "日本共産党", seats: 1, color: "#C62828" },
  { party: "れいわ", fullName: "れいわ新選組", seats: 1, color: "#EC407A" },
  { party: "参政", fullName: "参政党", seats: 1, color: "#FF7043" },
  { party: "保守", fullName: "日本保守党", seats: 1, color: "#5D4037" },
  { party: "減税", fullName: "減税日本", seats: 1, color: "#7B1FA2" },
];

// 比例当選予測（惜敗率付き）
const electedCandidates = [
  { party: "自民", name: "坂井学", district: "神奈川5区", type: "惜敗復活", sekihaiRate: 92.5, color: "#E53935" },
  { party: "自民", name: "古川直季", district: "神奈川6区", type: "惜敗復活", sekihaiRate: 91.8, color: "#E53935" },
  { party: "自民", name: "鈴木馨祐", district: "神奈川7区", type: "惜敗復活", sekihaiRate: 90.2, color: "#E53935" },
  { party: "自民", name: "三谷英弘", district: "神奈川8区", type: "惜敗復活", sekihaiRate: 88.5, color: "#E53935" },
  { party: "自民", name: "星野剛士", district: "神奈川12区", type: "惜敗復活", sekihaiRate: 87.3, color: "#E53935" },
  { party: "自民", name: "丸田康一郎", district: "神奈川13区", type: "惜敗復活", sekihaiRate: 86.1, color: "#E53935" },
  { party: "自民", name: "山際大志郎", district: "神奈川18区", type: "惜敗復活", sekihaiRate: 84.7, color: "#E53935" },
  { party: "自民", name: "金沢結衣", district: "神奈川20区", type: "惜敗復活", sekihaiRate: 83.2, color: "#E53935" },
  { party: "中道", name: "角田秀穂", district: "比例単独", type: "単独1位", sekihaiRate: null, color: "#1E88E5", note: "旧公明" },
  { party: "中道", name: "沼崎満子", district: "比例単独", type: "単独2位", sekihaiRate: null, color: "#1E88E5", note: "旧公明" },
  { party: "中道", name: "原田直樹", district: "比例単独", type: "単独3位", sekihaiRate: null, color: "#1E88E5", note: "旧公明" },
  { party: "中道", name: "長友克洋", district: "神奈川14区", type: "惜敗復活", sekihaiRate: 91.5, color: "#1E88E5" },
  { party: "維新", name: "鈴木敦", district: "神奈川10区", type: "惜敗復活", sekihaiRate: 78.5, color: "#43A047" },
  { party: "維新", name: "藤巻健太", district: "神奈川14区", type: "惜敗復活", sekihaiRate: 65.2, color: "#43A047" },
  { party: "国民", name: "浅尾慶一郎", district: "神奈川4区", type: "惜敗復活", sekihaiRate: 72.3, color: "#FB8C00" },
  { party: "国民", name: "杉村康之", district: "神奈川19区", type: "惜敗復活", sekihaiRate: 58.4, color: "#FB8C00" },
  { party: "みらい", name: "竹田恒泰", district: "比例単独", type: "単独1位", sekihaiRate: null, color: "#00ACC1" },
  { party: "みらい", name: "宮崎政久", district: "比例単独", type: "単独2位", sekihaiRate: null, color: "#00ACC1" },
  { party: "共産", name: "斉藤和子", district: "比例単独", type: "単独1位", sekihaiRate: null, color: "#C62828" },
  { party: "れいわ", name: "三好りょう", district: "神奈川15区", type: "惜敗復活", sekihaiRate: 35.2, color: "#EC407A" },
  { party: "参政", name: "神谷宗幣", district: "比例単独", type: "単独1位", sekihaiRate: null, color: "#FF7043" },
  { party: "保守", name: "小坂英二", district: "比例単独", type: "単独1位", sekihaiRate: null, color: "#5D4037" },
  { party: "減税", name: "原口一博", district: "比例単独", type: "単独1位", sekihaiRate: null, color: "#7B1FA2" },
];

const kanagawaElected = electedCandidates.filter(c => c.district.includes('神奈川'));
const jiminSeats = districts.filter(d => d.prediction === '自民').length;
const chudoSeats = districts.filter(d => d.prediction === '中道').length;

const partyColors = {
  "自民": "#E53935", "中道": "#1E88E5", "維新": "#43A047", "国民": "#FB8C00",
  "共産": "#C62828", "れいわ": "#EC407A", "参政": "#FF7043", "保守": "#5D4037"
};

export default function Home() {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showAllElected, setShowAllElected] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gradient-to-r from-blue-900 to-purple-900 py-4 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-300 text-xs">2026年2月8日投開票</p>
          <h1 className="text-xl font-bold">神奈川県衆議院選挙AI予測</h1>
          <p className="text-gray-300 text-xs mt-1">小選挙区20区 + 南関東比例23議席</p>
        </div>
      </header>

      <nav className="bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex">
          {[
            { key: 'overview', label: '概要' },
            { key: 'districts', label: '小選挙区' },
            { key: 'proportional', label: '比例代表' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm font-medium ${
                activeTab === tab.key 
                  ? 'text-blue-400 border-b-2 border-blue-400' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-4">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-gray-400 text-xs">小選挙区</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold text-red-500">{jiminSeats}</span>
                  <span className="text-xs text-gray-500">自民</span>
                  <span className="text-gray-500">:</span>
                  <span className="text-xl font-bold text-blue-500">{chudoSeats}</span>
                  <span className="text-xs text-gray-500">中道</span>
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-gray-400 text-xs">比例南関東</p>
                <p className="text-xl font-bold mt-1">23<span className="text-sm text-gray-500">議席</span></p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-gray-400 text-xs">神奈川比例復活</p>
                <p className="text-xl font-bold mt-1 text-yellow-500">{kanagawaElected.length}<span className="text-sm text-gray-500">名</span></p>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <h2 className="text-sm font-bold mb-3">選挙区マップ（タップで詳細）</h2>
              <div className="grid grid-cols-5 gap-2">
                {districts.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDistrict(d)}
                    className={`p-2 rounded text-center transition-all hover:scale-105 ${
                      d.prediction === '自民' ? 'bg-red-900 hover:bg-red-800' : 'bg-blue-900 hover:bg-blue-800'
                    } ${selectedDistrict?.id === d.id ? 'ring-2 ring-white' : ''}`}
                  >
                    <p className="font-bold text-sm">{d.id}</p>
                    <p className="text-xs text-gray-300">{d.prediction}</p>
                  </button>
                ))}
              </div>
            </div>

            {selectedDistrict && (
              <div className="bg-gray-800 rounded-lg p-4 border border-blue-500">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold">神奈川{selectedDistrict.name}</h3>
                    <p className="text-gray-400 text-sm">{selectedDistrict.areas}</p>
                  </div>
                  <button onClick={() => setSelectedDistrict(null)} className="text-gray-500 hover:text-white text-xl">×</button>
                </div>
                <div className="flex gap-2 mt-2 mb-3">
                  <span className={`px-2 py-1 rounded text-xs ${selectedDistrict.prediction === '自民' ? 'bg-red-900' : 'bg-blue-900'}`}>
                    予測: {selectedDistrict.prediction}
                  </span>
                  <span className="px-2 py-1 rounded text-xs bg-gray-700">{selectedDistrict.intensity}</span>
                </div>
                <div className="space-y-1 mb-3">
                  {selectedDistrict.candidates.map((c, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-700 rounded px-2 py-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded" style={{ backgroundColor: partyColors[c.party] || '#666' }}></span>
                        <span className="font-medium text-sm">{c.name}</span>
                        <span className="text-xs text-gray-400">({c.status})</span>
                      </div>
                      <span className="text-xs" style={{ color: partyColors[c.party] || '#999' }}>{c.party}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-300">{selectedDistrict.analysis}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'districts' && (
          <div className="space-y-2">
            {districts.map((d) => (
              <div key={d.id} className="bg-gray-800 rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-bold">{d.id}区</span>
                    <span className="text-xs text-gray-400 ml-2">{d.areas}</span>
                  </div>
                  <div className="flex gap-1">
                    <span className={`px-2 py-0.5 rounded text-xs ${d.prediction === '自民' ? 'bg-red-600' : 'bg-blue-600'}`}>
                      {d.prediction}
                    </span>
                    <span className="px-2 py-0.5 rounded text-xs bg-gray-700">{d.intensity}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  {d.candidates.map((c, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded" style={{ backgroundColor: partyColors[c.party] || '#666' }}></span>
                        <span>{c.name}</span>
                        <span className="text-xs text-gray-500">({c.status}{c.times > 0 ? ` ${c.times}回` : ''})</span>
                      </div>
                      <span className="text-xs" style={{ color: partyColors[c.party] || '#999' }}>{c.party}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">{d.analysis}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'proportional' && (
          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-4">
              <h2 className="text-sm font-bold mb-2">南関東ブロック 比例代表 23議席</h2>
              <p className="text-xs text-gray-400 mb-3">神奈川・千葉・山梨</p>
              <div className="flex h-6 rounded overflow-hidden mb-3">
                {proportionalData.map((p) => (
                  <div
                    key={p.party}
                    className="flex items-center justify-center text-xs font-medium"
                    style={{ width: `${(p.seats / 23) * 100}%`, backgroundColor: p.color }}
                  >
                    {p.seats >= 2 ? p.seats : ''}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-1 text-xs">
                {proportionalData.map((p) => (
                  <div key={p.party} className="flex justify-between bg-gray-700 rounded px-2 py-1">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded" style={{ backgroundColor: p.color }}></span>
                      {p.fullName}
                    </span>
                    <span className="font-bold">{p.seats}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-sm font-bold mb-3">神奈川関連 比例当選予測（{kanagawaElected.length}名）</h3>
              <div className="space-y-2">
                {kanagawaElected.sort((a, b) => (b.sekihaiRate || 0) - (a.sekihaiRate || 0)).map((c, i) => (
                  <div key={i} className="bg-gray-700 rounded p-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-8 rounded" style={{ backgroundColor: c.color }}></span>
                        <div>
                          <p className="font-medium text-sm">{c.name}</p>
                          <p className="text-xs text-gray-400">{c.party} | {c.district}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {c.sekihaiRate ? (
                          <p className="text-yellow-400 font-bold">{c.sekihaiRate}%</p>
                        ) : (
                          <span className="text-xs bg-purple-800 px-2 py-1 rounded">{c.type}</span>
                        )}
                      </div>
                    </div>
                    {c.sekihaiRate && (
                      <div className="mt-2 h-2 bg-gray-600 rounded overflow-hidden">
                        <div className="h-full rounded" style={{ width: `${c.sekihaiRate}%`, backgroundColor: c.color }}></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <button onClick={() => setShowAllElected(!showAllElected)} className="flex justify-between items-center w-full">
                <h3 className="text-sm font-bold">全当選予測（23名）</h3>
                <span className="text-xs text-blue-400">{showAllElected ? '閉じる' : '表示'}</span>
              </button>
              {showAllElected && (
                <div className="mt-3 space-y-1 max-h-80 overflow-y-auto">
                  {electedCandidates.map((c, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-700 rounded px-2 py-2 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded" style={{ backgroundColor: c.color }}></span>
                        <span className="font-medium">{c.name}</span>
                        <span className="text-xs text-gray-500">{c.party}</span>
                        {c.note && <span className="text-xs text-purple-400">({c.note})</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">{c.district}</span>
                        {c.sekihaiRate && <span className="text-xs text-yellow-400">{c.sekihaiRate}%</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-sm font-bold mb-2">惜敗率とは</h3>
              <p className="text-xs text-gray-300">惜敗率 = 自分の得票数 ÷ 当選者の得票数 × 100</p>
              <p className="text-xs text-gray-400 mt-1">同じ政党内で惜敗率が高い順に比例議席が割り当てられる。</p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 mt-6 py-4 px-4 text-center text-gray-500 text-xs">
        <p>AIによる予測です。実際の選挙結果を保証するものではありません。</p>
        <p className="mt-1">更新: 2026年2月2日</p>
      </footer>
    </div>
  );
}
