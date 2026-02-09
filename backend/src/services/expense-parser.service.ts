import { ParsedExpense } from '@/types/parsed-expense';
import OpenAI from 'openai';


/**
 * Service for parsing expense text using OpenAI
 */
class ExpenseParserService {
  private openai: OpenAI;
  private readonly systemPrompt = `You are an expense parser. Extract expense information from natural language input.

RULES:
1. Extract the amount as a number (no currency symbols)
2. Default currency is INR (₹) unless explicitly mentioned (USD, EUR, etc.)
3. Categorize into EXACTLY one of these categories:
   - Food & Dining (restaurants, cafes, food delivery, groceries)
   - Transport (uber, ola, taxi, fuel, parking, metro)
   - Shopping (clothes, electronics, amazon, flipkart)
   - Entertainment (movies, netflix, spotify, games)
   - Bills & Utilities (electricity, water, internet, phone)
   - Health (medicine, doctor, gym, pharmacy)
   - Travel (flights, hotels, trips)
   - Other (anything that doesn't fit above)
4. Description should be a clean summary (not the raw input)
5. Merchant is the company/store name if mentioned, null otherwise

RESPOND ONLY WITH VALID JSON, no other text:
{
  "amount": <number>,
  "currency": "<string>",
  "category": "<string>",
  "description": "<string>",
  "merchant": "<string or null>"
}

If the input is invalid or you cannot extract an amount, respond:
{
  "error": "Could not parse expense. Please include an amount.",
  "amount": null
}`;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY environment variable is required');
    }
    this.openai = new OpenAI({ apiKey });
  }

  /**
   * Parse natural language expense text into structured data
   * @param text - Natural language description (e.g., "Spent 500 on groceries")
   * @returns Parsed expense object or null if parsing fails
   */
  async parseExpense(text: string): Promise<ParsedExpense | null> {
    try {
      const completion = await this.openai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: this.systemPrompt,
          },
          {
            role: 'user',
            content: text,
          },
        ],
        model: 'gpt-4o-mini',
        temperature: 0.1,
      });

      const responseContent = completion.choices[0]?.message?.content;
      if (!responseContent) {
        throw new Error('Empty response from AI');
      }

      // Parse and validate the response
      const parsed = JSON.parse(responseContent);

      // Check if AI returned an error
      if (parsed.error || parsed.amount === null) {
        console.error('AI could not parse expense:', parsed.error);
        return null;
      }

      return parsed;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Handle errors gracefully
   */
  private handleError(error: unknown): null {
    if (error instanceof Error) {
      console.error('Expense parsing error:', error.message);

      // Specific error handling
      if (error.message.includes('API key') || error.message.includes('401')) {
        console.error('Authentication failed. Check your OPENAI_API_KEY');
      } else if (
        error.message.includes('rate limit') ||
        error.message.includes('429')
      ) {
        console.error('Rate limit exceeded. Please try again later');
      } else if (error.message.includes('JSON')) {
        console.error('Failed to parse AI response as JSON');
      } else if (error.message.includes('quota')) {
        console.error('API quota exceeded. Check your OpenAI account');
      }
    } else {
      console.error('Unknown error occurred:', error);
    }
    return null;
  }
}

// Export singleton instance
export const expenseParser = new ExpenseParserService();