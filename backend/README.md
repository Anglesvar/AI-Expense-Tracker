# Expense Tracker Backend - Structured Architecture 🏗️

A well-structured, production-ready expense tracker API built with **TypeScript**, **Express**, and **SQLite** (sql.js). Designed with separation of concerns using **services** and **routes** pattern.

## 🎯 Architecture

This project follows a **clean architecture** pattern with clear separation of concerns:

```
backend/
├── src/
│   ├── index.ts                        # Application entry point
│   ├── config/                         # Configuration files
│   │   └── config.ts                   # Environment config
│   ├── database/                       # Database layer
│   │   ├── connection.ts               # DB connection & initialization
│   |   ├── utils.ts                    # DB utility functions
│   │   └── dto/                        # Data Transfer Objects
│   │       ├── create-expense.dto.ts
│   │       ├── update-expense.dto.ts
│   │       └── index.ts
|   | 
│   ├── services/                       # Business logic layer
│   │   └── expense.service.ts
│   │   └── expense-parser.service.ts
│   ├── types/                          # Business logic layer
│   │   ├── expense.ts
│   │   ├── expense-filters.ts
│   │   ├── parsed-expense.ts
│   │   └── index.ts
│   ├── routes/                         # API routes layer
│   │   ├── index.ts                    # Routes aggregator
│   │   └── expenses.routes.ts          # Expense endpoints
│   ├── middleware/                     # Express middleware
│   │   ├── error.middleware.ts
│   │   └── validation.middleware.ts
│   └── utils/                          # Helper utilities
│       └── async-handler.ts
│       └── validate-and-normalize.ts
├── .env                                # Environment variables
├── .env.example                        # Example env file
├── package.json
└── tsconfig.json
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
```bash
# Copy example env file
cp .env.example .env

# Edit .env if needed (defaults are fine for development)
```

### 3. Run Development Server
```bash
npm run dev
```

Server will start on `http://localhost:3000`

## 📦 Project Structure Explained

### **config/** - Configuration Layer
- `config.ts`: Loads and validates environment variables
- Provides typed config object across the application

### **database/** - Data Access Layer
- `connection.ts`: Database initialization and connection management
- `types.ts`: TypeScript interfaces for database entities
- `utils.ts`: Helper functions for database operations

### **services/** - Business Logic Layer
- Contains all business logic
- `expense.service.ts`: All expense-related operations
- Services are independent of HTTP layer (can be reused)
- Easy to test in isolation

### **routes/** - HTTP/API Layer
- Defines HTTP endpoints
- Handles request/response
- Delegates logic to services
- `expense.routes.ts`: CRUD endpoints for expenses
- `stats.routes.ts`: Analytics endpoints

### **middleware/** - Cross-cutting Concerns
- `error.middleware.ts`: Global error handling
- `validation.middleware.ts`: Request validation

### **utils/** - Helper Functions
- `asyncHandler.ts`: Wraps async routes for error handling

## 🔌 API Endpoints

### Health Check
```
GET /health
```

### Expenses

#### Get All Expenses
```
GET /api/expenses
```

Query parameters:
- `category`: Filter by category
- `currency`: Filter by currency
- `merchant`: Filter by merchant (partial match)
- `minAmount`: Minimum amount
- `maxAmount`: Maximum amount
- `startDate`: Start date (YYYY-MM-DD)
- `endDate`: End date (YYYY-MM-DD)

Example:
```bash
curl "http://localhost:3000/api/expenses?category=Food&minAmount=100"
```

#### Get Single Expense
```
GET /api/expenses/:id
```

#### Create Expense
```
POST /api/expenses
Content-Type: application/json

{
  "amount": 500,
  "currency": "INR",
  "category": "Food",
  "description": "Lunch",
  "merchant": "Restaurant",
  "original_input": "Spent 500 on lunch"
}
```

Required fields:
- `amount` (number)
- `category` (string)
- `description` (string)
- `original_input` (string)

Optional fields:
- `currency` (string, default: "INR")
- `merchant` (string)

#### Update Expense
```
PUT /api/expenses/:id
Content-Type: application/json

{
  "amount": 600,
  "description": "Updated description"
}
```

#### Delete Expense
```
DELETE /api/expenses/:id
```


Returns expenses grouped by category with totals and counts.

## 🛠️ Development

### Available Scripts

```bash
# Development with hot reload
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Clean install
npm run clean
npm install
```

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3000
NODE_ENV=development
DB_PATH=./expenses.db
CORS_ORIGIN=*
API_PREFIX=/api
```

### Adding New Features

#### 1. Add a New Service Method

```typescript
// src/services/expense.service.ts
async getExpensesByMerchant(merchant: string): Promise<Expense[]> {
  const query = 'SELECT * FROM expenses WHERE merchant = ? ORDER BY created_at DESC';
  return executeQuery<Expense>(query, [merchant]);
}
```

#### 2. Add a New Route

```typescript
// src/routes/expense.routes.ts
router.get('/merchant/:merchant', asyncHandler(async (req, res) => {
  const { merchant } = req.params;
  const expenses = await expenseService.getExpensesByMerchant(merchant);
  
  res.json({
    success: true,
    data: expenses
  });
}));
```

#### 3. Add Middleware

```typescript
// src/middleware/auth.middleware.ts
export const authMiddleware = (req, res, next) => {
  // Your auth logic
  next();
};

