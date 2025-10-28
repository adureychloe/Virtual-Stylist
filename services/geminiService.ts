
import { GoogleGenAI, Modality } from "@google/genai";
import { OutfitStyle } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = 'gemini-2.5-flash-image';

const generateOutfit = async (
  base64ImageData: string,
  mimeType: string,
  style: OutfitStyle
): Promise<string> => {
  const prompt = `Based on the clothing item in the image, generate a complete, stylish ${style} outfit. The output must be a single, photorealistic "flat lay" image of the assembled outfit on a clean, light gray background. Do not include any text or logos in the image.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error(`No image generated for ${style} style.`);

  } catch (error) {
    console.error(`Error generating ${style} outfit:`, error);
    throw new Error(`Failed to generate the ${style} outfit. Please try again.`);
  }
};

export const generateAllOutfits = async (
  base64ImageData: string,
  mimeType: string
): Promise<string[]> => {
  const styles = [OutfitStyle.Casual, OutfitStyle.Business, OutfitStyle.NightOut];
  
  const promises = styles.map(style => 
    generateOutfit(base64ImageData, mimeType, style)
  );

  return Promise.all(promises);
};
