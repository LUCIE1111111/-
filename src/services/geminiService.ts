import { GoogleGenAI, Type } from "@google/genai";
import { BookMetadata, LiteraryResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    quote: {
      type: Type.STRING,
      description: "A profound literary quote in Simplified Chinese. If from a real book, must be accurate.",
    },
    metadata: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: "Book title" },
        author: { type: Type.STRING, description: "Author name" },
        year: { type: Type.STRING, description: "Publication year" },
        isbn: { type: Type.STRING, description: "ISBN-13 (optional, prioritize for real books)" },
        classificationCode: { type: Type.STRING, description: "Chinese Library Classification code (e.g., I247.5)" },
        language: { type: Type.STRING, description: "The language of the original book (e.g., 中文, 德语, 英语)" },
        keywords: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "3-5 keyword tags"
        }
      },
      required: ["title", "author", "year", "classificationCode", "language", "keywords"]
    },
    isReal: {
      type: Type.BOOLEAN,
      description: "Whether this is a real, existing book. True if real, false if purely AI generated.",
    }
  },
  required: ["quote", "metadata", "isReal"]
};

export async function generateLiteraryBox(keywords?: string | string[]): Promise<LiteraryResult> {
  const keywordStr = Array.isArray(keywords) ? keywords.join('、') : keywords;
  const prompt = `你是一位拥有全球图书数据库权限、极其严谨的顶级文学策展人。请执行以下任务：
  
  1. 真实性绝对优先级：你必须且只能推荐【真实存在】的出版书籍。严禁虚构书名、作者或任何元数据。
  2. 数据严谨性：
     - ISBN：必须提供该书籍真实的 ISBN-13 条码号。
     - 中图分类号：必须提供准确的、符合中国图书馆分类法的代码（如《局外人》应为 I565.4）。
     - 出版年份：必须是该作品首次出版或公认经典版本的准确年份。
  3. 意境感应：${keywordStr ? `基于用户感应的关键词“${keywordStr}”，` : '随机'}匹配灵魂契合的经典作品。
  4. 译本要求：如果是外国文学，原文必须采用公认的高质量中译本内容，字数 100 字左右。
  5. 格式：严格遵守 JSON Schema。若因特殊情况推荐了虚构内容（极不推荐），必须将 isReal 设为 false，否则必须为 true。`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.9,
      },
    });

    if (!response.text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(response.text) as LiteraryResult;
  } catch (error) {
    console.error("Gemini optimization error:", error);
    // Fallback data in case of failure
    return {
      quote: "这就是我的孤独。我知道这寂静。我是这寂静的一部分。",
      metadata: {
        title: "孤独的深度",
        author: "文墨",
        year: "2024",
        classificationCode: "I247.5",
        language: "中文",
        keywords: ["孤独", "寂静", "深思"]
      },
      isReal: false
    };
  }
}
