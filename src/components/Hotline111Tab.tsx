import React from 'react';
import {
  PhoneCall,
  Clock,
  ShieldCheck,
  HeartHandshake,
  Check,
  ChevronDown,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: HeartHandshake,
    title: 'Miễn phí hoàn toàn',
    detail: 'Cuộc gọi hoàn toàn không mất cước phí từ mọi số điện thoại di động hay máy bàn.',
    tint: 'bg-[#F0FDF4] border-[#BBF7D0]',
    titleColor: 'text-[#166534]',
    detailColor: 'text-[#1E293B]',
    iconColor: 'text-[#16A34A]',
  },
  {
    icon: Clock,
    title: 'Hoạt động 24/7',
    detail: 'Luôn có chuyên viên trực lắng nghe bất kể ngày đêm, cuối tuần hay ngày lễ.',
    tint: 'bg-[#F0F9FF] border-[#BAE6FD]',
    titleColor: 'text-[#0369A1]',
    detailColor: 'text-[#1E293B]',
    iconColor: 'text-[#0284C7]',
  },
  {
    icon: ShieldCheck,
    title: 'Bảo mật tuyệt đối',
    detail: 'Mọi thông tin cá nhân và câu chuyện bạn chia sẻ đều được bảo vệ nghiêm ngặt.',
    tint: 'bg-[#F0FDF4] border-[#BBF7D0]',
    titleColor: 'text-[#166534]',
    detailColor: 'text-[#1E293B]',
    iconColor: 'text-[#16A34A]',
  },
];

const WHEN_TO_CALL_ITEMS = [
  'Khi bạn hoặc bạn bè gặp bạo lực học đường, bị đánh đập, đe dọa ở trường hoặc ở nhà.',
  'Khi bị bắt nạt trên mạng xã hội, bị tung tin sai sự thật, xúc phạm hoặc quấy rối trực tuyến.',
  'Khi bị xâm hại về thể chất, tinh thần hoặc cảm thấy không an toàn trước người xung quanh.',
  'Khi bạn cảm thấy quá bế tắc, hoảng loạn, tổn thương sâu sắc và cần người lớn bảo vệ ngay lập tức.',
];

interface Hotline111TabProps {
  isOpen: boolean;
  onToggle: () => void;
  sectionRef?: React.RefObject<HTMLElement | null>;
}

export const Hotline111Tab: React.FC<Hotline111TabProps> = ({
  isOpen,
  onToggle,
  sectionRef,
}) => {
  return (
    <section
      ref={sectionRef}
      id="support-hotline-111"
      aria-label="Tổng đài Quốc gia Bảo vệ Trẻ em 111"
      className="bg-white border border-[#BAE6FD] rounded-3xl shadow-[0_4px_20px_rgba(3,105,161,0.06)] overflow-hidden scroll-mt-6"
    >
      {/* Vertical Tab Toggle Header */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="hotline-111-panel-body"
        className="w-full min-h-[72px] px-5 py-4 sm:px-7 sm:py-5 bg-[#F0F9FF] hover:bg-[#E0F2FE] transition-colors flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0284C7]"
      >
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <div
            className="w-11 h-11 rounded-2xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#DC2626] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <PhoneCall className="w-5 h-5 stroke-[2.4]" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-base sm:text-lg font-bold text-[#0369A1] leading-snug">
              Tổng đài Quốc gia Bảo vệ Trẻ em –{' '}
              <span className="text-[#DC2626] font-extrabold tabular-nums">111</span>
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#1E293B] truncate">
              Miễn phí hoàn toàn · Hoạt động 24/7 · Bảo mật tuyệt đối
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0369A1] shrink-0 whitespace-nowrap">
          <span className="hidden sm:inline">{isOpen ? 'Thu gọn' : 'Mở rộng'}</span>
          <ChevronDown
            className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </span>
      </button>

      {/* Collapsible Content Panel */}
      {isOpen && (
        <div
          id="hotline-111-panel-body"
          className="border-t border-[#BAE6FD] p-6 sm:p-8"
        >
          <div className="max-w-3xl mx-auto">
            <p className="text-center text-base font-medium text-[#1E293B] leading-relaxed max-w-2xl mx-auto">
              Bất cứ khi nào bạn cảm thấy không an toàn hoặc cần được lắng nghe và bảo vệ khẩn cấp, hãy nhớ luôn có số{' '}
              <strong className="font-extrabold text-[#DC2626] tabular-nums">111</strong>{' '}
              sẵn sàng nhấc máy vì bạn.
            </p>

            {/* 3 Key Highlights */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`p-4 sm:p-5 rounded-2xl border ${item.tint}`}
                  >
                    <Icon className={`w-5 h-5 mb-2 ${item.iconColor}`} aria-hidden="true" />
                    <h3 className={`font-display font-bold text-base ${item.titleColor}`}>
                      {item.title}
                    </h3>
                    <p className={`mt-1.5 text-sm font-medium leading-relaxed ${item.detailColor}`}>
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Prominent Centered Emergency Call CTA */}
            <div className="mt-7 p-6 sm:p-7 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-center">
              <a
                href="tel:111"
                className="w-full sm:w-auto min-h-[60px] px-8 py-4 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.99] text-white font-display font-bold text-lg sm:text-xl inline-flex items-center justify-center gap-3 shadow-[0_6px_18px_rgba(220,38,38,0.25)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <PhoneCall className="w-6 h-6 shrink-0 text-white stroke-[2.5]" aria-hidden="true" />
                <span className="font-bold tracking-tight">
                  📞 Gọi ngay Tổng đài <span className="font-extrabold tabular-nums">111</span>
                </span>
              </a>
              <p className="mt-3.5 text-sm sm:text-[15px] font-semibold text-[#1E293B]">
                Bấm trực tiếp trên điện thoại để gọi ngay{' '}
                <strong className="font-extrabold text-[#DC2626] tabular-nums">111</strong> · Miễn phí 24/7
              </p>
            </div>

            {/* When to Call 111 Section */}
            <div className="mt-7 pt-6 border-t border-[#E0F2FE]">
              <h3 className="font-display text-lg font-bold text-[#0369A1]">
                Khi nào bạn nên gọi <span className="text-[#DC2626] font-extrabold tabular-nums">111</span>?
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {WHEN_TO_CALL_ITEMS.map((situation) => (
                  <li
                    key={situation}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FCFF] border border-[#BAE6FD] text-[15px] font-medium text-[#1E293B] leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#DCFCE7] border border-[#BBF7D0] text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[2.75]" aria-hidden="true" />
                    </span>
                    <span>{situation}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
