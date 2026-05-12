import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, CheckCircle, Flame, Trophy, Star } from 'lucide-react';

const badgesData = [
  // 1파트: 이해의 별 (1~5차시)
  { id: 1, part: '이해의 별', name: 'AI 탐정 입문 배지', desc: '1차시 — 인공지능이 뭐예요? 우리 곁에도 있나요?', img: '/images/badges/badge_01.png', defaultUnlocked: false },
  { id: 2, part: '이해의 별', name: '패턴 분석가 배지', desc: '2차시 — 인공지능은 어떻게 생각하나요?', img: '/images/badges/badge_02.png', defaultUnlocked: false },
  { id: 3, part: '이해의 별', name: 'AI 추리 마스터 배지', desc: '3차시 — 인공지능 답변에 숨겨진 비밀', img: '/images/badges/badge_03.png', defaultUnlocked: false },
  { id: 4, part: '이해의 별', name: '데이터 수집가 배지', desc: '4차시 — 세상의 모든 것은 데이터예요', img: '/images/badges/badge_04.png', defaultUnlocked: false },
  { id: 5, part: '이해의 별', name: '데이터 분석가 배지', desc: '5차시 — 인공지능은 데이터를 먹고 자라요', img: '/images/badges/badge_05.png', defaultUnlocked: false },

  // 2파트: 사고력 별 (6~11차시)
  { id: 6, part: '사고력 별', name: '팩트체커 배지', desc: '6차시 — 인공지능의 자신 있는 거짓말', img: '/images/badges/badge_06.png', defaultUnlocked: false },
  { id: 7, part: '사고력 별', name: '진실 감별사 배지', desc: '7차시 — 이 정보를 믿어도 될까요?', img: '/images/badges/badge_07.png', defaultUnlocked: false },
  { id: 8, part: '사고력 별', name: '정보 검증 탐정 배지', desc: '8차시 — 진짜일까요, 가짜일까요?', img: '/images/badges/badge_08.png', defaultUnlocked: false },
  { id: 9, part: '사고력 별', name: '편향 탐지자 배지', desc: '9차시 — 인공지능에도 편견이 있어요', img: '/images/badges/badge_09.png', defaultUnlocked: false },
  { id: 10, part: '사고력 별', name: '공정 수호자 배지', desc: "10차시 — 골고루 섞인 '공정한 데이터' 만들기", img: '/images/badges/badge_10.png', defaultUnlocked: false },
  { id: 11, part: '사고력 별', name: '올바른 선택 배지', desc: '11차시 — 인공지능 탐정의 올바른 선택', img: '/images/badges/badge_11.png', defaultUnlocked: false },

  // 3파트: 윤리의 별 (12~17차시)
  { id: 12, part: '윤리의 별', name: '정보 수호자 배지', desc: '12차시 — 내 데이터는 어디로 갈까요?', img: '/images/badges/badge_12.png', defaultUnlocked: false },
  { id: 13, part: '윤리의 별', name: '출처 탐정 배지', desc: '13차시 — 인공지능 결과물의 주인은 누구일까요?', img: '/images/badges/badge_13.png', defaultUnlocked: false },
  { id: 14, part: '윤리의 별', name: '정직한 용기 배지', desc: "14차시 — 나를 위한 공부, '정직한 인공지능'", img: '/images/badges/badge_14.png', defaultUnlocked: false },
  { id: 15, part: '윤리의 별', name: '진실 방패 배지', desc: '15차시 — 가짜 정보의 확산을 막는 용기', img: '/images/badges/badge_15.png', defaultUnlocked: false },
  { id: 16, part: '윤리의 별', name: '디지털 시민 배지', desc: '16차시 — 세상을 바꾸는 선한 영향력', img: '/images/badges/badge_16.png', defaultUnlocked: false },
  { id: 17, part: '윤리의 별', name: '품격있는 탐정 배지', desc: '17차시 — 인공지능을 대하는 나의 품격', img: '/images/badges/badge_17.png', defaultUnlocked: false },

  // 4파트: 창의의 별 (18~24차시)
  { id: 18, part: '창의의 별', name: '질문 마법사 배지', desc: '18차시 — 인공지능에게 말 거는 법을 배워요', img: '/images/badges/badge_18.png', defaultUnlocked: false },
  { id: 19, part: '창의의 별', name: '질문 설계자 배지', desc: '19차시 — 질문에 따라 결과가 달라지는 이유', img: '/images/badges/badge_19.png', defaultUnlocked: false },
  { id: 20, part: '창의의 별', name: '질문 마스터 배지', desc: '20차시 — 나만의 프롬프트 공식을 만들어요', img: '/images/badges/badge_20.png', defaultUnlocked: false },
  { id: 21, part: '창의의 별', name: '공감 요원 배지', desc: '21차시 — 인공지능도 못 하는 것이 있어요!', img: '/images/badges/badge_21.png', defaultUnlocked: false },
  { id: 22, part: '창의의 별', name: '미래 파일럿 배지', desc: '22차시 — 인공지능 프로젝트를 기획해봐요', img: '/images/badges/badge_22.png', defaultUnlocked: false },
  { id: 23, part: '창의의 별', name: '미래 직업 도전자 배지', desc: '23차시 — 변화하는 직업과 나의 꿈', img: '/images/badges/badge_23.png', defaultUnlocked: false },
  { id: 24, part: '창의의 별', name: '미래 하루 스케치 배지', desc: '24차시 — 10년 뒤 나의 하루를 그려요', img: '/images/badges/badge_24.png', defaultUnlocked: false },
];

