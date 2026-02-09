// Data to update an expense
export interface UpdateExpenseDTO {
  amount?: number;
  currency?: string;
  category?: string;
  description?: string;
  merchant?: string | null;
  original_input?: string;
}