import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Expense } from '../types';
import { formatAmount, getCategoryEmoji } from '../utils';

interface SuccessCardProps {
  expense: Expense;
}

export function SuccessCard({ expense }: SuccessCardProps) {
  return (
    <View style={styles.successCard}>
      <Text style={styles.successTitle}>✓ Expense Added</Text>
      <View style={styles.successDetails}>
        <Text style={styles.successAmount}>
          {formatAmount(expense.amount, expense.currency)}
        </Text>
        <Text style={styles.successCategory}>
          {getCategoryEmoji(expense.category)} {expense.category}
        </Text>
        {expense.merchant && (
          <Text style={styles.successMerchant}>at {expense.merchant}</Text>
        )}
        <Text style={styles.successDescription}>{expense.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  successCard: {
    backgroundColor: '#E8F5E9',
    margin: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  successTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 8,
  },
  successDetails: {
    gap: 4,
  },
  successAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  successCategory: {
    fontSize: 15,
    color: '#2E7D32',
    marginTop: 4,
  },
  successMerchant: {
    fontSize: 14,
    color: '#388E3C',
  },
  successDescription: {
    fontSize: 14,
    color: '#558B2F',
    marginTop: 4,
  },
});
