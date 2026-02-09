import initSqlJs, { Database as SqlJsDatabase } from 'sql.js';
import * as fs from 'fs';
import * as path from 'path';
import { config } from '../config/config.js';

let db: SqlJsDatabase | null = null;
let dbPath: string;

/**
 * Save database to file
 */
export function saveDatabase(): void {
  if (!db || !dbPath) return;
  try {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  } catch (error) {
    console.error('Error saving database:', error);
    throw error;
  }
}

/**
 * Initialize the database connection and create tables
 */
export async function initializeDatabase(filePath?: string): Promise<SqlJsDatabase> {
  const SQL = await initSqlJs();
  dbPath = path.resolve(filePath || config.dbPath);
  
  console.log(`Database path: ${dbPath}`);
  
  // Load existing database or create new one
  if (fs.existsSync(dbPath)) {
    console.log('Loading existing database...');
    const buffer = fs.readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    console.log('Creating new database...');
    db = new SQL.Database();
  }
  
  // Create tables
  createTables();
  
  // Save to file
  saveDatabase();
  
  console.log('✓ Database initialized successfully');
  return db;
}

/**
 * Create database tables
 */
function createTables(): void {
  if (!db) throw new Error('Database not initialized');
  
  // Create expenses table
  const createExpensesTable = `
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      currency TEXT NOT NULL DEFAULT 'INR',
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      merchant TEXT,
      original_input TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `;
  
  db.run(createExpensesTable);
  
  // Create index on category for faster queries
  db.run('CREATE INDEX IF NOT EXISTS idx_category ON expenses(category)');
  
  // Create index on created_at for date range queries
  db.run('CREATE INDEX IF NOT EXISTS idx_created_at ON expenses(created_at)');
}

/**
 * Get the database instance
 */
export function getDatabase(): SqlJsDatabase {
  if (!db) {
    throw new Error('Database not initialized. Call initializeDatabase() first.');
  }
  return db;
}

/**
 * Close the database connection
 */
export function closeDatabase(): void {
  if (db) {
    saveDatabase();
    db.close();
    db = null;
    console.log('✓ Database connection closed');
  }
}

/**
 * Reset database (for testing)
 */
export function resetDatabase(): void {
  if (!db) throw new Error('Database not initialized');
  
  db.run('DROP TABLE IF EXISTS expenses');
  createTables();
  saveDatabase();
  
  console.log('✓ Database reset successfully');
}
