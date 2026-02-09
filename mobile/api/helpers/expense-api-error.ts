class ExpenseAPIError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'ExpenseAPIError';
  }
}

export { ExpenseAPIError };
