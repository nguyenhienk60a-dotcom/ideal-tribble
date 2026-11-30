import React, { useRef, useState } from 'react';
import { Sprout } from 'lucide-react';
import { ChatCompanion } from './components/ChatCompanion';
import { BreathingExercise } from './components/BreathingExercise';
import { PeacefulCards } from './components/PeacefulCards';
import { EmotionJournal } from './components/EmotionJournal';
import { CounselingTab } from './components/CounselingTab';
import { Hotline111Tab } from './components/Hotline111Tab';

type CompanionTabId = 'chat' | 'breathing' | 'cards' | 'journal';

interface NavTabItem {
  id: CompanionTabId;
  emoji: string;
  label: string;
  idleBorder: string;
  idleBadgeBg: string;
  activeCardClass: string;
  activeBadgeClass: string;
}

const MAIN_MENU_TABS: NavTabItem[] = [
  {
    id: 'chat',
    emoji: '💬',
    label: 'Trò chuyện với Bạn đồng hành',
    idleBorder: 'border-[#BAE6FD]',
    idleBadgeBg: 'bg-[#E0F2FE]',
    activeCardClass:
      'bg-[#0284C7] text-white border-[#0284C7] shadow-[0_6px_16px_rgba(2,132,199,0.22)]',
    activeBadgeClass: 'bg-white/20',
  },
  {
    id: 'breathing',
    emoji: '🌬️',
    label: 'Bài tập hít thở 4-7-8',
    idleBorder: 'border-[#BAE6FD]',
    idleBadgeBg: 'bg-[#E0F2FE]',
    activeCardClass:
      'bg-[#0284C7] text-white border-[#0284C7] shadow-[0_6px_16px_rgba(2,132,199,0.22)]',
    activeBadgeClass: 'bg-white/20',
  },
  {
    id: 'cards',
    emoji: '🃏',
    label: 'Rút lá bài bình yên',
    idleBorder: 'border-[#BBF7D0]',
    idleBadgeBg: 'bg-[#DCFCE7]',
    activeCardClass:
      'bg-[#16A34A] text-white border-[#16A34A] shadow-[0_6px_16px_rgba(22,163,74,0.22)]',
    activeBadgeClass: 'bg-white/20',
  },
  {
    id: 'journal',
    emoji: '📔',
    label: 'Sổ tay nhật ký cảm xúc',
    idleBorder: 'border-[#BBF7D0]',
    idleBadgeBg: 'bg-[#DCFCE7]',
    activeCardClass:
      'bg-[#16A34A] text-white border-[#16A34A] shadow-[0_6px_16px_rgba(22,163,74,0.22)]',
    activeBadgeClass: 'bg-white/20',
  },
];

const LOGO_AVATAR_SRC = '/src/assets/images/sprout_logo_1795750051855.jpg';

interface PastelBubble {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  swayX: number;
  opacity: number;
  gradient: string;
  border: string;
}

