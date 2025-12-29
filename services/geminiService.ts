
import { GoogleGenAI, Type, Modality, LiveServerMessage } from "@google/genai";

export class GeminiService {
  private getAI() {
    // Always use process.env.API_KEY directly as per guidelines
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async analyzeBackupStructure(sampleData: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are a data migration expert. Analyze this Vyapar backup structure (sample JSON) and generate a mapping to our system's schema.
      Our Schema Entities:
      - Parties: id, name, type (Customer/Supplier), balance
      - Items: id, name, stock, unit, category
      - Transactions: id, date, totalAmount, partyId
      
      Sample Backup Data:
      ${sampleData}
      
      Return a JSON mapping object showing which fields from the source match our schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mapping: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sourceField: { type: Type.STRING },
                  targetField: { type: Type.STRING },
                  transformation: { type: Type.STRING }
                },
                required: ["sourceField", "targetField"]
              }
            },
            confidence: { type: Type.NUMBER },
            suggestions: { type: Type.STRING }
          }
        }
      }
    });
    // Use .text property directly
    return JSON.parse(response.text || '{}');
  }

  async generateBusinessInsights(summary: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      // Updated to use the correct model name for flash lite as per guidelines
      model: 'gemini-flash-lite-latest',
      contents: `Provide a concise business summary based on these metrics: ${summary}. Focus on profit, inventory turnover, and outstanding payments.`,
    });
    return response.text;
  }

  async askComplexQuery(query: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: query,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    return response.text;
  }

  async searchGrounding(query: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });
    return {
      text: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  }

  async mapsGrounding(query: string, lat?: number, lng?: number) {
    const ai = this.getAI();
    const config: any = { tools: [{ googleMaps: {} }] };
    if (lat !== undefined && lng !== undefined) {
      config.toolConfig = {
        retrievalConfig: {
          latLng: { latitude: lat, longitude: lng }
        }
      };
    }
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config
    });
    return {
      text: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  }

  async editImage(base64Image: string, prompt: string, mimeType: string = 'image/png') {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType } },
          { text: prompt }
        ]
      }
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
    return null;
  }

  async generateVideoFromImage(base64Image: string, prompt: string, aspectRatio: '16:9' | '9:16' = '16:9') {
    const ai = this.getAI();
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt,
      image: {
        imageBytes: base64Image,
        mimeType: 'image/png'
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    const fetchResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await fetchResponse.blob();
    return URL.createObjectURL(blob);
  }

  async transcribeAudio(base64Audio: string, mimeType: string = 'audio/wav') {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Audio, mimeType } },
          { text: "Transcribe the audio accurately. Only return the transcription." }
        ]
      }
    });
    return response.text;
  }

  // Fixed callback types to match LiveCallbacks interface required by ai.live.connect
  connectLive(callbacks: {
    onopen: () => void,
    onmessage: (msg: LiveServerMessage) => void,
    onerror: (e: any) => void,
    onclose: (e: any) => void
  }) {
    const ai = this.getAI();
    return ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      callbacks,
      config: {
        // Fixed typo: responseModalities
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }
        },
        systemInstruction: 'You are a helpful voice assistant for a manufacturing ERP system named V-Fab Pro. Help the user with inventory, sales, and manufacturing queries.'
      }
    });
  }
}

export const geminiService = new GeminiService();

// Helper functions for audio processing
export function encodeAudio(bytes: Uint8Array): string {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function decodeAudio(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
