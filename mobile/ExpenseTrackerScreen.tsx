import React, { useState, useEffect } from 'react';
import { View, Alert, StyleSheet } from 'react-native';
import { Expense } from './types';
import { Header } from './components/Header';
import { SuccessCard } from './components/SuccessCard';
import { ExpenseAPIError } from './api/helpers/expense-api-error';
import { getExpenses, addExpense, deleteExpense } from './api';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseInput } from './components/ExpenseInput';


export function ExpenseTrackerScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [successExpense, setSuccessExpense] = useState<Expense | null>(null);
  const [deletingIds, setDeletingIds] = useState<Set<number>>(new Set());

  // Fetch expenses on mount
  useEffect(() => {
    loadExpenses();
  }, []);

  // Auto-hide success card after 3 seconds
  useEffect(() => {
    if (successExpense) {
      const timer = setTimeout(() => {
        setSuccessExpense(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successExpense]);

  const loadExpenses = async () => {
    try {
      const data = await getExpenses();
      
      setExpenses(data.sort((primary: Expense, secondary: Expense) => 
        new Date(secondary.created_at).getTime() - new Date(primary.created_at).getTime()
      ));
    } catch (error) {
      if (error instanceof ExpenseAPIError) {
        console.log('Error fetching expenses:', error);
        Alert.alert('Error', error.message);
      } else {
        Alert.alert('Error', 'Failed to load expenses');
      }
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadExpenses();
    setIsRefreshing(false);
  };

  const handleAddExpense = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setSuccessExpense(null);

    try {
      const newExpense = await addExpense(inputText);
      setExpenses(prev => [newExpense, ...prev]);
      setSuccessExpense(newExpense);
      setInputText('');
    } catch (error) {
      if (error instanceof ExpenseAPIError) {
        Alert.alert('Error', error.message);
      } else {
        Alert.alert('Error', 'Failed to add expense');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteExpense = (expense: Expense) => {
    Alert.alert(
      'Delete Expense',
      'Delete this expense?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setDeletingIds(prev => new Set(prev).add(expense.id));

            try {
              await deleteExpense(expense.id);
              setExpenses(prev => prev.filter(e => e.id !== expense.id));
            } catch (error) {
              setDeletingIds(prev => {
                const newSet = new Set(prev);
                newSet.delete(expense.id);
                return newSet;
              });

              if (error instanceof ExpenseAPIError) {
                Alert.alert('Error', error.message);
              } else {
                Alert.alert('Error', 'Failed to delete expense');
              }
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header />
      
      <ExpenseInput
        value={inputText}
        onChangeText={setInputText}
        onAdd={handleAddExpense}
        isLoading={isLoading}
      />

      {successExpense && <SuccessCard expense={successExpense} />}

      <ExpenseList
        expenses={expenses}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        onDeleteExpense={handleDeleteExpense}
        deletingIds={deletingIds}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
