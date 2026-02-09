import { CreateExpenseDTO } from '@/database/dto/create-expense.dto.js';
import { UpdateExpenseDTO } from '@/database/dto/update-expense.dto.js';
import { ExpenseFilters } from '@/types/expense-filters.js';
import { Expense } from '@/types/expense.js';
import { 
  executeQuery, 
  executeUpdate, 
  getLastInsertId, 
  recordExists 
} from '../database/utils.js';

export class ExpenseService {
  /**
   * Create a new expense
   */
  async create(data: CreateExpenseDTO): Promise<Expense> {
    const query = `
      INSERT INTO expenses (amount, currency, category, description, merchant, original_input)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      data.amount,
      data.currency || 'INR',
      data.category,
      data.description,
      data.merchant || null,
      data.original_input
    ];
    
    executeUpdate(query, params);
    const id = getLastInsertId();
    
    const expense = await this.findById(id);

    if (!expense) {
      throw new Error('Failed to create expense');
    }
    
    return expense;
  }

  /**
   * Find expense by ID
   */
  async findById(id: number): Promise<Expense | null> {
    const query = 'SELECT * FROM expenses WHERE id = ?';
    const expenses = executeQuery<Expense>(query, [id]);
    return expenses.length > 0 ? expenses[0] : null;
  }

  /**
   * Get all expenses
   */
  async findAll(filters?: ExpenseFilters): Promise<Expense[]> {
    let query = 'SELECT * FROM expenses WHERE 1=1';
    const params: any[] = [];

    // Apply filters
    if (filters?.category) {
      query += ' AND category = ?';
      params.push(filters.category);
    }

    if (filters?.currency) {
      query += ' AND currency = ?';
      params.push(filters.currency);
    }

    if (filters?.merchant) {
      query += ' AND merchant LIKE ?';
      params.push(`%${filters.merchant}%`);
    }

    if (filters?.minAmount !== undefined) {
      query += ' AND amount >= ?';
      params.push(filters.minAmount);
    }

    if (filters?.maxAmount !== undefined) {
      query += ' AND amount <= ?';
      params.push(filters.maxAmount);
    }

    if (filters?.startDate) {
      query += ' AND created_at >= ?';
      params.push(filters.startDate);
    }

    if (filters?.endDate) {
      query += ' AND created_at <= ?';
      params.push(filters.endDate);
    }

    query += ' ORDER BY created_at DESC';
    
    return executeQuery<Expense>(query, params);
  }

  /**
   * Update an expense
   */
  async update(id: number, data: UpdateExpenseDTO): Promise<Expense | null> {
    // Check if expense exists
    const exists = recordExists('expenses', id);
    if (!exists) {
      return null;
    }

    const fields: string[] = [];
    const params: any[] = [];

    if (data.amount !== undefined) {
      fields.push('amount = ?');
      params.push(data.amount);
    }
    if (data.currency !== undefined) {
      fields.push('currency = ?');
      params.push(data.currency);
    }
    if (data.category !== undefined) {
      fields.push('category = ?');
      params.push(data.category);
    }
    if (data.description !== undefined) {
      fields.push('description = ?');
      params.push(data.description);
    }
    if (data.merchant !== undefined) {
      fields.push('merchant = ?');
      params.push(data.merchant);
    }
    if (data.original_input !== undefined) {
      fields.push('original_input = ?');
      params.push(data.original_input);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    // Always update updated_at
    fields.push('updated_at = datetime("now")');
    params.push(id);

    const query = `UPDATE expenses SET ${fields.join(', ')} WHERE id = ?`;
    executeUpdate(query, params);

    return this.findById(id);
  }

  /**
   * Delete an expense
   */
  async delete(id: number): Promise<boolean> {
    const exists = recordExists('expenses', id);
    if (!exists) {
      return false;
    }

    const query = 'DELETE FROM expenses WHERE id = ?';
    executeUpdate(query, [id]);
    return true;
  }

  /**
   * Get expenses by date range
   */
  async findByDateRange(startDate: string, endDate: string): Promise<Expense[]> {
    return this.findAll({ startDate, endDate });
  }
}

// Export singleton instance
export const expenseService = new ExpenseService();
