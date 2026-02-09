import express, { Request, Response } from 'express';
import cors from 'cors';
import { config } from './config/config.js';
import { initializeDatabase, closeDatabase } from './database/connection.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js';

const app = express();

/**
 * Middleware
 */
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Request logging in development
 */
if (config.isDevelopment) {
  app.use((req, _, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

/**
 * Health check endpoint
 */
app.get('/health', async (_: Request, res: Response) => {
  try {
    const { expenseService } = await import('./services/expense.service.js');
  
    const { expenseParser } = await import('./services/expense-parser.service.js');

    expenseParser.parseExpense("Netflix 649");

    const stats = await expenseService.getStats();
    
    res.json({
      status: 'ok',
      environment: config.nodeEnv,
      database: 'connected',
      stats
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      database: 'disconnected',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * API routes
 */
app.use(config.apiPrefix, routes);

/**
 * Error handlers (must be last)
 */
app.use(notFoundHandler);
app.use(errorHandler);

/**
 * Start server
 */
async function startServer() {
  try {
    // Initialize database
    await initializeDatabase(config.dbPath);
    console.log('✓ Database initialized');

    // Start listening
    app.listen(config.port, () => {
      console.log('');
      console.log('═══════════════════════════════════════════');
      console.log(`  🚀 Server running in ${config.nodeEnv} mode`);
      console.log(`  📡 Listening on port ${config.port}`);
      console.log(`  🔗 http://localhost:${config.port}`);
      console.log(`  💚 Health: http://localhost:${config.port}/health`);
      console.log(`  📊 API: http://localhost:${config.port}${config.apiPrefix}`);
      console.log('═══════════════════════════════════════════');
      console.log('');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

/**
 * Graceful shutdown
 */
const shutdown = () => {
  console.log('\n\nShutting down gracefully...');
  closeDatabase();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

/**
 * Start the application
 */
startServer();
