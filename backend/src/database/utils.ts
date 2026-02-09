import { getDatabase, saveDatabase } from './connection.js';

/**
 * Convert sql.js result to array of objects
 */
export function resultToObjects<T = any>(result: any[]): T[] {
  if (result.length === 0 || !result[0].values || result[0].values.length === 0) {
    return [];
  }
  
  const columns = result[0].columns;
  const values = result[0].values;
  
  return values.map((row: any) => {
    const obj: any = {};
    columns.forEach((col: string, idx: number) => {
      obj[col] = row[idx];
    });
    return obj as T;
  });
}

/**
 * Execute a SELECT query and return objects
 */
export function executeQuery<T = any>(query: string, params: any[] = []): T[] {
  const db = getDatabase();
  const result = db.exec(query, params);
  return resultToObjects<T>(result);
}

/**
 * Execute an INSERT/UPDATE/DELETE query
 */
export function executeUpdate(query: string, params: any[] = []): void {
  const db = getDatabase();
  db.run(query, params);
  saveDatabase();
}

/**
 * Get the last inserted row ID
 */
export function getLastInsertId(): number {
  const db = getDatabase();
  const result = db.exec('SELECT last_insert_rowid() as id');
  return result[0].values[0][0] as number;
}

/**
 * Get the number of rows affected by the last query
 */
export function getChangesCount(): number {
  const db = getDatabase();
  const result = db.exec('SELECT changes() as changes');
  return result[0].values[0][0] as number;
}

/**
 * Check if a record exists
 */
export function recordExists(table: string, id: number): boolean {
  const query = `SELECT COUNT(*) as count FROM ${table} WHERE id = ?`;
  const result = executeQuery<{ count: number }>(query, [id]);
  return result.length > 0 && result[0].count > 0;
}
