import { API_BASE_URL } from "../config";
import { Expense } from "../types";
import { ExpenseAPIError } from "./helpers/expense-api-error";
import { fetchWithTimeout } from "./helpers/fetch-with-timeout";
import { handleResponse } from "./helpers/handle-response";

/**
 * Get all expenses
 * @returns Promise<Expense[]> - Array of all expenses
 * @throws ExpenseAPIError if the request fails
 */
export async function getExpenses(): Promise<Expense[]> {
  try {
    const response = await fetchWithTimeout(
      `${API_BASE_URL}/api/expenses`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    // Backend returns { success: true, expenses: [...] }
    const data = await handleResponse<{ success: boolean; expenses: Expense[] }>(response);
    return data.expenses;
  } catch (error) {
    if (error instanceof ExpenseAPIError) {
      throw error;
    }
    throw new ExpenseAPIError(
      'Failed to fetch expenses. Please check your connection.',
      'NETWORK_ERROR'
    );
  }
}