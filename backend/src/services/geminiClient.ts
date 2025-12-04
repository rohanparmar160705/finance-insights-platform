import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";
import logger from "../utils/logger";
import { ParsedTransaction } from "../types";

// =============================
// INIT GEMINI CLIENT
// =============================
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
// Use gemini-pro as a fallback if flash is not available
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

interface CategorizedTransaction {
  category: string;
  confidence: number;
  type?: 'DEBIT' | 'CREDIT';
}

export class GeminiClient {
  private model: GenerativeModel;
  private readonly BATCH_SIZE = 50;

  constructor() {
    this.model = model;
  }

  // =============================
  // PUBLIC: CATEGORIZE TRANSACTIONS
  // =============================
  async categorizeTransactions(
    transactions: ParsedTransaction[]
  ): Promise<CategorizedTransaction[]> {
    const results: CategorizedTransaction[] = [];

    logger.info(`Gemini: Categorizing ${transactions.length} transactions...`);

    for (let i = 0; i < transactions.length; i += this.BATCH_SIZE) {
      const batch = transactions.slice(i, i + this.BATCH_SIZE);

      try {
        console.log("=========== PROCESSING BATCH ===========");
        // console.log(batch); // Reduced logging

        const batchResults = await this.processBatch(batch);

        // console.log("=========== GEMINI RESULT (BATCH) ===========");
        // console.log(batchResults);

        results.push(...batchResults);
      } catch (error) {
        logger.error(
          `❌ Gemini batch ${i / this.BATCH_SIZE + 1} failed: ${error}`
        );

        // Fallback to avoid crashing the system
        results.push(
          ...batch.map(() => ({
            category: "Uncategorized",
            confidence: 0,
            type: undefined // Keep original type if failed
          }))
        );
      }
    }

    return results;
  }

  // =============================
  // INTERNAL: PROCESS ONE BATCH
  // =============================
  private async processBatch(
    batch: ParsedTransaction[]
  ): Promise<CategorizedTransaction[]> {
    const formattedTransactions = batch.map((t) => ({
      date: t.date.toISOString().split("T")[0],
      description: t.description,
      amount: t.amount,
      // We send the parsed type as a hint, but ask Gemini to correct it
      parsed_type: t.type, 
    }));

    const prompt = `
You are a financial transaction classifier.

Valid Categories:
Food, Transportation, Entertainment, Shopping, Bills, Income, Travel, Transfer, Insurance, Investment, Other

Task:
Classify each transaction and output ONLY a JSON ARRAY.
Each JSON object must contain:
- "category": one of the categories above
- "confidence": float (0.0 - 1.0)
- "type": "DEBIT" or "CREDIT". Infer this based on the description and category. 
  - Income/Salary/Deposit -> CREDIT
  - Spending/Bill/Purchase -> DEBIT
  - If the description strongly suggests a type, use that. Otherwise use the provided parsed_type.

Return strictly raw JSON. No markdown, no explanation.

TRANSACTIONS:
${JSON.stringify(formattedTransactions)}
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;

      // Raw text from Gemini
      let text = response.text().trim();

      // Clean accidental markdown wrappers
      text = text
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

      // 🔥 LOG RAW RESPONSE
      // console.log("🟦 RAW GEMINI RESPONSE TEXT:");
      // console.log(text);

      const parsed = JSON.parse(text);

      // 🔥 LOG PARSED JSON
      // console.log("🟩 PARSED GEMINI JSON:");
      // console.log(parsed);

      if (!Array.isArray(parsed) || parsed.length !== batch.length) {
        logger.warn(
          `⚠ Gemini mismatch: expected ${batch.length} items, got: ${parsed?.length}`
        );
        throw new Error("Gemini returned invalid response length.");
      }

      const finalOutput = parsed.map((item: any) => {
        const mapped: CategorizedTransaction = {
          category: item.category || "Uncategorized",
          confidence:
            typeof item.confidence === "number" ? item.confidence : 0,
          type: (item.type === 'DEBIT' || item.type === 'CREDIT') ? item.type : undefined
        };

        return mapped;
      });

      return finalOutput;
    } catch (error) {
      logger.error("❌ Gemini API error:", error);
      throw error;
    }
  }
}

export default new GeminiClient();