// Use in routes
router.get('/protected', authMiddleware, asyncHandler(async (req, res) => {
  // Protected route
}));
```

## 🧪 Testing

### Manual Testing with cURL

```bash
# Create expense
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 500,
    "category": "Food",
    "description": "Lunch",
    "original_input": "Spent 500"
  }'

# Get all expenses
curl http://localhost:3000/api/expenses

# Get by category
curl http://localhost:3000/api/expenses/category/Food

# Get stats
curl http://localhost:3000/api/stats

# Search
curl http://localhost:3000/api/expenses/search/lunch

# Update
curl -X PUT http://localhost:3000/api/expenses/1 \
  -H "Content-Type: application/json" \
  -d '{"amount": 600}'

# Delete
curl -X DELETE http://localhost:3000/api/expenses/1
```

## 🏗️ Design Patterns Used

### 1. Service Layer Pattern
- Business logic separated from HTTP layer
- Services are reusable and testable
- Single responsibility principle

### 2. Repository Pattern (in services)
- Data access logic encapsulated in services
- Easy to swap databases

### 3. Middleware Pattern
- Cross-cutting concerns (validation, error handling)
- Composable and reusable

### 4. Error Handling Pattern
- Centralized error handling
- Custom AppError class
- Async error wrapper

### 5. Dependency Injection (lightweight)
- Services exported as singletons
- Easy to mock for testing

## 📊 Database Schema

### Expenses Table

| Column         | Type    | Description                     |
|----------------|---------|--------------------------------|
| id             | INTEGER | Auto-increment primary key     |
| amount         | REAL    | Expense amount                 |
| currency       | TEXT    | Currency code (default: 'INR') |
| category       | TEXT    | Expense category               |
| description    | TEXT    | Expense description            |
| merchant       | TEXT    | Merchant name (nullable)       |
| original_input | TEXT    | Original user input            |
| created_at     | TEXT    | Creation timestamp             |
| updated_at     | TEXT    | Last update timestamp          |

**Indexes:**
- `idx_category` on `category` (for faster category queries)
- `idx_created_at` on `created_at` (for date range queries)

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
```

### Set Production Environment

```bash
# .env
NODE_ENV=production
PORT=3000
DB_PATH=/var/lib/expenses/expenses.db
CORS_ORIGIN=https://yourdomain.com
```

### Run Production

```bash
npm start
```

### Using PM2 (Recommended)

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start dist/index.js --name expense-api

# Save PM2 config
pm2 save

# Setup auto-restart on reboot
pm2 startup
```

## 🔒 Security Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **CORS**: Configure allowed origins in production
3. **Input Validation**: All inputs are validated
4. **Error Handling**: Sensitive errors are not exposed to clients
5. **SQL Injection**: Using parameterized queries

## 🎓 Why This Structure?

### Benefits:

1. **Separation of Concerns**: Each layer has a single responsibility
2. **Testability**: Services can be tested independently
3. **Maintainability**: Easy to find and modify code
4. **Scalability**: Easy to add new features
5. **Reusability**: Services can be used in different contexts
6. **Type Safety**: Full TypeScript coverage

### When to Use This Structure:

✅ **Use this structure when:**
- Building medium to large applications
- Working in a team
- Need to maintain the code long-term
- Want to add features easily

❌ **Might be overkill for:**
- Quick prototypes
- Very simple APIs (< 5 endpoints)
- Learning projects

## 📝 Code Examples

### Using the Service

```typescript
import { expenseService } from './services/expense.service.js';

// Create
const expense = await expenseService.create({
  amount: 500,
  category: 'Food',
  description: 'Lunch',
  original_input: 'Spent 500'
});

// Read
const all = await expenseService.findAll();
const one = await expenseService.findById(1);
const filtered = await expenseService.findAll({ category: 'Food' });

// Update
const updated = await expenseService.update(1, { amount: 600 });

// Delete
const deleted = await expenseService.delete(1);

// Stats
const stats = await expenseService.getStats();
const total = await expenseService.getTotalByCurrency('INR');
```

## 🤝 Contributing

1. Follow the existing structure
2. Add services for business logic
3. Add routes for HTTP endpoints
4. Add middleware for cross-cutting concerns
5. Keep types in `database/types.ts`
6. Document your changes

## 📄 License

ISC

---

**Happy coding!** 🚀 This structure will scale with your application!
