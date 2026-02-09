# AI Expense Tracker - React Native App

A beautiful, modern React Native expense tracker that uses AI to parse natural language expense inputs.

## Features

✨ **AI-Powered Input**: Add expenses in plain English (e.g., "Spent 500 on groceries at BigBazaar")

📊 **Smart Categorization**: Automatically categorizes expenses into:
- 🍔 Food & Dining
- 🚗 Transport
- 🛒 Shopping
- 📺 Entertainment
- 📄 Bills & Utilities
- 💊 Health
- ✈️ Travel
- 📦 Other

💚 **Success Feedback**: Visual confirmation with parsed expense details

🔄 **Pull to Refresh**: Swipe down to reload expenses

🗑️ **Delete with Confirmation**: Safe deletion with confirmation dialog

⏱️ **Relative Time**: Shows "2 hours ago", "3 days ago" etc.

🎨 **Modern UI**: Clean, card-based design with subtle shadows

## Prerequisites

- Node.js (v14 or higher)
- React Native development environment
- Expo CLI (optional but recommended)
- Backend API running at `http://localhost:3000`

## Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Configure API URL**:

Edit `config.ts` to point to your backend:
```typescript
export const API_BASE_URL = 'http://localhost:3000';
```

For production or different environments, you can use environment variables:
```typescript
// Using expo-constants
import Constants from 'expo-constants';
export const API_BASE_URL = Constants.expoConfig?.extra?.apiUrl || 'http://localhost:3000';
```

3. **Start the app**:
```bash
npm start
# or
expo start
```

## Project Structure

```
.
├── App.tsx                             # Main app entry point
├── screens/
│   └── ExpenseTrackerScreen.tsx        # Main screen with business logic
├── components/
│   ├── index.ts                        # Component exports
│   ├── Header.tsx                      # App header with title
│   ├── ExpenseInput.tsx                # Input field with Add button
│   │   ├── TextInput
│   │   ├── AddButton
│   │   └── LoadingIndicator
│   ├── SuccessCard.tsx                 # Success feedback card
│   ├── ExpenseList.tsx                 # FlatList with pull-to-refresh
│   └── ExpenseItem.tsx                 # Individual expense item
│       ├── CategoryIcon (emoji + name)
│       ├── Amount
│       ├── Description
│       ├── TimeAgo
│       └── DeleteButton
├── api/                                 # API service layer
|       helpers/
│           ├── expense-api-error.ts
│           ├── fetch-with-timeout.ts
│           └── handle-response.ts
│       ├── add-expense.api.ts
│       ├── delete-expense.api.ts
│       ├── get-expense.api.ts
│       └── index.ts
├── types.ts                            # TypeScript interfaces
├── utils.ts                            # Utility functions
├── config.ts                           # Configuration
├── package.json                        # Dependencies
└── tsconfig.json                       # TypeScript config
```

## Component Hierarchy

```
App.tsx
└── ExpenseTrackerScreen
    ├── Header ("AI Expense Tracker" title)
    ├── ExpenseInput
    │   ├── TextInput
    │   ├── AddButton
    │   └── LoadingIndicator
    ├── SuccessCard (shown after adding)
    │   └── Parsed expense details
    └── ExpenseList
        ├── Pull-to-refresh
        └── ExpenseItem (multiple)
            ├── Category icon + name
            ├── Amount
            ├── Description
            ├── Time ago
            └── DeleteButton
```

## API Endpoints

The app expects the following backend endpoints:

### Add Expense
```
POST /api/expenses
Body: { "input": "Spent 500 on groceries at BigBazaar" }
Response: Expense object
```

### Get All Expenses
```
GET /api/expenses
Response: Array of Expense objects
```

### Delete Expense
```
DELETE /api/expenses/:id
Response: 204 No Content
```

## Type Definitions

```typescript
interface Expense {
  id: number;
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
  original_input: string;
  created_at: string;
}
```

## Component Details

### Header
- Displays app title and subtitle
- Clean, minimal design with bottom border

### ExpenseInput
- Multi-line text input for natural language
- Add button (disabled when empty or loading)
- Loading indicator during API call
- 200 character limit

### SuccessCard
- Auto-displays for 3 seconds after adding expense
- Green themed with left border accent
- Shows amount, category, merchant, description
- Animated appearance

### ExpenseList
- Pull-to-refresh functionality
- Empty state with friendly message
- Scrollable list of expenses
- Automatic sorting by date (newest first)

### ExpenseItem
- Card-based design with shadow
- Category emoji and name
- Amount in bold on the right
- Description and merchant info
- Relative time display
- Delete button with loading state

## Features Explained

### 1. Natural Language Input
Users can type expenses naturally:
- "Spent 500 on groceries at BigBazaar"
- "Paid 200 for uber"
- "Coffee for 150"

The backend AI parses this and extracts:
- Amount
- Category
- Description
- Merchant (if mentioned)

### 2. Success Card
After adding an expense, a green success card appears for 3 seconds showing:
- ✓ Confirmation
- Amount
- Category with emoji
- Merchant (if available)
- Description

### 3. Delete Functionality
- Tap delete button (🗑️)
- Confirmation dialog appears
- If confirmed, shows loading spinner
- On success, item is removed
- On error, shows error alert and item remains

### 4. Pull to Refresh
Swipe down on the list to reload all expenses from the server.

### 5. Error Handling
- Network errors: "Failed to connect. Please check your connection."
- Timeout errors: "Request timeout. Please try again."
- API errors: Shows specific error message from backend
- Invalid input: "Expense input cannot be empty"

## Customization

### Change Currency
Edit `utils.ts`:
```typescript
export function formatAmount(amount: number, currency: string = '$'): string {
  // Change '₹' to your currency symbol
}
```

### Add More Categories
Edit `utils.ts`:
```typescript
export const CATEGORY_EMOJIS: Record<string, string> = {
  'Food & Dining': '🍔',
  'Your New Category': '🎯', // Add here
  // ...
};
```

### Change API Timeout
Edit `config.ts`:
```typescript
export const API_TIMEOUT = 15000; // 15 seconds
```

### Customize Colors
Edit component styles:
```typescript
// In ExpenseInput.tsx
const styles = StyleSheet.create({
  addButton: {
    backgroundColor: '#4CAF50', // Change to your brand color
    // ...
  },
});
```

## Troubleshooting

### Cannot connect to backend
- Make sure backend is running at `http://localhost:3000`
- For Android emulator, use `http://10.0.2.2:3000` instead
- For iOS simulator, `localhost` should work
- For physical device, use your computer's IP address

### TypeScript errors
```bash
npm install --save-dev @types/react @types/react-native
```

### Network request failed
- Check that API_BASE_URL in `config.ts` is correct
- Verify backend is accessible from your device/emulator
- Check firewall settings

## Development

### Running on iOS
```bash
npm run ios
```

### Running on Android
```bash
npm run android
```

### Running on Web
```bash
npm run web
```

## Backend Example

Your backend should return expenses in this format:

```json
{
  "id": 1,
  "amount": 500,
  "currency": "₹",
  "category": "Food & Dining",
  "description": "Groceries",
  "merchant": "BigBazaar",
  "original_input": "Spent 500 on groceries at BigBazaar",
  "created_at": "2026-02-09T10:30:00.000Z"
}
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
