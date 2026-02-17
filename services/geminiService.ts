
import { GoogleGenAI, Type } from "@google/genai";
import { ExtractionResult } from "../types";

export const extractDataFromImage = async (base64Data: string, mimeType: string): Promise<ExtractionResult> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("API_KEY is not configured in environment variables. Please check your Vercel settings.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const startTime = Date.now();
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: mimeType,
            data: base64Data,
          },
        },
        {
          text: `ROLE: Industrial Data Intelligence Engine (Project Phoenix).
TASK: High-precision extraction of line items from Industrial Documents (Invoices, RFQs, Tender Specs).

CRITICAL EXTRACTION RULES:
1. COMPLEX SKUs: Maintain exact formatting for articles (e.g., '00-A/B.55'). Do not truncate zeros or modify special characters.
2. HANDWRITTEN OVERRIDES: If a price, quantity, or article is crossed out and rewritten by hand, prioritize the handwritten value.
3. MULTI-PAGE RECONCILIATION: Scan all visible pages. If a table spans multiple pages, merge items into a single continuous list.
4. NOISE FILTERING: Ignore stamps, signatures, and visual artifacts. Do not create 'ghost' items.
5. TECHNICAL DESCRIPTIONS: Extract full technical specifications for each item to ensure ERP compatibility.

INTERNAL VERIFICATION LOOP:
- For every item: Subtotal = Quantity * Unit Price.
- Reconciliation: Sum(Subtotals) must equal the Grand Total printed on the document.
- If a discrepancy is found, flag it in 'verification_notes'.

OUTPUT: Strictly valid JSON matching the provided schema.`
        }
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
                price: { type: Type.NUMBER }
              },
              required: ["name", "article", "qty", "unit", "price"]
            }
          },
          total_sum: { type: Type.NUMBER },
          verification_notes: { type: Type.STRING }
        },
        required: ["doc_type", "client", "items", "total_sum", "verification_notes"]
      }
    }
  });

  const rawText = response.text.trim();
  try {
    const parsed = JSON.parse(rawText);
    return {
      ...parsed,
      metadata: {
        processingTimeMs: Date.now() - startTime
      }
    };
  } catch (e) {
    console.error("Industrial Engine Parse Error:", rawText);
    throw new Error("Critical Analysis Error: The document structure is too noisy or contains unresolvable discrepancies. Please provide a clearer scan.");
  }
};
