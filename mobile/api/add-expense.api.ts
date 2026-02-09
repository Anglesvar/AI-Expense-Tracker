import { API_BASE_URL } from "../config";
import { Expense, AddExpenseRequest } from "../types";
import { ExpenseAPIError } from "./helpers/expense-api-error";
import { fetchWithTimeout } from "./helpers/fetch-with-timeout";
import { handleResponse } from "./helpers/handle-response";

/**
 * Add a new expense using natural language input
 * @param input - Natural language expense description (e.g., "Spent 500 on groceries at BigBazaar")
 * @returns Promise<Expense> - The created expense
 * @throws ExpenseAPIError if the request fails
 */
export async function addExpense(input: string): Promise<Expense> {
  if (!input || input.trim().length === 0) {
    throw new ExpenseAPIError('Expense input cannot be empty', 'INVALID_INPUT');
  }

  const requestBody: AddExpenseRequest = { input: input.trim() };

  try {
    const response = await fetchWithTimeout(
      `${API_BASE_URL}/api/expenses`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    // Backend returns { success: true, expense: {...} }
    const data = await handleResponse<{ success: boolean; expense: Expense }>(response);
    return data.expense;
  } catch (error) {
    if (error instanceof ExpenseAPIError) {
      throw error;
    }
    throw new ExpenseAPIError(
      'Failed to add expense. Please check your connection.',
      'NETWORK_ERROR'
    );
  }
}