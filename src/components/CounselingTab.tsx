import React, { useState } from 'react';
import {
  ExternalLink,
  HeartHandshake,
  School,
  ChevronDown,
  CalendarDays,
  CheckCircle2,
  Copy,
  Send,
} from 'lucide-react';

const COUNSELING_IMG = '/src/assets/images/counseling_room_illustration_1795748842433.jpg';
const FACEBOOK_PAGE_URL = 'https://www.facebook.com/profile.php?id=61581743429652';
const MESSENGER_BASE_URL = 'https://m.me/phongtamlythcsanphong';
const ANONYMOUS_FORM_URL = 'https://forms.gle/JfJvFZfWNQYciCeW7';

interface ScheduleRow {
  session: string;
  hours: string;
  days: Array<'Trường chính' | 'Phân hiệu' | '-'>;
}

const DUTY_SCHEDULE: ScheduleRow[] = [
  {
    session: 'Buổi Sáng',
    hours: '7h30 – 11h30',
    days: ['Trường chính', 'Phân hiệu', 'Trường chính', 'Phân hiệu', 'Trường chính'],
  },
  {
    session: 'Buổi Chiều',
    hours: '13h30 – 16h30',
    days: ['Trường chính', '-', '-', 'Phân hiệu', 'Trường chính'],
  },
];

const WEEKDAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];

const APPOINTMENT_SLOTS = [
  'Sáng Thứ 2 (7h30 – 11h30 · Trường chính)',
  'Chiều Thứ 2 (13h30 – 16h30 · Trường chính)',
  'Sáng Thứ 3 (7h30 – 11h30 · Phân hiệu)',
  'Sáng Thứ 4 (7h30 – 11h30 · Trường chính)',
  'Sáng Thứ 5 (7h30 – 11h30 · Phân hiệu)',
  'Chiều Thứ 5 (13h30 – 16h30 · Phân hiệu)',
  'Sáng Thứ 6 (7h30 – 11h30 · Trường chính)',
  'Chiều Thứ 6 (13h30 – 16h30 · Trường chính)',
];

interface SubmittedBooking {
  formattedMessage: string;
  messengerUrl: string;
}

interface CounselingTabProps {
  isOpen: boolean;
  onToggle: () => void;
  sectionRef?: React.RefObject<HTMLElement | null>;
}

