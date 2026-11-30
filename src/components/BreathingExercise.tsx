import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

type BreathPhaseKey = 'inhale' | 'hold' | 'exhale';

interface BreathPhaseConfig {
  key: BreathPhaseKey;
  label: string;
  shortLabel: string;
  duration: number;
  instruction: string;
  scale: number;
  ringColor: string;
  orbGradient: string;
}

const PHASES: BreathPhaseConfig[] = [
  {
    key: 'inhale',
    label: 'Hít vào nhẹ nhàng',
    shortLabel: 'Hít vào',
    duration: 4,
    instruction: 'Khép nhẹ môi, hít sâu bằng mũi và cảm nhận lồng ngực mở rộng.',
    scale: 1.24,
    ringColor: 'bg-[#BAE6FD]/75',
    orbGradient: 'from-[#38BDF8] to-[#0284C7]',
  },
  {
    key: 'hold',
    label: 'Giữ hơi thật êm',
    shortLabel: 'Giữ hơi',
    duration: 7,
    instruction: 'Thả lỏng vai và giữ nhịp thở nhẹ nhàng, không gồng cứng.',
    scale: 1.24,
    ringColor: 'bg-[#BBF7D0]/80',
    orbGradient: 'from-[#34D399] to-[#16A34A]',
  },
  {
    key: 'exhale',
    label: 'Thở ra thật chậm',
    shortLabel: 'Thở ra chậm',
    duration: 8,
    instruction: 'Mở hé môi, thở ra đều và chậm để mọi căng thẳng tan dần.',
    scale: 0.84,
    ringColor: 'bg-[#E0F2FE]/80',
    orbGradient: 'from-[#60A5FA] to-[#0284C7]',
  },
];

export const BreathingExercise: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].duration);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const currentPhase = PHASES[phaseIndex];

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) {
          return prev - 1;
        }
        // Advance to next phase
        setPhaseIndex((currentIdx) => {
          const nextIdx = (currentIdx + 1) % PHASES.length;
          if (nextIdx === 0) {
            setCompletedCycles((c) => c + 1);
          }
          setSecondsLeft(PHASES[nextIdx].duration);
          return nextIdx;
        });
        return prev;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning]);

  function handleToggle() {
    if (!hasStarted) {
      setHasStarted(true);
    }
    setIsRunning((prev) => !prev);
  }

  function handleReset() {
    setIsRunning(false);
    setHasStarted(false);
    setPhaseIndex(0);
    setSecondsLeft(PHASES[0].duration);
    setCompletedCycles(0);
  }

  // Smooth transition duration matched to phase when running
  const orbScale = hasStarted ? currentPhase.scale : 0.96;
  const transitionDuration = !isRunning
    ? '600ms'
    : currentPhase.key === 'inhale'
      ? '4000ms'
      : currentPhase.key === 'exhale'
        ? '8000ms'
        : '500ms';

  return (
    <section
      aria-label="Bài tập hít thở 4-7-8"
      className="bg-white border border-[#BAE6FD] rounded-3xl shadow-[0_4px_20px_rgba(3,105,161,0.06)] p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Interactive Breathing Circle Stage */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center py-4 sm:py-6">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            {/* Outer soft breathing aura */}
            <div
              className={`absolute inset-4 rounded-full ${currentPhase.ringColor} transition-transform ease-in-out`}
              style={{
                transform: `scale(${orbScale * 1.08})`,
                transitionDuration,
              }}
              aria-hidden="true"
            />
            {/* Middle gentle halo */}
            <div
              className="absolute inset-8 rounded-full bg-[#DCEFFA]/80 transition-transform ease-in-out"
              style={{
                transform: `scale(${orbScale * 1.02})`,
                transitionDuration,
              }}
              aria-hidden="true"
            />
            {/* Main breathing orb */}
            <div
              className={`relative w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br ${currentPhase.orbGradient} shadow-[0_14px_34px_rgba(64,136,173,0.22)] flex flex-col items-center justify-center text-white transition-transform ease-in-out select-none`}
              style={{
                transform: `scale(${orbScale})`,
                transitionDuration,
              }}
            >
              <span className="font-display text-5xl sm:text-6xl font-bold tabular-nums leading-none">
                {secondsLeft}
              </span>
              <span className="mt-2 text-xs sm:text-sm font-semibold tracking-wide text-white/95">
                {hasStarted ? currentPhase.shortLabel : 'Sẵn sàng'}
              </span>
            </div>
          </div>

          {/* Live Phase Readout */}
          <div className="mt-6 text-center max-w-md min-h-[72px]">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0369A1]">
              {hasStarted ? currentPhase.label : 'Chuẩn bị nhịp thở 4-7-8'}
            </h3>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[#1E293B] leading-relaxed">
              {hasStarted
                ? currentPhase.instruction
                : 'Ngồi thẳng lưng thoải mái, thả lỏng hai vai và nhấn “Bắt đầu” khi bạn sẵn sàng.'}
            </p>
          </div>

          {/* Controls */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleToggle}
              className="min-h-[48px] px-7 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.98] text-white font-bold text-base inline-flex items-center gap-2 shadow-[0_4px_14px_rgba(2,132,199,0.22)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>{hasStarted ? 'Tiếp tục' : 'Bắt đầu'}</span>
                </>
              )}
            </button>

            {hasStarted && (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#F0F9FF] hover:bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm lại</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Guide & 3-Step Cycle Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#BAE6FD] pt-6 lg:pt-0 lg:pl-8">
          <div>
            <h2 className="font-display text-xl font-bold text-[#166534]">
              Nhịp thở 4 – 7 – 8
            </h2>
            <p className="mt-2 text-sm text-[#1E293B] leading-relaxed">
              Kỹ thuật hít thở chậm giúp dịu hệ thần kinh, giảm cảm giác hồi hộp trước giờ kiểm tra, lúc ôn thi căng thẳng hoặc khi khó ngủ buổi tối.
            </p>
          </div>

          {/* 3-Step Rhythm Tracker */}
          <ol className="space-y-3">
            {PHASES.map((phase, idx) => {
              const isActive = hasStarted && idx === phaseIndex;
              return (
                <li
                  key={phase.key}
                  className={`p-3.5 rounded-2xl border transition-colors ${
                    isActive
                      ? 'bg-[#F0F9FF] border-[#7DD3FC] text-[#0369A1]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#1E293B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm sm:text-[15px]">
                      {idx + 1}. {phase.shortLabel}
                    </span>
                    <span className="text-sm font-bold tabular-nums text-[#0284C7]">
                      {phase.duration} giây
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#1E293B] leading-relaxed">
                    {phase.instruction}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="pt-2 border-t border-[#BAE6FD] flex items-center justify-between text-xs sm:text-sm text-[#1E293B]">
            <span>Khuyên dùng: 3 – 4 chu kỳ mỗi lần</span>
            <span className="font-bold text-[#166534] tabular-nums">
              Đã hoàn thành: {completedCycles} vòng
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
