import React from "react";
import { View, Text, StyleSheet } from "react-native";

const COLORS = {
  textSecondary: "#A0A0A0",
};

interface StatsCardProps {
  label: string;
  value: number;
  color: string;
}

export function StatsCard({ label, value, color }: StatsCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: color + "15" }]}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5,
  },
  value: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 5,
  },
  label: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
