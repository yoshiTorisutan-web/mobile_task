import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const COLORS = {
  primary: '#6C5CE7',
  cardBg: '#16213E',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  border: '#2D3561',
};

interface FilterTabsProps {
  currentFilter: 'all' | 'active' | 'completed';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
}

export function FilterTabs({ currentFilter, onFilterChange, stats }: FilterTabsProps) {
  const filters = [
    { value: 'all' as const, label: 'Toutes', count: stats.total },
    { value: 'active' as const, label: 'Actives', count: stats.active },
    { value: 'completed' as const, label: 'Terminées', count: stats.completed },
  ];

  return (
    <View style={styles.container}>
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter.value}
          style={[
            styles.tab,
            currentFilter === filter.value && styles.tabActive,
          ]}
          onPress={() => onFilterChange(filter.value)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              currentFilter === filter.value && styles.tabTextActive,
            ]}
          >
            {filter.label}
          </Text>
          <View
            style={[
              styles.badge,
              currentFilter === filter.value && styles.badgeActive,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                currentFilter === filter.value && styles.badgeTextActive,
              ]}
            >
              {filter.count}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: 15,
    padding: 5,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
    gap: 8,
  },
  tabActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: COLORS.text,
  },
  badge: {
    backgroundColor: COLORS.border,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 24,
    alignItems: 'center',
  },
  badgeActive: {
    backgroundColor: COLORS.text + '30',
  },
  badgeText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  badgeTextActive: {
    color: COLORS.text,
  },
});