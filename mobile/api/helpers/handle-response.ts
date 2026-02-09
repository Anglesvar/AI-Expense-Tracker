import { ExpenseAPIError } from "./expense-api-error";

// Helper function to handle API responses
export async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch {
      // If response is not JSON, use default error message
    }
    throw new ExpenseAPIError(errorMessage, `HTTP_${response.status}`);
  }

  try {
    return await response.json();
  } catch {
    throw new ExpenseAPIError('Invalid response format from server', 'INVALID_RESPONSE');
  }
}