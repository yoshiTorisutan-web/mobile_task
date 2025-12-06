import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Keyboard,
} from 'react-native';

const COLORS = {
  primary: '#6C5CE7',
  background: '#1A1A2E',
  cardBg: '#16213E',
  success: '#00D2A0',
  danger: '#FF6B6B',
  warning: '#FFA502',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  border: '#2D3561',
};

interface TaskInputProps {
  onAddTask: (text: string, priority: 'low' | 'medium' | 'high') => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const handleAdd = () => {
    if (text.trim()) {
      onAddTask(text, priority);
      setText('');
      setPriority('medium');
      Keyboard.dismiss();
    }
  };

  const priorities = [
    { value: 'low' as const, label: '🟢 Basse', color: COLORS.success },
    { value: 'medium' as const, label: '🟡 Moyenne', color: COLORS.warning },
    { value: 'high' as const, label: '🔴 Haute', color: COLORS.danger },
  ];

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Ajouter une nouvelle tâche..."
        placeholderTextColor={COLORS.textSecondary}
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleAdd}
        returnKeyType="done"
      />

      <View style={styles.priorityContainer}>
        {priorities.map((p) => (
          <TouchableOpacity
            key={p.value}
            style={[
              styles.priorityButton,
              priority === p.value && {
                backgroundColor: p.color + '30',
                borderColor: p.color,
              },
            ]}
            onPress={() => setPriority(p.value)}
          >
            <Text
              style={[
                styles.priorityText,
                priority === p.value && { color: p.color },
              ]}
            >
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAdd}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>Ajouter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBg,
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  input: {
    backgroundColor: COLORS.background,
    color: COLORS.text,
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 15,
  },
  priorityContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  priorityText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});