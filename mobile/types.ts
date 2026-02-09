export interface Expense {
  id: number;
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
  original_input: string;
  created_at: string;
}

export interface AddExpenseRequest {
  input: string;
}

export interface ApiError {
  message: string;
  code?: string;
}
