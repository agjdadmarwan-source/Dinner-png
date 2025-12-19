
import { GoogleGenAI } from "@google/genai";

export const generateImage = async (prompt: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    let imageUrl = '';
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        imageUrl = `data:image/png;base64,${base64EncodeString}`;
        break;
      }
    }

    if (!imageUrl) {
      throw new Error("No image data found in the response.");
    }

    return imageUrl;
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

export const enhancePrompt = async (simplePrompt: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: simplePrompt,
      config: {
        systemInstruction: `أنت مهندس برومبت (Prompt Engineer) محترف لمولدات الصور بالذكاء الاصطناعي. 
        مهمتك هي تحويل الكلمات أو الأفكار البسيطة التي يقدمها المستخدم إلى وصف (Prompt) احترافي، تفصيلي، وفني. 
        يجب أن يتضمن الوصف: النمط الفني، الإضاءة، زاوية الكاميرا، الألوان، والتفاصيل الدقيقة. 
        إذا كان الإدخال بالعربية، اجعل الوصف غنياً وتفصيلياً باللغة العربية أو الإنجليزية (حسب ما يعطي نتائج أفضل لمولدات الصور)، 
        ولكن ركز على الجودة الاحترافية. أخرج النص النهائي فقط بدون أي مقدمات.`,
        temperature: 0.8,
      },
    });

    return response.text || simplePrompt;
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    return simplePrompt;
  }
};
