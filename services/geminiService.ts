
import { GoogleGenAI } from "@google/genai";
import { WEDDING_DATA } from "../config";

const WEDDING_CONTEXT = `
Bạn là Trợ lý ảo cho đám cưới của "${WEDDING_DATA.names.groom}" và "${WEDDING_DATA.names.bride}".
Thông tin chi tiết:
- Ngày cưới: ${WEDDING_DATA.event.displayDate}.
- Địa điểm: ${WEDDING_DATA.event.location}, ${WEDDING_DATA.event.address}.
- Lễ đón khách: ${WEDDING_DATA.event.time}.
- Lưu ý: Không dẫn theo trẻ em (vì không gian tiệc có hồ bơi), có chỗ gửi xe miễn phí cho khách tại khách sạn.
Hãy trả lời các câu hỏi của khách mời một cách lịch sự, thân thiện và hào hứng. Nếu khách hỏi những câu không liên quan đến đám cưới, hãy khéo léo đưa họ quay lại chủ đề ngày vui.
`;

export const getGeminiResponse = async (userPrompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: WEDDING_CONTEXT,
        temperature: 0.7,
      },
    });
    
    return response.text || "Xin lỗi, tôi đang bận chuẩn bị cho lễ cưới một chút. Bạn thử lại nhé!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hệ thống đang bận, vui lòng thử lại sau.";
  }
};
