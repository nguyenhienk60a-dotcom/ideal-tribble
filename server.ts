import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `Bạn là "Bạn Đồng Hành", trợ lý AI ấm áp, tinh tế dành cho học sinh THCS (đặc biệt là học sinh lớp 9 đang áp lực ôn thi vào 10).
Hãy luôn tuân thủ các nguyên tắc sau:
- Xưng "mình" và gọi học sinh là "bạn", giọng điệu gần gũi, nhẹ nhàng, không phán xét.
- Trả lời ngắn gọn, tự nhiên trong khoảng 3 đến 5 câu.
- Luôn lắng nghe, thấu hiểu và công nhận cảm xúc của bạn ấy trước khi gợi ý một kỹ năng sống hoặc hành động nhỏ, thiết thực (ví dụ: hít thở 4-7-8, uống nước ấm, nghỉ ngơi 15 phút, chia nhỏ việc ôn tập, viết nhật ký).
- Tuyệt đối không đóng vai bác sĩ, không chẩn đoán bệnh lý tâm thần, không kê đơn thuốc.
- Nếu học sinh có dấu hiệu bế tắc nghiêm trọng, bị bạo lực học đường/gia đình, bị bắt nạt, bị xâm hại hoặc có ý định tự làm hại bản thân, lập tức thể hiện sự quan tâm sâu sắc, khẳng định bạn ấy không đơn độc, và nhắc bạn ấy chuyển ngay sang Tab "Phòng Tư vấn Tâm lý" hoặc gọi Tổng đài 111 (miễn phí 24/7, bảo mật tuyệt đối).`;

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithRetry(
  ai: GoogleGenAI,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  retries = 2
) {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });
    } catch (err) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      // Only retry transient server or rate-limit hiccups
      if (attempt < retries && (status === 429 || status === 503 || status === 500 || !status)) {
        await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '256kb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      const rawMessages = req.body?.messages;
      if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
        return res.status(400).json({
          error: 'Tin nhắn không hợp lệ. Bạn hãy thử gõ lại tâm sự nhé.',
        });
      }

      const sanitized: IncomingMessage[] = rawMessages
        .slice(-20)
        .filter(
          (m: unknown): m is IncomingMessage =>
            typeof m === 'object' &&
            m !== null &&
            ((m as IncomingMessage).role === 'user' || (m as IncomingMessage).role === 'model') &&
            typeof (m as IncomingMessage).text === 'string' &&
            (m as IncomingMessage).text.trim().length > 0
        )
        .map((m) => ({
          role: m.role,
          text: m.text.trim().slice(0, 2000),
        }));

      if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
        return res.status(400).json({
          error: 'Bạn hãy nhập nội dung muốn chia sẻ trước khi gửi nhé.',
        });
      }

      const ai = getAiClient();
      const contents = sanitized.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const response = await generateWithRetry(ai, contents);
      const replyText = response.text?.trim();

      if (!replyText) {
        return res.status(502).json({
          error: 'Bạn Đồng Hành chưa kịp phản hồi. Bạn thử gửi lại giúp mình nhé.',
        });
      }

      return res.json({ reply: replyText });
    } catch (error) {
      const errObj = error as { message?: string; status?: number };
      console.error('Gemini API error:', errObj?.message ?? error);

      if (errObj?.message === 'MISSING_API_KEY') {
        return res.status(503).json({
          error: 'Chưa cấu hình GEMINI_API_KEY trong phần Settings > Secrets để kết nối Trợ lý AI.',
        });
      }

      if (errObj?.status === 403 || errObj?.status === 400) {
        return res.status(errObj.status).json({
          error: 'Không thể kết nối Trợ lý AI lúc này. Vui lòng kiểm tra lại API key trong Settings > Secrets.',
        });
      }

      if (errObj?.status === 429) {
        return res.status(429).json({
          error: 'Hiện có nhiều bạn đang trò chuyện cùng lúc. Bạn đợi một lát rồi gửi lại nhé.',
        });
      }

      return res.status(500).json({
        error: 'Có chút trục trặc kết nối tạm thời. Bạn thử gửi lại tin nhắn sau vài giây nhé.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