export const CounselingTab: React.FC<CounselingTabProps> = ({
  isOpen,
  onToggle,
  sectionRef,
}) => {
  const [imgError, setImgError] = useState(false);

  // Appointment form state
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(APPOINTMENT_SLOTS[0]);
  const [note, setNote] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState<SubmittedBooking | null>(null);
  const [copiedAgain, setCopiedAgain] = useState(false);

  function copyToClipboard(text: string) {
    // Synchronous fallback first for iframe reliability, plus modern Clipboard API
    let fallbackSucceeded = false;
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      document.body.appendChild(textarea);
      textarea.select();
      fallbackSucceeded = document.execCommand('copy');
      document.body.removeChild(textarea);
    } catch {
      fallbackSucceeded = false;
    }

    if (!fallbackSucceeded && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).catch(() => {
        // Ignore clipboard permission errors silently
      });
    } else if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).catch(() => {
        // Fallback already succeeded
      });
    }
  }

  function openUrlInNewTab(url: string) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = studentName.trim() || 'Ẩn danh';
    const cleanClass = className.trim() || 'Chưa ghi';
    const cleanNote = note.trim() || 'Không có';

    const formattedMessage = [
      '[ĐĂNG KÝ TƯ VẤN TÂM LÝ]',
      `- Học sinh: ${cleanName}`,
      `- Lớp: ${cleanClass}`,
      `- Thời gian hẹn: ${selectedSlot}`,
      `- Lời nhắn: ${cleanNote}`,
    ].join('\n');

    const messengerUrl = `${MESSENGER_BASE_URL}?text=${encodeURIComponent(formattedMessage)}`;

    copyToClipboard(formattedMessage);
    setSubmittedBooking({ formattedMessage, messengerUrl });
    setCopiedAgain(false);
    openUrlInNewTab(messengerUrl);
  }

  function handleCopyAgain() {
    if (!submittedBooking) return;
    copyToClipboard(submittedBooking.formattedMessage);
    setCopiedAgain(true);
    window.setTimeout(() => setCopiedAgain(false), 2000);
  }

  return (
    <section
      ref={sectionRef}
      id="support-counseling"
      aria-label="Phòng Tư vấn Tâm lý học đường – Trường THCS An Phong"
      className="bg-white border border-[#BAE6FD] rounded-3xl shadow-[0_4px_20px_rgba(3,105,161,0.06)] overflow-hidden scroll-mt-6"
    >
      {/* Vertical Tab Toggle Header */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="counseling-panel-body"
        className="w-full min-h-[72px] px-5 py-4 sm:px-7 sm:py-5 bg-[#F0F9FF] hover:bg-[#E0F2FE] transition-colors flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0284C7]"
      >
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <div
            className="w-11 h-11 rounded-2xl bg-white border border-[#BAE6FD] text-[#0369A1] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <School className="w-5 h-5" />
          </div>
          <h2 className="font-display text-base sm:text-lg font-bold text-[#0369A1] leading-snug min-w-0">
            Phòng Tư vấn Tâm lý học đường – Trường THCS An Phong
          </h2>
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
        <div id="counseling-panel-body" className="border-t border-[#BAE6FD]">
          {/* Warm Watercolor Illustration */}
          <div className="relative w-full aspect-[16/9] max-h-[280px] bg-[#F0F9FF] overflow-hidden border-b border-[#E0F2FE]">
            {!imgError ? (
              <img
                src={COUNSELING_IMG}
                alt="Không gian ấm áp của Phòng Tư vấn Tâm lý học đường"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#EEF6FF] via-white to-[#ECFDF5] flex flex-col items-center justify-center p-8 text-center">
                <HeartHandshake className="w-12 h-12 text-[#0284C7]" />
                <p className="mt-3 font-display text-lg font-bold text-[#0369A1]">
                  Phòng Tư vấn Tâm lý học đường
                </p>
              </div>
            )}
          </div>

          {/* Main Ordered Body */}
          <div className="p-6 sm:p-8 max-w-3xl mx-auto space-y-7">
            <p className="text-center text-base sm:text-[17px] text-[#1E293B] leading-relaxed max-w-2xl mx-auto">
              Khi cần một người lớn tin cậy lắng nghe và hỗ trợ chuyên sâu, thầy cô Phòng Tư vấn Tâm lý học đường luôn sẵn sàng đồng hành cùng bạn.
            </p>

            {/* 1. Bảng Lịch trực Phòng Tư vấn Tâm lý học đường */}
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[#0369A1] inline-flex items-center gap-2 mb-3">
                <CalendarDays className="w-5 h-5 text-[#0284C7] shrink-0" aria-hidden="true" />
                <span>Lịch trực Phòng Tư vấn Tâm lý học đường</span>
              </h3>

              <div className="calm-scroll overflow-x-auto rounded-2xl border border-[#BAE6FD]">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#E0F2FE] text-[#0369A1] border-b border-[#BAE6FD]">
                      <th
                        scope="col"
                        className="py-3 px-3.5 sm:px-4 font-display text-xs sm:text-sm font-bold whitespace-nowrap"
                      >
                        Buổi
                      </th>
                      {WEEKDAYS.map((day) => (
                        <th
                          key={day}
                          scope="col"
                          className="py-3 px-2.5 sm:px-3 font-display text-xs sm:text-sm font-bold text-center whitespace-nowrap"
                        >
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E0F2FE] text-xs sm:text-sm">
                    {DUTY_SCHEDULE.map((row) => (
                      <tr key={row.session} className="bg-white">
                        <th
                          scope="row"
                          className="py-3.5 px-3.5 sm:px-4 font-semibold text-[#1E293B] bg-[#F8FCFF] border-r border-[#BAE6FD] whitespace-nowrap align-middle"
                        >
                          <div className="font-display font-bold text-[#0369A1]">
                            {row.session}
                          </div>
                          <div className="mt-0.5 text-[11px] sm:text-xs font-semibold text-[#1E293B] tabular-nums">
                            {row.hours}
                          </div>
                        </th>
                        {row.days.map((location, idx) => (
                          <td
                            key={`${row.session}-${WEEKDAYS[idx]}`}
                            className={`py-3.5 px-2.5 sm:px-3 text-center align-middle border-r last:border-r-0 border-[#E0F2FE] ${
                              location === 'Trường chính'
                                ? 'bg-[#F0F9FF] text-[#0369A1] font-bold'
                                : location === 'Phân hiệu'
                                  ? 'bg-[#F0FDF4] text-[#166534] font-bold'
                                  : 'bg-white text-[#475569] font-medium'
                            }`}
                            aria-label={location === '-' ? 'Không có lịch trực' : location}
                          >
                            <span className="whitespace-nowrap">{location}</span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2. Mục Trò chuyện & Đặt lịch hẹn tư vấn với cô giáo */}
            <div className="pt-6 border-t border-[#E0F2FE] space-y-5">
              <div className="text-center">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0369A1]">
                  💬 Trò chuyện &amp; Đặt lịch hẹn tư vấn với cô giáo
                </h3>
                <p className="mt-1.5 text-sm text-[#1E293B]">
                  Bạn có thể nhắn tin trực tuyến qua Facebook của phòng hoặc đăng ký trước khung giờ gặp trực tiếp tại trường.
                </p>
              </div>

              {/* Facebook Messaging CTA */}
              <div className="text-center">
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[54px] px-6 sm:px-7 py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>🔵 Nhắn tin trò chuyện qua Page Phòng Tư vấn Tâm lý – THCS An Phong</span>
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Direct Appointment Booking Form */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#F8FCFF] border border-[#BAE6FD]">
                <h4 className="font-display text-base sm:text-lg font-bold text-[#0369A1]">
                  📅 Đặt lịch hẹn tư vấn trực tiếp
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#1E293B]">
                  Mọi thông tin đăng ký đều được tôn trọng riêng tư — bạn hoàn toàn có thể dùng biệt danh nếu cảm thấy thoải mái hơn.
                </p>

                <form onSubmit={handleBookingSubmit} className="mt-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="booking-student-name"
                        className="block text-xs font-bold text-[#1E293B] mb-1.5"
                      >
                        Tên học sinh (có thể ghi biệt danh/ẩn danh)
                      </label>
                      <input
                        id="booking-student-name"
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="Ví dụ: Mầm Xanh hoặc tên của bạn"
                        className="w-full min-h-[44px] rounded-xl bg-white border border-[#BAE6FD] px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-class-name"
                        className="block text-xs font-bold text-[#1E293B] mb-1.5"
                      >
                        Lớp
                      </label>
                      <input
                        id="booking-class-name"
                        type="text"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        placeholder="Ví dụ: 9A1"
                        className="w-full min-h-[44px] rounded-xl bg-white border border-[#BAE6FD] px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-slot"
                      className="block text-xs font-bold text-[#1E293B] mb-1.5"
                    >
                      Chọn buổi muốn gặp (Sáng/Chiều từ Thứ 2 đến Thứ 6)
                    </label>
                    <select
                      id="booking-slot"
                      value={selectedSlot}
                      onChange={(e) => setSelectedSlot(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-white border border-[#BAE6FD] px-3.5 py-2.5 text-sm text-[#1E293B] tabular-nums focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 transition-colors"
                    >
                      {APPOINTMENT_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-note"
                      className="block text-xs font-bold text-[#1E293B] mb-1.5"
                    >
                      Lời nhắn ngắn gọn (không bắt buộc)
                    </label>
                    <textarea
                      id="booking-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Bạn có thể chia sẻ trước chủ đề muốn trò chuyện cùng cô..."
                      className="w-full rounded-xl bg-white border border-[#BAE6FD] px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 transition-colors resize-none"
                    />
                  </div>

                  <div className="space-y-3">
                    <div>
                      <button
                        type="submit"
                        className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.99] text-white font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(2,132,199,0.22)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                      >
                        <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Gửi đăng ký lịch hẹn</span>
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>

                    <div>
                      <a
                        href={ANONYMOUS_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.99] text-white font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(22,163,74,0.22)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                      >
                        <span>Gửi tâm sự &amp; Đặt lịch ẩn danh (Không cần tài khoản)</span>
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>

                    {submittedBooking && (
                      <div
                        role="status"
                        className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2.5"
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <p className="text-xs sm:text-sm font-semibold leading-relaxed text-[#166534]">
                            Đang mở Messenger... Nếu tin nhắn chưa tự điền, bạn chỉ cần bấm Dán (Paste) và Gửi cho cô nhé!
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pl-7">
                          <a
                            href={submittedBooking.messengerUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                          >
                            <span>Mở lại Messenger</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyAgain}
                            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#F0F9FF] border border-[#BAE6FD] text-[#0369A1] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{copiedAgain ? 'Đã sao chép!' : 'Sao chép lại tin nhắn'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
