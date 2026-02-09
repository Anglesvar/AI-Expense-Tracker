import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Expense } from '../types';
import { getCategoryEmoji, formatAmount, getRelativeTime } from '../utils';

interface ExpenseItemProps {
  expense: Expense;
  onDelete: (expense: Expense) => void;
  isDeleting: boolean;
}

export function ExpenseItem({ expense, onDelete, isDeleting }: ExpenseItemProps) {
  return (
    <View style={styles.expenseItem}>
      <View style={styles.expenseLeft}>
        <CategoryIcon category={expense.category} />
        <Description text={expense.description} />
        {expense.merchant && <Merchant name={expense.merchant} />}
        <TimeAgo date={expense.created_at} />
      </View>
      <View style={styles.expenseRight}>
        <Amount amount={expense.amount} currency={expense.currency} />
        <DeleteButton onDelete={() => onDelete(expense)} isDeleting={isDeleting} />
      </View>
    </View>
  );
}

interface CategoryIconProps {
  category: string;
}

function CategoryIcon({ category }: CategoryIconProps) {
  return (
    <View style={styles.categoryContainer}>
      <Text style={styles.categoryEmoji}>{getCategoryEmoji(category)}</Text>
      <Text style={styles.categoryName}>{category}</Text>
    </View>
  );
}

interface DescriptionProps {
  text: string;
}

function Description({ text }: DescriptionProps) {
  return <Text style={styles.description}>{text}</Text>;
}

interface MerchantProps {
  name: string;
}

function Merchant({ name }: MerchantProps) {
  return <Text style={styles.merchant}>at {name}</Text>;
}

interface TimeAgoProps {
  date: string;
}

function TimeAgo({ date }: TimeAgoProps) {
  return <Text style={styles.timeAgo}>{getRelativeTime(date)}</Text>;
}

interface AmountProps {
  amount: number;
  currency: string;
}

function Amount({ amount, currency }: AmountProps) {
  return <Text style={styles.amount}>{formatAmount(amount, currency)}</Text>;
}

interface DeleteButtonProps {
  onDelete: () => void;
  isDeleting: boolean;
}

function DeleteButton({ onDelete, isDeleting }: DeleteButtonProps) {
  return (
    <TouchableOpacity
      style={styles.deleteButton}
      onPress={onDelete}
      disabled={isDeleting}
    >
      {isDeleting ? (
        <ActivityIndicator size="small" color="#f44336" />
      ) : (
        <Text style={styles.deleteIcon}>🗑️</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  expenseItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  expenseLeft: {
    flex: 1,
    gap: 4,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  categoryEmoji: {
    fontSize: 20,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#444',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  merchant: {
    fontSize: 13,
    color: '#888',
    fontStyle: 'italic',
  },
  timeAgo: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  expenseRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginLeft: 12,
  },
  amount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  deleteButton: {
    padding: 8,
    marginTop: 8,
  },
  deleteIcon: {
    fontSize: 18,
  },
});