const getFilterStyle = (unlocked) => {
  if (!unlocked) return 'grayscale opacity-40 contrast-75 scale-95';
  return 'drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] scale-100 hover:scale-110 transition-transform duration-300';
};

// 별자리별 고유 색상 매핑
const categoryColors = {
  '이해의 별': 'text-blue-600 bg-blue-50 border-blue-200',
  '사고력 별': 'text-emerald-600 bg-emerald-50 border-emerald-200',
  '윤리의 별': 'text-violet-600 bg-violet-50 border-violet-200',
  '창의의 별': 'text-rose-600 bg-rose-50 border-rose-200',
};

const BadgeCollection = ({ isOpen, onClose }) => {
  const [unlockedIds, setUnlockedIds] = useState([]);

  useEffect(() => {
    if (!isOpen) return;

    // Load completed missions from local storage
    const completedList = [];
    badgesData.forEach(badge => {
      const storageKey = `mission_completed_${badge.id}`;
      const isCompleted = localStorage.getItem(storageKey) === 'true';
      if (badge.defaultUnlocked || isCompleted) {
        completedList.push(badge.id);
      }
    });
    setUnlockedIds(completedList);
  }, [isOpen]);

  if (!isOpen) return null;

  const totalBadgesCount = badgesData.length;
  const unlockedCount = unlockedIds.length;
  const completionPct = Math.round((unlockedCount / totalBadgesCount) * 100);

  // 별자리별로 데이터 그룹화
  const groupedBadges = badgesData.reduce((acc, badge) => {
    if (!acc[badge.part]) acc[badge.part] = [];
    acc[badge.part].push(badge);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white text-slate-800 rounded-3xl w-full max-w-5xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col relative font-sans max-h-[90vh] border border-slate-200"
        >
          {/* Header */}
          <div className="bg-slate-50 py-5 px-7 flex items-center justify-between border-b border-slate-200">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-2.5 rounded-2xl border border-indigo-200 shadow-sm">
                <Award className="w-7 h-7 text-indigo-600 animate-pulse" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-slate-800 block mb-0.5">나의 AI 탐정 배지 도감</span>
                <span className="text-sm font-semibold text-slate-500">총 24차시의 미션을 클리어하여 프리미엄 배지를 완성해 보세요!</span>
              </div>
            </div>
            <button onClick={onClose} className="p-2.5 bg-white hover:bg-slate-100 rounded-full transition-colors border border-slate-200 shadow-sm">
              <X className="w-5 h-5 text-slate-500 hover:text-slate-700" />
            </button>
          </div>

          {/* Progress Section */}
          <div className="bg-white py-5 px-8 border-b border-slate-100 flex flex-col sm:flex-row items-center gap-6 justify-between shadow-sm z-10">
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 p-1.5 rounded-full">
                <Flame className="w-5 h-5 text-amber-500" />
              </div>
              <span className="text-base font-black text-slate-700">
                수집 진행률: <span className="text-indigo-600">{unlockedCount}</span> / {totalBadgesCount} 개 획득 완료
              </span>
            </div>
            <div className="flex-1 max-w-lg w-full flex items-center gap-4">
              <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden p-[2px] border border-slate-200 relative shadow-inner">
                <div
                  className="bg-gradient-to-r from-indigo-400 to-indigo-600 h-full rounded-full transition-all duration-1000 ease-out shadow-sm relative"
                  style={{ width: `${completionPct}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
              <span className="text-base font-black text-indigo-600 w-10 text-right">{completionPct}%</span>
            </div>
          </div>

          {/* Body Content - Grouped by Part */}
          <div className="p-8 overflow-y-auto max-h-[60vh] bg-slate-50 custom-scrollbar flex flex-col gap-10">
            {Object.entries(groupedBadges).map(([partName, badges], index) => (
              <div key={partName} className="flex flex-col gap-4">
                {/* Section Header */}
                <div className="flex items-center gap-3 border-b-2 border-slate-200 pb-2">
                  <div className={`px-3 py-1 rounded-lg text-sm font-black border shadow-sm ${categoryColors[partName]}`}>
                    {partName}
                  </div>
                  <span className="text-sm font-bold text-slate-400">
                    {badges.filter(b => unlockedIds.includes(b.id)).length} / {badges.length} 완료
                  </span>
                </div>

                {/* Section Grid: Gallery Style */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {badges.map((badge) => {
                    const isUnlocked = unlockedIds.includes(badge.id);

                    return (
                      <div
                        key={badge.id}
                        className={`rounded-2xl p-4 border flex flex-col items-center justify-center gap-3 relative transition-all duration-300 aspect-square ${isUnlocked
                          ? 'bg-white border-indigo-200 shadow-[0_4px_15px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(79,70,229,0.12)] hover:border-indigo-300 hover:-translate-y-1'
                          : 'bg-slate-100/50 border-slate-200 opacity-70 hover:opacity-100 grayscale-[0.2]'
                          }`}
                      >
                        {/* 큼직한 차시 배지 텍스트 */}
                        <span className={`absolute top-2 left-2 text-[10px] font-black px-2 py-0.5 rounded-md border z-20 ${isUnlocked ? 'bg-indigo-50 text-indigo-600 border-indigo-200' : 'bg-slate-200 text-slate-500 border-slate-300'}`}>
                          {badge.id}차시
                        </span>

                        {/* Badge Emblem Container - 크게 키움! */}
                        <div className={`w-full h-full relative flex items-center justify-center p-2 mt-2 transition-colors`}>
                          <img
                            src={badge.img}
                            alt={badge.name}
                            className={`w-full h-full object-contain ${getFilterStyle(isUnlocked)}`}
                            onError={(e) => {
                              // Fallback
                              e.target.src = `/images/badges/badge_${String(badge.id).padStart(2, '0')}.png`;
                            }}
                          />
                        </div>

                        {/* 체크마크 */}
                        {isUnlocked && (
                          <CheckCircle className="absolute bottom-2 right-2 w-6 h-6 text-emerald-500 bg-white rounded-full border-2 border-white z-10 shadow-sm" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-5 border-t border-slate-200 bg-white flex justify-between items-center rounded-b-3xl">
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-400" />
              별자리 탐정 임무 완료 시 해당 차시 고유 배지가 잠금 해제됩니다.
            </span>
            <button
              onClick={onClose}
              className="bg-slate-800 hover:bg-slate-700 text-white font-black py-2.5 px-8 rounded-xl transition-all active:scale-95 text-sm shadow-md"
            >
              확인 🛸
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BadgeCollection;
