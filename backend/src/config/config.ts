import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  // Server
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Database
  dbPath: process.env.DB_PATH || './expenses.db',
  
  // CORS
  corsOrigin: process.env.CORS_ORIGIN || '*',
  
  // API
  apiPrefix: process.env.API_PREFIX || '/api',
  openAPIKey: process.env.OPENAI_API_KEY || '',
  
  // Helpers
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
} as const;

export default config;
