// Data to create a new expense
export interface CreateExpenseDTO {
  amount: number;
  currency?: string;
  category: string;
  description: string;
  merchant?: string | null;
  original_input: string;
}