const FLOATING_BUBBLES: PastelBubble[] = [
  {
    id: 1,
    left: '5%',
    size: 52,
    duration: 24,
    delay: -4,
    swayX: 18,
    opacity: 0.36,
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.88), rgba(186,230,253,0.34) 58%, rgba(186,230,253,0.12))',
    border: 'rgba(186, 230, 253, 0.72)',
  },
  {
    id: 2,
    left: '12%',
    size: 26,
    duration: 19,
    delay: -11,
    swayX: -14,
    opacity: 0.34,
    gradient: 'radial-gradient(circle at 32% 30%, rgba(255,255,255,0.88), rgba(187,247,208,0.36) 58%, rgba(167,243,208,0.12))',
    border: 'rgba(187, 247, 208, 0.74)',
  },
  {
    id: 3,
    left: '19%',
    size: 68,
    duration: 28,
    delay: -19,
    swayX: 22,
    opacity: 0.28,
    gradient: 'radial-gradient(circle at 28% 28%, rgba(255,255,255,0.9), rgba(224,242,254,0.35) 58%, rgba(186,230,253,0.1))',
    border: 'rgba(224, 242, 254, 0.8)',
  },
  {
    id: 4,
    left: '27%',
    size: 34,
    duration: 21,
    delay: -6,
    swayX: -16,
    opacity: 0.34,
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.92), rgba(220,252,231,0.38) 60%, rgba(187,247,208,0.12))',
    border: 'rgba(220, 252, 231, 0.8)',
  },
  {
    id: 5,
    left: '34%',
    size: 56,
    duration: 26,
    delay: -15,
    swayX: 16,
    opacity: 0.32,
    gradient: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.88), rgba(186,230,253,0.32) 56%, rgba(147,197,253,0.12))',
    border: 'rgba(186, 230, 253, 0.7)',
  },
  {
    id: 6,
    left: '43%',
    size: 22,
    duration: 18,
    delay: -2,
    swayX: -12,
    opacity: 0.36,
    gradient: 'radial-gradient(circle at 32% 30%, rgba(255,255,255,0.92), rgba(252,231,243,0.38) 58%, rgba(249,168,212,0.1))',
    border: 'rgba(255, 255, 255, 0.8)',
  },
  {
    id: 7,
    left: '51%',
    size: 74,
    duration: 30,
    delay: -22,
    swayX: 20,
    opacity: 0.26,
    gradient: 'radial-gradient(circle at 28% 26%, rgba(255,255,255,0.9), rgba(187,247,208,0.32) 56%, rgba(167,243,208,0.1))',
    border: 'rgba(187, 247, 208, 0.7)',
  },
  {
    id: 8,
    left: '59%',
    size: 30,
    duration: 20,
    delay: -9,
    swayX: -16,
    opacity: 0.35,
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.94), rgba(224,242,254,0.38) 60%, rgba(186,230,253,0.14))',
    border: 'rgba(224, 242, 254, 0.82)',
  },
  {
    id: 9,
    left: '66%',
    size: 46,
    duration: 24,
    delay: -17,
    swayX: 18,
    opacity: 0.32,
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.9), rgba(209,250,229,0.36) 56%, rgba(167,243,208,0.12))',
    border: 'rgba(209, 250, 229, 0.78)',
  },
  {
    id: 10,
    left: '74%',
    size: 24,
    duration: 18,
    delay: -5,
    swayX: -14,
    opacity: 0.36,
    gradient: 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92), rgba(186,230,253,0.36) 58%, rgba(147,197,253,0.12))',
    border: 'rgba(186, 230, 253, 0.76)',
  },
  {
    id: 11,
    left: '81%',
    size: 62,
    duration: 27,
    delay: -13,
    swayX: 18,
    opacity: 0.3,
    gradient: 'radial-gradient(circle at 28% 28%, rgba(255,255,255,0.92), rgba(224,242,254,0.34) 56%, rgba(186,230,253,0.12))',
    border: 'rgba(224, 242, 254, 0.78)',
  },
  {
    id: 12,
    left: '88%',
    size: 38,
    duration: 22,
    delay: -8,
    swayX: -16,
    opacity: 0.34,
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.94), rgba(220,252,231,0.36) 60%, rgba(187,247,208,0.12))',
    border: 'rgba(220, 252, 231, 0.8)',
  },
  {
    id: 13,
    left: '93%',
    size: 28,
    duration: 19,
    delay: -14,
    swayX: -12,
    opacity: 0.35,
    gradient: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(252,231,243,0.34) 56%, rgba(249,168,212,0.1))',
    border: 'rgba(255, 255, 255, 0.78)',
  },
  {
    id: 14,
    left: '48%',
    size: 42,
    duration: 25,
    delay: -1,
    swayX: 14,
    opacity: 0.32,
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.92), rgba(186,230,253,0.32) 58%, rgba(167,243,208,0.12))',
    border: 'rgba(224, 242, 254, 0.76)',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<CompanionTabId>('chat');
  const [logoError, setLogoError] = useState(false);

  // Two vertical support cards below the main content (expandable / collapsible)
  const [isCounselingOpen, setIsCounselingOpen] = useState(true);
  const [isHotlineOpen, setIsHotlineOpen] = useState(true);

  const counselingRef = useRef<HTMLElement | null>(null);
  const hotlineRef = useRef<HTMLElement | null>(null);

  function handleOpenSupportSection(section: 'counseling' | 'hotline') {
    if (section === 'counseling') {
      setIsCounselingOpen(true);
      window.setTimeout(() => {
        counselingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      setIsHotlineOpen(true);
      window.setTimeout(() => {
        hotlineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col text-[#1E293B] overflow-x-clip">
      {/* Gentle Pastel Blue-to-Mint Gradient Backdrop + Whisper-Light Bubbles */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{
          background: 'linear-gradient(150deg, #EEF6FF 0%, #ECFDF5 100%)',
        }}
      >
        {/* Subtle airy ambient pastel glow */}
        <div className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#BAE6FD]/30 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-6%] w-[26rem] h-[26rem] rounded-full bg-[#BBF7D0]/30 blur-3xl" />

        {/* 14 Delicate Translucent Pastel Floating Bubbles */}
        {FLOATING_BUBBLES.map((bubble) => (
          <span
            key={bubble.id}
            className="pastel-bubble"
            style={
              {
                left: bubble.left,
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                background: bubble.gradient,
                border: `1px solid ${bubble.border}`,
                boxShadow: 'inset 0 1px 6px rgba(255, 255, 255, 0.7)',
                animationDuration: `${bubble.duration}s`,
                animationDelay: `${bubble.delay}s`,
                '--sway-x': `${bubble.swayX}px`,
                '--bubble-opacity': bubble.opacity,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Top Gentle Header + Pledge + Prominent Section Title + 4 Feature Cards */}
      <header className="relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-4">
          <div className="bg-white border border-[#BAE6FD] rounded-3xl shadow-[0_4px_20px_rgba(3,105,161,0.06)] px-5 py-6 sm:px-8 sm:py-7">
            {/* App Title & Safe-Space Commitment */}
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center gap-3.5">
                {!logoError ? (
                  <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full overflow-hidden border-2 border-[#BBF7D0] bg-[#ECFDF5] shadow-[0_3px_12px_rgba(22,163,74,0.14)] shrink-0">
                    <img
                      src={LOGO_AVATAR_SRC}
                      alt="Logo mầm cây non Bạn đồng hành"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="w-full h-full object-cover scale-[1.24]"
                    />
                  </div>
                ) : (
                  <div
                    className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-[#ECFDF5] border-2 border-[#BBF7D0] flex items-center justify-center text-[#16A34A] shrink-0"
                    aria-hidden="true"
                  >
                    <Sprout className="w-7 h-7" />
                  </div>
                )}
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0369A1]">
                  Bạn đồng hành
                </h1>
              </div>

              <p className="mt-3 max-w-2xl text-sm sm:text-base font-medium text-[#1E293B] leading-relaxed text-center">
                Nơi đây không có đúng – sai, không có sự phán xét.
                <br />
                Mọi tâm sự của bạn đều được lắng nghe và giữ kín.
              </p>
            </div>

            {/* Prominent Section Title + 4 Compact Interactive Feature Cards */}
            <div className="mt-5 pt-5 border-t border-[#E0F2FE]">
              <h2
                className="font-display text-xl sm:text-2xl font-bold text-[#166534] text-center tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                🌿 Tâm sự cùng Bạn Đồng Hành
              </h2>

              <nav aria-label="Menu tính năng Bạn đồng hành" className="mt-4">
                <div
                  role="tablist"
                  aria-label="Các công cụ đồng hành cảm xúc"
                  className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
                >
                  {MAIN_MENU_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`min-h-[56px] px-3 py-2.5 sm:px-3.5 rounded-2xl border font-display font-bold text-xs sm:text-[13.5px] leading-snug flex items-center gap-2.5 text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                          isActive
                            ? tab.activeCardClass
                            : `bg-white ${tab.idleBorder} text-[#1E293B] shadow-[0_2px_10px_rgba(3,105,161,0.05)] hover:bg-[#F8FCFF] hover:border-[#7DD3FC]`
                        }`}
                      >
                        <span
                          className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-base sm:text-lg leading-none shrink-0 transition-colors ${
                            isActive ? tab.activeBadgeClass : tab.idleBadgeBg
                          }`}
                          aria-hidden="true"
                        >
                          {tab.emoji}
                        </span>
                        <span className="flex-1 min-w-0 break-words">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-9">
        {/* Active Tool Panel */}
        <div>
          {activeTab === 'chat' && (
            <ChatCompanion onOpenSupportSection={handleOpenSupportSection} />
          )}
          {activeTab === 'breathing' && <BreathingExercise />}
          {activeTab === 'cards' && <PeacefulCards />}
          {activeTab === 'journal' && <EmotionJournal />}
        </div>

        {/* Bottom Support Area: 2 Vertical Stacked Expandable/Collapsible Cards */}
        <div
          aria-label="Kênh hỗ trợ chuyên sâu và khẩn cấp"
          className="pt-2 space-y-4"
        >
          <div className="px-1">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#0369A1]">
              Kết nối hỗ trợ trực tiếp khi bạn cần
            </h2>
            <p className="mt-1 text-sm font-medium text-[#1E293B]">
              Chạm vào từng khung bên dưới để mở rộng hoặc thu gọn thông tin liên hệ với thầy cô và tổng đài bảo vệ trẻ em.
            </p>
          </div>

          <div className="space-y-4">
            <CounselingTab
              isOpen={isCounselingOpen}
              onToggle={() => setIsCounselingOpen((prev) => !prev)}
              sectionRef={counselingRef}
            />

            <Hotline111Tab
              isOpen={isHotlineOpen}
              onToggle={() => setIsHotlineOpen((prev) => !prev)}
              sectionRef={hotlineRef}
            />
          </div>
        </div>
      </main>

      {/* Gentle Centered Footer */}
      <footer className="relative z-10 mt-auto border-t border-[#BAE6FD] bg-white/85 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 text-center">
          <p className="font-display text-xs sm:text-sm font-bold text-[#1E293B]">
            Dự án khởi nghiệp học sinh trường THCS An Phong - &ldquo;Bạn đồng hành&rdquo;
          </p>
        </div>
      </footer>
    </div>
  );
}
