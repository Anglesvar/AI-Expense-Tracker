// Query filters
export interface ExpenseFilters {
  category?: string;
  currency?: string;
  startDate?: string;
  endDate?: string;
  merchant?: string;
  minAmount?: number;
  maxAmount?: number;
}
