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

async function fetchWithTimeout(url: string, options: any, ms: number) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function pickFastModels(apiKey: string): Promise<string[]> {
  try {
    const r = await fetchWithTimeout(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`,
      { method: 'GET' },
      5000
    );
    if (!r.ok) return ['gemini-2.5-flash-lite', 'gemini-2.5-flash'];
    const data = (await r.json()) as {
      models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
    };
    const excluded =
      /(tts|image|audio|embedding|veo|imagen|robotics|computer|aqa|gemma|live|native|pro|research|thinking|2\.0-flash|1\.5|1\.0)/i;

    const allValid = (data.models ?? [])
      .filter(
        (m) =>
          typeof m.name === 'string' &&
          Array.isArray(m.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes('generateContent') &&
          /gemini/i.test(m.name) &&
          !excluded.test(m.name)
      )
      .map((m) => m.name!.replace(/^models\//, ''));

    const flashOnly = allValid.filter((n) => /flash/i.test(n));
    const list = flashOnly.length > 0 ? flashOnly : allValid;

    list.sort((a, b) => {
      const score = (n: string) => {
        let s = 0;
        if (/lite/i.test(n)) s += 30;
        if (/preview|exp/i.test(n)) s -= 20;
        const ver = n.match(/gemini-(\d+(?:\.\d+)?)/i);
        if (ver) s += parseFloat(ver[1]) * 10;
        return s;
      };
      return score(b) - score(a);
    });

    return list.length > 0 ? list.slice(0, 2) : ['gemini-2.5-flash-lite', 'gemini-2.5-flash'];
  } catch {
    return ['gemini-2.5-flash-lite', 'gemini-2.5-flash'];
  }
}

async function callGemini(
  apiKey: string,
  model: string,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>
): Promise<string> {
  const generationConfig: Record<string, any> = {
    temperature: 0.7,
    maxOutputTokens: 400,
  };
  if (/^gemini-2\.5-flash/i.test(model)) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const r = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        generationConfig,
      }),
    },
    10000
  );

  const data = (await r.json().catch(() => ({}))) as any;
  if (!r.ok) {
    throw new Error(data?.error?.message || `HTTP ${r.status}`);
  }

  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  return parts
    .filter((p: any) => !p.thought && typeof p.text === 'string')
    .map((p: any) => p.text)
    .join('')
    .trim();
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

    const contents = sanitized.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    let replyText = '';
    const errors: string[] = [];

    if (cachedModel) {
      try {
        replyText = await callGemini(apiKey, cachedModel, contents);
      } catch (err) {
        errors.push(`${cachedModel}: ${(err as { message?: string })?.message ?? err}`);
        cachedModel = null;
      }
    }

    if (!replyText) {
      const models = await pickFastModels(apiKey);
      for (const model of models) {
        try {
          replyText = await callGemini(apiKey, model, contents);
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
      const detail = errors[0] ? ` (${errors[0].slice(0, 140)})` : '';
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
