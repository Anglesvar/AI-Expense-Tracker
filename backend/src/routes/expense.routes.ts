import { Router, Request, Response } from 'express';
import {
  validateCreateExpense,
  validateUpdateExpense,
  validateExpenseId,
} from '../middleware/validation.middleware.js';
import { AppError } from '../middleware/error.middleware.js';
import { CreateExpenseDTO } from '@/database/dto/create-expense.dto.js';
import { Expense } from '@/types/expense.js';

const router = Router();

// In-memory storage (replace with actual database in production)
let expenses: Expense[] = [];
let nextId = 1;

/**
 * GET /api/expenses
 * Get all expenses with optional filters
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, currency, merchant, minAmount, maxAmount } = req.query;

    let filteredExpenses = [...expenses];

    // Apply filters
    if (category) {
      filteredExpenses = filteredExpenses.filter(
        (e) => e.category === category
      );
    }
    if (currency) {
      filteredExpenses = filteredExpenses.filter(
        (e) => e.currency === currency
      );
    }
    if (merchant) {
      filteredExpenses = filteredExpenses.filter(
        (e) => e.merchant === merchant
      );
    }
    if (minAmount) {
      filteredExpenses = filteredExpenses.filter(
        (e) => e.amount >= parseFloat(minAmount as string)
      );
    }
    if (maxAmount) {
      filteredExpenses = filteredExpenses.filter(
        (e) => e.amount <= parseFloat(maxAmount as string)
      );
    }

    // Sort by created_at descending (newest first)
    filteredExpenses.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    res.json({
      success: true,
      expenses: filteredExpenses,
    });
  } catch (error) {
    console.error('Error fetching expenses:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch expenses',
    });
  }
});

/**
 * GET /api/expenses/:id
 * Get single expense by ID
 */
router.get(
  '/:id',
  validateExpenseId,
  async (req: Request, res: Response, next) => {
    try {
      const id = parseInt(req.params.id);
      const expense = expenses.find((e) => e.id === id);

      if (!expense) {
        throw new AppError(404, 'Expense not found');
      }

      res.json({
        success: true,
        expense: expense,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/expenses
 * Create new expense from natural language input
 * 
 * Request body: { "input": "Spent 500 on groceries at BigBazaar" }
 * Response: { "success": true, "expense": {...} }
 */
router.post(
  '/',
  validateCreateExpense,
  async (req: Request, res: Response, next) => {
    try {
      // Get validated DTO from middleware
      const dto: CreateExpenseDTO = req.body.expenseDTO;

      // Create expense entity
      const newExpense: Expense = {
        id: nextId++,
        amount: dto.amount,
        currency: dto.currency || 'INR',
        category: dto.category,
        description: dto.description,
        merchant: dto.merchant || 'Unknown',
        original_input: dto.original_input,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // Save to storage
      expenses.push(newExpense);

      res.status(201).json({
        success: true,
        expense: newExpense,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/expenses/:id
 * Update expense
 */
router.put(
  '/:id',
  validateExpenseId,
  validateUpdateExpense,
  async (req: Request, res: Response, next) => {
    try {
      const id = parseInt(req.params.id);
      const expenseIndex = expenses.findIndex((e) => e.id === id);

      if (expenseIndex === -1) {
        throw new AppError(404, 'Expense not found');
      }

      // Update expense
      expenses[expenseIndex] = {
        ...expenses[expenseIndex],
        ...req.body,
        updated_at: new Date().toISOString(),
      };

      res.json(expenses[expenseIndex]);
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/expenses/:id
 * Delete expense
 */
router.delete(
  '/:id',
  validateExpenseId,
  async (req: Request, res: Response, next) => {
    try {
      const id = parseInt(req.params.id);
      const expenseIndex = expenses.findIndex((e) => e.id === id);

      if (expenseIndex === -1) {
        throw new AppError(404, 'Expense not found');
      }

      // Remove expense
      expenses.splice(expenseIndex, 1);

      res.json({
        success: true,
        message: 'Expense deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/expenses/category/:category
 * Get expenses by category
 */
router.get('/category/:category', async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    const categoryExpenses = expenses.filter((e) => e.category === category);

    res.json({
      success: true,
      category,
      count: categoryExpenses.length,
      data: categoryExpenses,
    });
  } catch (error) {
    console.error('Error fetching expenses by category:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch expenses',
    });
  }
});

/**
 * GET /api/expenses/search/:term
 * Search expenses
 */
router.get('/search/:term', async (req: Request, res: Response) => {
  try {
    const { term } = req.params;
    const searchTerm = term.toLowerCase();

    const searchResults = expenses.filter(
      (e) =>
        e.description.toLowerCase().includes(searchTerm) ||
        e.category.toLowerCase().includes(searchTerm) ||
        e.merchant?.toLowerCase().includes(searchTerm) ||
        e.original_input.toLowerCase().includes(searchTerm)
    );

    res.json({
      success: true,
      searchTerm: term,
      count: searchResults.length,
      data: searchResults,
    });
  } catch (error) {
    console.error('Error searching expenses:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to search expenses',
    });
  }
});

export default router;