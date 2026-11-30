import { GoogleGenAI } from '@google/genai';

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

let cachedModel: string | null = null;

async function getWorkingModels(apiKey: string): Promise<string[]> {
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    if (!r.ok) return ['gemini-2.5-flash', 'gemini-2.5-flash-lite'];
    const data = (await r.json()) as {
      models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
    };
    const excluded =
      /(tts|image|audio|embedding|veo|imagen|robotics|computer|aqa|gemma|live|native|2\.0-flash|1\.5|1\.0)/i;
    const valid = (data.models ?? [])
      .filter(
        (m) =>
          typeof m.name === 'string' &&
          Array.isArray(m.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes('generateContent') &&
          /gemini/i.test(m.name) &&
          !excluded.test(m.name)
      )
      .map((m) => m.name!.replace(/^models\//, ''));

    valid.sort((a, b) => {
      const score = (n: string) => {
        let s = 0;
        if (/flash/i.test(n)) s += 100;
        if (/lite/i.test(n)) s -= 10;
        if (/preview/i.test(n)) s -= 5;
        if (/latest/i.test(n)) s += 20;
        const ver = n.match(/gemini-(\d+(?:\.\d+)?)/i);
        if (ver) s += parseFloat(ver[1]) * 10;
        return s;
      };
      return score(b) - score(a);
    });

    return valid.length > 0 ? valid.slice(0, 5) : ['gemini-2.5-flash'];
  } catch {
    return ['gemini-2.5-flash'];
  }
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên Vercel.',
      });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const rawMessages = body?.messages;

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

    const ai = new GoogleGenAI({ apiKey });
    const contents = sanitized.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    const tryModel = async (model: string) => {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: { systemInstruction: SYSTEM_INSTRUCTION },
      });
      return response.text?.trim() || '';
    };

    let replyText = '';
    const errors: string[] = [];

    if (cachedModel) {
      try {
        replyText = await tryModel(cachedModel);
      } catch (err) {
        errors.push(`${cachedModel}: ${(err as { message?: string })?.message ?? err}`);
        cachedModel = null;
      }
    }

    if (!replyText) {
      const models = await getWorkingModels(apiKey);
      for (const model of models) {
        try {
          replyText = await tryModel(model);
          if (replyText) {
            cachedModel = model;
            break;
          }
        } catch (err) {
          errors.push(`${model}: ${(err as { message?: string })?.message ?? err}`);
        }
      }
    }

    if (!replyText) {
      const detail = errors[0] ? ` (${errors[0].slice(0, 160)})` : '';
      return res.status(502).json({
        error: `Bạn Đồng Hành chưa kịp phản hồi${detail}`,
      });
    }

    return res.status(200).json({ reply: replyText });
  } catch (error) {
    const errObj = error as { message?: string };
    const detail = errObj?.message ? ` (${errObj.message.slice(0, 140)})` : '';
    return res.status(500).json({
      error: `Chưa kết nối được AI${detail}`,
    });
  }
}
