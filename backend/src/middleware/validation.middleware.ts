import { Request, Response, NextFunction } from 'express';
import { AppError } from './error.middleware.js';
import { expenseParser } from '../services/expense-parser.service.js';
import { CreateExpenseDTO } from '@/database/dto/create-expense.dto.js';

export const validateCreateExpense = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  try {
    const { input } = req.body;

    // Validate input exists
    if (!input || typeof input !== 'string' || input.trim().length === 0) {
      throw new AppError(400, 'Invalid or missing input. Please provide expense details.');
    }

    // Parse expense using AI
    const parsedExpense = await expenseParser.parseExpense(input);

    if (!parsedExpense) {
      throw new AppError(
        400,
        'Unable to parse expense from input. Please include an amount (e.g., "Spent 500 on groceries").'
      );
    }

    // Create DTO with parsed data + original input
    const createExpenseDTO: CreateExpenseDTO = {
      amount: parsedExpense.amount,
      currency: parsedExpense.currency,
      category: parsedExpense.category,
      description: parsedExpense.description,
      merchant: parsedExpense.merchant,
      original_input: input.trim(),
    };

    // Final validation
    if (!createExpenseDTO.amount || isNaN(Number(createExpenseDTO.amount))) {
      console.error('Parsed amount is invalid:', createExpenseDTO.amount);
      throw new AppError(400, 'Invalid or missing amount');
    }

    if (
      !createExpenseDTO.category ||
      typeof createExpenseDTO.category !== 'string' ||
      createExpenseDTO.category.trim().length === 0
    ) {
      throw new AppError(400, 'Invalid or missing category');
    }

    if (
      !createExpenseDTO.description ||
      typeof createExpenseDTO.description !== 'string' ||
      createExpenseDTO.description.trim().length === 0
    ) {
      throw new AppError(400, 'Invalid or missing description');
    }

    // Attach validated DTO to request
    req.body.expenseDTO = createExpenseDTO;

    next();
  } catch (error) {
    next(error);
  }
  // // Convert amount to number
  // req.body.amount = parseFloat(amount);
};

export const validateUpdateExpense = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const { amount } = req.body;

  // If amount is provided, validate it
  if (amount !== undefined) {
    if (isNaN(Number(amount))) {
      throw new AppError(400, 'Invalid amount');
    }
    req.body.amount = parseFloat(amount);
  }

  next();
};

export const validateExpenseId = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const id = parseInt(req.params.id);

  if (isNaN(id) || id <= 0) {
    throw new AppError(400, 'Invalid expense ID');
  }

  req.params.id = id.toString();
  next();
};
