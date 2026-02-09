import { API_TIMEOUT } from '../../config';
import { ExpenseAPIError } from './expense-api-error';

// Helper function to handle fetch with timeout
export async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeout: number = API_TIMEOUT
): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ExpenseAPIError('Request timeout. Please try again.', 'TIMEOUT');
    }
    throw error;
  }
}