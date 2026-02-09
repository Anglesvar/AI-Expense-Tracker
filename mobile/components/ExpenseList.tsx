import React from 'react';
import { FlatList, View, Text, RefreshControl, StyleSheet } from 'react-native';
import { Expense } from '../types';
import { ExpenseItem } from './ExpenseItem';

interface ExpenseListProps {
  expenses: Expense[];
  onRefresh: () => void;
  isRefreshing: boolean;
  onDeleteExpense: (expense: Expense) => void;
  deletingIds: Set<number>;
}

export function ExpenseList({
  expenses,
  onRefresh,
  isRefreshing,
  onDeleteExpense,
  deletingIds,
}: ExpenseListProps) {
  return (
    <FlatList
      data={expenses}
      keyExtractor={(item, index) => {
        if (item && typeof item.id !== 'undefined') {
          return item.id.toString();
        }
        return `expense-${index}`;  // Fallback
      }}
      renderItem={({ item }) => (
        <ExpenseItem
          expense={item}
          onDelete={onDeleteExpense}
          isDeleting={deletingIds.has(item.id)}
        />
      )}
      contentContainerStyle={[
        styles.listContainer,
        expenses.length === 0 && styles.emptyListContainer,
      ]}
      ListEmptyComponent={<EmptyState />}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          colors={['#4CAF50']}
        />
      }
    />
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateEmoji}>📝</Text>
      <Text style={styles.emptyStateText}>No expenses yet.</Text>
      <Text style={styles.emptyStateSubtext}>Add your first one!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: 16,
    paddingTop: 8,
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});
