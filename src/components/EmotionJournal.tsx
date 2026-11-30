import React, { useEffect, useState } from 'react';
import { Lock, BookHeart, Trash2, CheckCircle2 } from 'lucide-react';
import { MOOD_OPTIONS, type MoodOption } from '../data/peacefulCards';

interface JournalEntry {
  id: string;
  moodId: MoodOption['id'];
  content: string;
  createdAt: string;
}

const STORAGE_KEY = 'ban_dong_hanh_emotion_journal_v1';

function formatVietnameseDateTime(date: Date): string {
  const time = date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const day = date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return `${time} · ${day}`;
}

function loadJournalEntries(): JournalEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is JournalEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.moodId === 'string' &&
        typeof item.content === 'string' &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [];
  }
}

export const EmotionJournal: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<MoodOption['id']>('calm');
  const [content, setContent] = useState('');
  const [entries, setEntries] = useState<JournalEntry[]>(() => loadJournalEntries());
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [entries]);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;

    const newEntry: JournalEntry = {
      id: `journal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      moodId: selectedMood,
      content: trimmed,
      createdAt: formatVietnameseDateTime(new Date()),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setContent('');
    setSavedNotice(true);
    window.setTimeout(() => {
      setSavedNotice(false);
    }, 2600);
  }

  function handleDelete(id: string) {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    setConfirmDeleteId(null);
  }

  function getMoodMeta(moodId: MoodOption['id']): MoodOption {
    return MOOD_OPTIONS.find((m) => m.id === moodId) ?? MOOD_OPTIONS[1];
  }

  return (
    <section
      aria-label="Sổ tay nhật ký cảm xúc"
      className="space-y-6"
    >
      {/* Top Privacy Commitment Notice */}
      <div className="p-4 sm:px-6 sm:py-4 rounded-2xl bg-white border border-[#BBF7D0] text-[#166534] shadow-[0_3px_14px_rgba(22,101,52,0.05)] flex items-start gap-3">
        <Lock className="w-5 h-5 shrink-0 mt-0.5 text-[#16A34A]" aria-hidden="true" />
        <p className="text-sm sm:text-[15px] font-semibold leading-relaxed">
          🔒 Riêng tư tuyệt đối: Nhật ký chỉ lưu trực tiếp trên thiết bị của bạn, không gửi lên mạng, không ai khác có thể đọc được.
        </p>
      </div>

      {/* Main Editor Card */}
      <div className="bg-white border border-[#BBF7D0] rounded-3xl shadow-[0_4px_20px_rgba(22,101,52,0.06)] p-6 sm:p-8">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#166534]">
          Hôm nay lòng bạn thế nào?
        </h2>
        <p className="mt-1.5 text-sm text-[#1E293B]">
          Chọn cảm xúc gần nhất với bạn lúc này và viết ra vài dòng thật thoải mái.
        </p>

        <form onSubmit={handleSave} className="mt-5 space-y-5">
          {/* 5 Mood Selector Buttons */}
          <div>
            <span className="block text-xs font-bold text-[#1E293B] mb-2.5">
              Cảm xúc hiện tại của bạn:
            </span>
            <div
              role="radiogroup"
              aria-label="Chọn cảm xúc hiện tại"
              className="grid grid-cols-2 sm:grid-cols-5 gap-2.5"
            >
              {MOOD_OPTIONS.map((mood) => {
                const isSelected = selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedMood(mood.id)}
                    className={`min-h-[48px] px-3 py-2.5 rounded-2xl border text-sm font-semibold flex items-center justify-center gap-2 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                      isSelected ? mood.activeClass : `${mood.bgClass} hover:brightness-[0.98]`
                    }`}
                  >
                    <span className="text-lg leading-none" aria-hidden="true">
                      {mood.emoji}
                    </span>
                    <span>{mood.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Journal Writing Box */}
          <div>
            <label
              htmlFor="emotion-journal-textarea"
              className="block text-xs font-bold text-[#1E293B] mb-2"
            >
              Góc viết tâm sự của riêng bạn:
            </label>
            <textarea
              id="emotion-journal-textarea"
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Hôm nay có chuyện gì làm bạn vui, mệt hay lo lắng? Bạn cứ viết tự nhiên như đang tâm sự với chính mình..."
              className="w-full rounded-2xl bg-white border border-[#BAE6FD] px-4 py-3.5 text-[15px] leading-relaxed text-[#1E293B] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={!content.trim()}
              className="min-h-[48px] px-7 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.98] disabled:bg-[#86EFAC] disabled:cursor-not-allowed text-white font-bold text-base inline-flex items-center gap-2 shadow-[0_4px_14px_rgba(22,163,74,0.22)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
            >
              <BookHeart className="w-5 h-5" />
              <span>Lưu nhật ký</span>
            </button>

            {savedNotice && (
              <div
                role="status"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#166534]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span>Đã lưu trang nhật ký vào thiết bị của bạn</span>
              </div>
            )}
          </div>
        </form>
      </div>

      {/* Saved Entries List (Newest First) */}
      <div className="bg-white border border-[#BAE6FD] rounded-3xl shadow-[0_4px_20px_rgba(3,105,161,0.06)] p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#E0F2FE]">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#0369A1]">
            Những trang nhật ký đã lưu
          </h3>
          <span className="text-xs sm:text-sm font-semibold text-[#1E293B] tabular-nums whitespace-nowrap">
            {entries.length} trang
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="py-10 text-center max-w-md mx-auto">
            <p className="font-display text-base font-bold text-[#0369A1]">
              Sổ tay của bạn đang còn trang trống
            </p>
            <p className="mt-1.5 text-sm text-[#1E293B] leading-relaxed">
              Viết vài dòng đầu tiên ở phía trên để lưu giữ cảm xúc hôm nay nhé. Mọi ghi chép sẽ nằm gọn trên máy của bạn để bạn xem lại bất cứ lúc nào.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E0F2FE]">
            {entries.map((entry) => {
              const mood = getMoodMeta(entry.moodId);
              const isConfirming = confirmDeleteId === entry.id;

              return (
                <article key={entry.id} className="py-5 first:pt-5 last:pb-1">
                  <div className="flex items-start justify-between gap-3">
                    {/* Clean unboxed metadata row */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <span className="text-lg leading-none" aria-hidden="true">
                        {mood.emoji}
                      </span>
                      <span className="font-display font-bold text-[#0369A1]">
                        {mood.label}
                      </span>
                      <span className="text-[#64748B]" aria-hidden="true">
                        ·
                      </span>
                      <time className="text-xs sm:text-sm font-medium text-[#334155] tabular-nums">
                        {entry.createdAt}
                      </time>
                    </div>

                    {isConfirming ? (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDelete(entry.id)}
                          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(entry.id)}
                        className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                        aria-label={`Xóa trang nhật ký ngày ${entry.createdAt}`}
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Xóa</span>
                      </button>
                    )}
                  </div>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#1E293B] whitespace-pre-line">
                    {entry.content}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
