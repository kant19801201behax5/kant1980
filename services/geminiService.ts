
import { GoogleGenAI, Type } from "@google/genai";
import { ExtractionResult, ProcessingMode } from "../types";

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API_KEY_NOT_CONFIGURED");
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
    systemInstruction = "INDUSTRIAL_ENGINEER_MODE: Analyze technical blueprint/BOM. Extract part numbers, materials, and quantities. Critical accuracy required.";
  } else if (mode === ProcessingMode.RECONCILIATION) {
    systemInstruction = "AUDITOR_MODE: Compare documents. Identify discrepancies in SKU, Qty, and Unit Price. Generate delta report.";
  } else {
    systemInstruction = "INTEGRATOR_MODE: Extract industrial invoice data. Capture SKUs, descriptions, quantities, units, and prices. Ensure math is verified.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: {
        parts: [
          { inlineData: { mimeType, data: base64Data } },
          { text: `${systemInstruction} Output valid JSON according to schema. Ensure 'confidence' (0-1) is provided for every item. If data is missing, use reasonable defaults or null.` }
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
                risk_level: { type: Type.STRING },
                price_variance: { type: Type.STRING },
                missing_elements: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          required: ["doc_type", "client", "items", "total_sum", "verification_notes"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("EMPTY_RESPONSE_FROM_ENGINE");
    
    const parsed = JSON.parse(text.trim());
    return {
      ...parsed,
      id: `op_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toISOString().split('T')[0],
      metadata: {
        processingTimeMs: Date.now() - startTime,
        mode
      }
    };
  } catch (error) {
    console.error("Extraction Error:", error);
    throw new Error(error instanceof SyntaxError ? "NEURAL_PARSING_FAILED: Response format invalid." : "ENGINE_FAILURE: Network or API error.");
  }
};

export interface OracleResponse {
  text: string;
  sources: { title: string; uri: string }[];
}

export const askOracleAboutData = async (
  query: string, 
  data: ExtractionResult, 
  useSearch: boolean = false
): Promise<OracleResponse> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: `
        Identity: PHOENIX_ORACLE_AGENT. 
        Context: Analyzing ${data.doc_type} for client ${data.client}. Total sum: ${data.total_sum}.
        Detailed items: ${JSON.stringify(data.items)}
        User Query: "${query}"
        Rule: Be technical, concise, and professional. Use industrial terminology. 
        ${useSearch ? "Ground your response in real-time market data or web search if pricing/technical standards are queried." : ""}
      `,
      config: useSearch ? { tools: [{ googleSearch: {} }] } : undefined
    });

    const sources: { title: string; uri: string }[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({ title: chunk.web.title, uri: chunk.web.uri });
        }
      });
    }

    return {
      text: response.text || "ORACLE_SILENT: No response generated.",
      sources: Array.from(new Map(sources.map(s => [s.uri, s])).values()) // De-duplicate by URI
    };
  } catch (e) {
    return {
      text: "ORACLE_OFFLINE: Unable to process complex interrogation at this time.",
      sources: []
    };
  }
};
