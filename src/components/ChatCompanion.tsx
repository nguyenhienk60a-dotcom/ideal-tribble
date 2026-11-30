import React, { useEffect, useRef, useState } from 'react';
import { Send, RotateCcw, AlertCircle, PhoneCall, School, Sprout } from 'lucide-react';
import { QUICK_CHAT_PROMPTS } from '../data/peacefulCards';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

interface ChatCompanionProps {
  onOpenSupportSection: (section: 'counseling' | 'hotline') => void;
}

const AVATAR_SRC = '/src/assets/images/sprout_logo_1795750051855.jpg';

const INITIAL_GREETING: ChatMessage = {
  id: 'welcome-1',
  role: 'model',
  text: 'Chào bạn, mình là Bạn Đồng Hành đây! Hôm nay việc học và tâm trạng của bạn thế nào rồi? Nếu có điều gì đang làm bạn buồn hay áp lực, bạn cứ kể cho mình nghe nhé, mình luôn ở đây lắng nghe bạn.',
  timestamp: 'Bây giờ',
};

function formatTimeNow(): string {
  return new Date().toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function shouldShowSupportShortcuts(text: string): { counseling: boolean; hotline: boolean } {
  const lower = text.toLowerCase();
  const counseling =
    lower.includes('phòng tư vấn') ||
    lower.includes('tư vấn tâm lý') ||
    lower.includes('thầy cô');
  const hotline = lower.includes('111') || lower.includes('tổng đài');
  return { counseling, hotline };
}

function CompanionAvatar({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const [imgError, setImgError] = useState(false);
  const dims =
    size === 'lg' ? 'w-12 h-12' : size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';

  if (imgError) {
    return (
      <div
        className={`${dims} rounded-full bg-gradient-to-br from-[#EAF7EF] to-[#FFF6E0] border border-[#CBE4D4] flex items-center justify-center shrink-0 text-[#387A56]`}
        aria-hidden="true"
      >
        <Sprout className="w-5 h-5" />
      </div>
    );
  }

  return (
    <div
      className={`${dims} rounded-full overflow-hidden border border-[#CFE4D7] bg-[#EFF8F2] shrink-0`}
    >
      <img
        src={AVATAR_SRC}
        alt="Ảnh đại diện mầm cây non Bạn Đồng Hành"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover scale-[1.24]"
      />
    </div>
  );
}

export const ChatCompanion: React.FC<ChatCompanionProps> = ({ onOpenSupportSection }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    setLastFailedText(null);
    setInputValue('');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: formatTimeNow(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setIsLoading(true);

    try {
      // Send only real conversation turns (excluding static initial greeting if needed, or keeping context cleanly)
      const apiPayload = nextMessages
        .filter((m) => m.id !== INITIAL_GREETING.id)
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiPayload }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          typeof data?.error === 'string'
            ? data.error
            : 'Không thể kết nối đến Bạn Đồng Hành lúc này. Bạn thử lại nhé.'
        );
      }

      const replyMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: formatTimeNow(),
      };
      setMessages((prev) => [...prev, replyMsg]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Có chút trục trặc kết nối. Bạn thử gửi lại giúp mình nhé.';
      setErrorMsg(msg);
      setLastFailedText(trimmed);
    } finally {
      setIsLoading(false);
      textareaRef.current?.focus();
    }
  }

  function handleRetry() {
    if (!lastFailedText || isLoading) return;
    // Remove the unanswered trailing user message before resending
    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.role === 'user' && last.text === lastFailedText) {
        return prev.slice(0, -1);
      }
      return prev;
    });
    const textToRetry = lastFailedText;
    setTimeout(() => {
      void sendMessage(textToRetry);
    }, 0);
  }

  function handleResetChat() {
    setMessages([INITIAL_GREETING]);
    setErrorMsg(null);
    setLastFailedText(null);
    setInputValue('');
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(inputValue);
    }
  }

  return (
    <section
      aria-label="Tâm sự cùng Bạn Đồng Hành"
      className="bg-white border border-[#BAE6FD] rounded-3xl shadow-[0_4px_20px_rgba(3,105,161,0.06)] overflow-hidden flex flex-col"
    >
      {/* Warm Chat Header */}
      <div className="px-5 py-4 sm:px-6 border-b border-[#E0F2FE] bg-[#F8FCFF] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <CompanionAvatar size="lg" />
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#0369A1] truncate">
              Bạn Đồng Hành
            </h2>
            <p className="text-xs sm:text-sm font-medium text-[#1E293B] truncate">
              Lắng nghe dịu dàng · Không phán xét · Luôn ở bên bạn
            </p>
          </div>
        </div>

        {messages.length > 1 && (
          <button
            type="button"
            onClick={handleResetChat}
            className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#0369A1] hover:bg-[#E0F2FE] border border-[#BAE6FD] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
            title="Bắt đầu cuộc trò chuyện mới"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Trò chuyện mới</span>
          </button>
        )}
      </div>

      {/* Chat Messages Viewport */}
      <div className="calm-scroll flex-1 overflow-y-auto px-4 py-5 sm:px-6 space-y-5 min-h-[340px] max-h-[480px] bg-white">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const shortcuts = !isUser ? shouldShowSupportShortcuts(msg.text) : { counseling: false, hotline: false };

          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2.5 sm:gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && <CompanionAvatar size="sm" />}

              <div className={`max-w-[85%] sm:max-w-[76%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                <div
                  className={`px-4 py-3 sm:px-5 sm:py-3.5 text-[15px] leading-relaxed whitespace-pre-line ${
                    isUser
                      ? 'bg-[#0284C7] text-white font-medium rounded-2xl rounded-br-md shadow-[0_3px_10px_rgba(2,132,199,0.2)]'
                      : 'bg-[#F0FDF4] text-[#1E293B] border border-[#BBF7D0] rounded-2xl rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Contextual Care Shortcuts if AI recommends Counseling or 111 */}
                {!isUser && (shortcuts.counseling || shortcuts.hotline) && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {shortcuts.counseling && (
                      <button
                        type="button"
                        onClick={() => onOpenSupportSection('counseling')}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#EDF6FC] hover:bg-[#DDF0FA] border border-[#C6E1F0] text-[#1F5E7E] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <School className="w-4 h-4 shrink-0" />
                        <span>Xem Phòng Tư vấn Tâm lý bên dưới</span>
                      </button>
                    )}
                    {shortcuts.hotline && (
                      <button
                        type="button"
                        onClick={() => onOpenSupportSection('hotline')}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FDF2F2] hover:bg-[#FAE3E3] border border-[#F0CBCB] text-[#9A3434] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <PhoneCall className="w-4 h-4 shrink-0" />
                        <span>Xem Tổng đài 111 bên dưới</span>
                      </button>
                    )}
                  </div>
                )}

                <span className="mt-1 px-1 text-[11px] text-[#7A9198] tabular-nums">
                  {isUser ? 'Bạn' : 'Bạn Đồng Hành'} · {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-end gap-3 justify-start">
            <CompanionAvatar size="sm" />
            <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-[#EFF7F2] border border-[#DCECE2] text-sm text-[#496A59] flex items-center gap-2">
              <span className="inline-flex gap-1" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4B8E68] animate-bounce [animation-delay:-0.25s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#4B8E68] animate-bounce [animation-delay:-0.12s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#4B8E68] animate-bounce" />
              </span>
              <span>Bạn Đồng Hành đang lắng nghe và viết cho bạn...</span>
            </div>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mx-auto max-w-xl p-4 rounded-2xl bg-[#FDF5F2] border border-[#F0D4C8] text-[#7D3A24] text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#B45334]" />
              <p className="leading-relaxed">{errorMsg}</p>
            </div>
            {lastFailedText && (
              <button
                type="button"
                onClick={handleRetry}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-[#E5C4B6] text-[#7D3A24] font-semibold text-xs hover:bg-[#FAF0EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Thử gửi lại
              </button>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts + Input Composer */}
      <div className="p-4 sm:px-6 sm:py-5 border-t border-[#E0F2FE] bg-[#F8FCFF] space-y-3.5">
        <div>
          <p className="text-xs font-bold text-[#0369A1] mb-2">
            Gợi ý mở lời nhanh:
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_CHAT_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isLoading}
                onClick={() => void sendMessage(prompt)}
                className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#E0F2FE] active:scale-[0.99] border border-[#BAE6FD] text-[#1E293B] text-xs sm:text-sm font-semibold text-left transition-all disabled:opacity-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(inputValue);
          }}
          className="flex items-end gap-2.5"
        >
          <label htmlFor="companion-chat-input" className="sr-only">
            Nhập tâm sự của bạn
          </label>
          <textarea
            id="companion-chat-input"
            ref={textareaRef}
            rows={2}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="Bạn đang nghĩ gì hay thấy mệt ở đâu, cứ gõ vào đây nhé..."
            className="flex-1 resize-none rounded-2xl bg-white border border-[#BAE6FD] px-4 py-3 text-[15px] text-[#1E293B] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 transition-colors"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            aria-label="Gửi tin nhắn"
            className="min-h-[52px] px-5 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.98] disabled:bg-[#93C5FD] disabled:cursor-not-allowed text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(2,132,199,0.22)] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Gửi đi</span>
          </button>
        </form>
      </div>
    </section>
  );
};
