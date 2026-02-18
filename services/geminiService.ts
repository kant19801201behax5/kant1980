
import { GoogleGenAI, Type } from "@google/genai";
import { ExtractionResult, ProcessingMode } from "../types";

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API_KEY not found");
  return new GoogleGenAI({ apiKey });
};

export const extractDataFromImage = async (
  base64Data: string, 
  mimeType: string, 
  mode: ProcessingMode = ProcessingMode.INVOICE
): Promise<ExtractionResult> => {
  const ai = getAI();
  const startTime = Date.now();
  
  let systemInstruction = "";
  if (mode === ProcessingMode.BLUEPRINT) {
    systemInstruction = "You are an Industrial Engineer and Quality Controller. Analyze this technical drawing or engineering blueprint. Extract the complete Bill of Materials (BOM). Identify part numbers, material specs, and quantities. Return results in a structured JSON format.";
  } else if (mode === ProcessingMode.RECONCILIATION) {
    systemInstruction = "You are a Logistics Auditor. Analyze the provided documents (e.g., invoice vs packing list). Compare article numbers, descriptions, and quantities. Highlight any discrepancies or missing items. Return a structured reconciliation report in JSON.";
  } else {
    systemInstruction = "You are a specialized Data Integrator. Extract industrial invoice or RFQ data into structured JSON. Precisely capture SKUs (article numbers), quantities, units, and prices. Verify all totals mathematically.";
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType, data: base64Data } },
        { text: `${systemInstruction} Provide 'confidence' score (0 to 1) for each extracted item based on text clarity. Include a risk analysis for price variances or document integrity.` }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          doc_type: { type: Type.STRING },
          client: { type: Type.STRING },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                article: { type: Type.STRING },
                qty: { type: Type.NUMBER },
                unit: { type: Type.STRING },
                price: { type: Type.NUMBER },
                confidence: { type: Type.NUMBER }
              },
              required: ["name", "article", "qty", "unit", "price"]
            }
          },
          total_sum: { type: Type.NUMBER },
          verification_notes: { type: Type.STRING },
          analysis: {
            type: Type.OBJECT,
            properties: {
              risk_level: { type: Type.STRING, description: "low, medium, or high" },
              price_variance: { type: Type.STRING },
              missing_elements: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        },
        required: ["doc_type", "client", "items", "total_sum", "verification_notes"]
      }
    }
  });

  const parsed = JSON.parse(response.text.trim());
  return { 
    ...parsed, 
    metadata: { 
      processingTimeMs: Date.now() - startTime,
      mode
    } 
  };
};

export const askOracleAboutData = async (query: string, data: ExtractionResult): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      You are the "Phoenix Oracle", an AI System Agent. 
      Analyze the following extracted industrial data and answer the user's question accurately.
      
      Data Context:
      - Client: ${data.client}
      - Type: ${data.doc_type}
      - Total Sum: $${data.total_sum}
      - Items: ${JSON.stringify(data.items)}
      - Initial Verification: ${data.verification_notes}
      
      User Question: "${query}"
      
      Respond concisely and professionally, like a high-end business consultant.
    `,
  });
  return response.text.trim();
};
