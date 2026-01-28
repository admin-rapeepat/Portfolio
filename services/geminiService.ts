
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getProjectInsights = async (projectTitle: string, projectContent: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `คุณคือผู้วิจารณ์งานออกแบบระดับโลก โปรดวิจารณ์โปรเจกต์งานดีไซน์ชื่อ: "${projectTitle}". 
      รายละเอียด: "${projectContent}". 
      ให้คำวิจารณ์สั้นๆ (2-3 ประโยค) ที่มีความคิดสร้างสรรค์และเป็นมืออาชีพ โดยเน้นจุดแข็งในสไตล์ Neo-Brutalist และตอบกลับเป็นภาษาไทยเท่านั้น`,
      config: {
        temperature: 0.8,
        maxOutputTokens: 200,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "โปรเจกต์นี้ก้าวข้ามขีดจำกัดของสุนทรียศาสตร์ดิจิทัลด้วยการใช้พื้นที่และสีสันที่กล้าหาญ";
  }
};

export const getCreativeTagline = async (userName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `สร้างสโลแกนสั้นๆ ภาษาไทยแนว Neo-Brutalist สำหรับดีไซน์เนอร์ชื่อ "${userName}" ให้ดูเท่ ทันสมัย และมีความเป็นศิลปะ จำกัดไม่เกิน 10 คำ`,
    });
    return response.text;
  } catch (error) {
    return "ทำลายกฎเกณฑ์เดิมๆ เพื่อสร้างสรรค์สิ่งใหม่";
  }
};
