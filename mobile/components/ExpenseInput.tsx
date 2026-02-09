import { View, TextInput, TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';

interface ExpenseInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onAdd: () => void;
  isLoading: boolean;
}

export function ExpenseInput({ value, onChangeText, onAdd, isLoading }: ExpenseInputProps) {
  const isDisabled = !value.trim() || isLoading;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="e.g., Spent 500 on groceries at BigBazaar"
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        editable={!isLoading}
        multiline
        maxLength={200}
      />
      <AddButton onPress={onAdd} isDisabled={isDisabled} isLoading={isLoading} />
    </View>
  );
}

interface AddButtonProps {
  onPress: () => void;
  isDisabled: boolean;
  isLoading: boolean;
}

function AddButton({ onPress, isDisabled, isLoading }: AddButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.addButton, isDisabled && styles.addButtonDisabled]}
      onPress={onPress}
      disabled={isDisabled}
    >
      {isLoading ? (
        <LoadingIndicator />
      ) : (
        <Text style={styles.addButtonText}>Add</Text>
      )}
    </TouchableOpacity>
  );
}

function LoadingIndicator() {
  return <ActivityIndicator color="#fff" />;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    flexDirection: 'row',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    minHeight: 44,
    maxHeight: 100,
  },
  addButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 70,
  },
  addButtonDisabled: {
    backgroundColor: '#ccc',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
