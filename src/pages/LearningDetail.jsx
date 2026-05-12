import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, FileText, CheckCircle, Video, ListChecks, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { id: 'intro', label: '도입', icon: Play },
  { id: 'concept', label: '개념', icon: FileText },
  { id: 'video', label: '관련 영상', icon: Video },
  { id: 'practice', label: '실습(퀴즈)', icon: ListChecks },
  { id: 'finish', label: '마무리', icon: CheckCircle },
];

const LearningDetail = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [showBadgeModal, setShowBadgeModal] = useState(false);

  const handleComplete = () => {
    // 정확한 키로 로컬 스토리지에 완료 상태 저장 (배지 수집함과 연동)
    localStorage.setItem('mission_completed_6', 'true');
    localStorage.setItem('mission_completed_date_6', new Date().toISOString().split('T')[0]);
    
    // 🔔 새 배지 알림 활성화! (로비로 돌아갔을 때 보임)
    localStorage.setItem('new_badge_available', 'true');
    
    // 구버전 호환성을 위해 기존 키도 저장
    localStorage.setItem('class6_completed', 'true');

    // 배지 획득 모달 띄우기
    setShowBadgeModal(true);
  };

  const StepIcon = steps[currentStep].icon;

  return (
    <div className="w-full h-full min-h-[calc(100vh-120px)] bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/space-detective/dashboard')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <p className="text-xs font-bold text-gray-400 mb-1">2파트 사고력 별</p>
            <h1 className="text-xl font-extrabold text-[#1a3a8a]">6차시 — 인공지능의 자신 있는 거짓말</h1>
          </div>
        </div>

        {/* Progress Stepper */}
        <div className="flex items-center gap-2">
          {steps.map((step, idx) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center px-3 py-1.5 rounded-full text-sm font-bold transition-colors ${idx === currentStep ? 'bg-[#1a3a8a] text-white' :
                idx < currentStep ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
                }`}>
                {step.label}
              </div>
              {idx < steps.length - 1 && (
                <div className={`w-4 h-0.5 mx-1 ${idx < currentStep ? 'bg-green-200' : 'bg-gray-200'}`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 max-w-4xl w-full mx-auto p-8 flex flex-col justify-center">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-[500px]"
        >
          <div className="bg-[#1a3a8a]/5 p-8 flex flex-col items-center justify-center flex-1 border-b border-gray-100 relative">
            <div className="absolute top-4 left-4 flex gap-2">
              {/* Decorative dots */}
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>

            <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
              <StepIcon className="w-10 h-10 text-[#1a3a8a]" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-800 mb-4">{steps[currentStep].label} 영역</h2>
            <p className="text-gray-500 text-center max-w-lg">
              이 영역은 6차시 샘플 콘텐츠 중 <strong>{steps[currentStep].label}</strong> 부분입니다.
              <br />실제 서비스 시 영상 플레이어, 텍스트 카드, 혹은 인터랙티브 퀴즈 컴포넌트가 렌더링됩니다.
            </p>
          </div>

          <div className="p-6 bg-white flex justify-between items-center">
            <button
              onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            >
              이전
            </button>

            {currentStep < steps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
                className="bg-[#1a3a8a] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#152c6b] transition-colors"
              >
                다음 학습하기
              </button>
            ) : (
              <button
                onClick={handleComplete}
                className="bg-green-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors flex items-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                학습 완료 (배지 획득)
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* 🏅 배지 획득 축하 모달 */}
      <AnimatePresence>
        {showBadgeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center relative shadow-[0_0_60px_rgba(79,70,229,0.4)] border border-indigo-100 flex flex-col items-center"
            >
              {/* 반짝이는 배경 효과 */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-indigo-100/50 to-transparent"></div>
              </div>

              <div className="bg-emerald-100 p-3 rounded-full mb-6 relative z-10 shadow-inner border border-emerald-200">
                <Award className="w-8 h-8 text-emerald-600 animate-pulse" />
              </div>

              <h2 className="text-2xl font-black text-slate-800 mb-2 tracking-tight relative z-10">
                미션 클리어!
              </h2>
              <p className="text-slate-500 text-sm mb-6 font-bold relative z-10">
                <span className="text-indigo-600">✨ 팩트체커 배지 ✨</span> 획득
              </p>

              {/* 큼직한 획득 배지 애니메이션 */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.5, duration: 1, delay: 0.2 }}
                className="w-32 h-32 mb-8 relative z-10 drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)]"
              >
                <img
                  src="/images/badges/badge_06.png"
                  alt="팩트체커 배지"
                  className="w-full h-full object-contain"
                />
              </motion.div>

              <button
                onClick={() => navigate('/space-detective/dashboard')}
                className="w-full bg-indigo-600 text-white font-black py-4 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30 relative z-10 active:scale-95"
              >
                확인하고 대시보드로 가기
              </button>
            </motion.div>

            {/* 폭죽 효과 애니메이션 (가짜 파티클) */}
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 2, delay: 1 }}
              className="absolute inset-0 pointer-events-none"
            >
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{
                    x: "50vw", y: "50vh",
                    scale: 0
                  }}
                  animate={{
                    x: `${30 + Math.random() * 40}vw`,
                    y: `${20 + Math.random() * 60}vh`,
                    scale: Math.random() * 2 + 1,
                    rotate: Math.random() * 360
                  }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="absolute w-3 h-3 bg-yellow-400 rounded-sm shadow-sm"
                  style={{ backgroundColor: ['#facc15', '#60a5fa', '#34d399', '#f472b6', '#a855f7'][i % 5] }}
                />
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LearningDetail;
