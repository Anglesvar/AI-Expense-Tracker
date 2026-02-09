import { API_BASE_URL } from "../config";
import { ExpenseAPIError } from "./helpers/expense-api-error";
import { fetchWithTimeout } from "./helpers/fetch-with-timeout";

/**
 * Delete an expense by ID
 * @param id - The expense ID to delete
 * @throws ExpenseAPIError if the request fails
 */
export async function deleteExpense(id: number): Promise<void> {
  if (!id || id <= 0) {
    throw new ExpenseAPIError('Invalid expense ID', 'INVALID_ID');
  }

  try {
    const response = await fetchWithTimeout(
      `${API_BASE_URL}/api/expenses/${id}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      let errorMessage = `Failed to delete expense (${response.status})`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch {
        // If response is not JSON, use default error message
      }
      throw new ExpenseAPIError(errorMessage, `HTTP_${response.status}`);
    }

    // Success - no content to return (backend returns { success: true, message: "..." })
  } catch (error) {
    if (error instanceof ExpenseAPIError) {
      throw error;
    }
    throw new ExpenseAPIError(
      'Failed to delete expense. Please check your connection.',
      'NETWORK_ERROR'
    );
  }
}