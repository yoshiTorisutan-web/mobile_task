import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Platform,
  StatusBar,
} from "react-native";
import { useTasks } from "../../hooks/use-tasks";
import { StatsCard } from "../../components/ui/stats-card";
import { TaskInput } from "../../components/ui/task-input";
import { FilterTabs } from "../../components/ui/filter-tabs";
import { TaskItem } from "../../components/ui/task-item";

const COLORS = {
  primary: "#6C5CE7",
  secondary: "#A29BFE",
  background: "#1A1A2E",
  cardBg: "#16213E",
  success: "#00D2A0",
  danger: "#FF6B6B",
  warning: "#FFA502",
  text: "#FFFFFF",
  textSecondary: "#A0A0A0",
  border: "#2D3561",
};

export default function HomeScreen() {
  const {
    tasks,
    loading,
    addTask,
    toggleTask,
    deleteTask,
    deleteCompleted,
    stats,
  } = useTasks();

  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const handleClearCompleted = () => {
    if (stats.completed === 0) {
      Alert.alert("Info", "Aucune tâche terminée à supprimer");
      return;
    }

    Alert.alert(
      "Supprimer les tâches terminées",
      `Supprimer ${stats.completed} tâche(s) terminée(s) ?`,
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: deleteCompleted,
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Chargement...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>TaskMaster</Text>
            <Text style={styles.subtitle}>Organisez votre journée</Text>
          </View>
          {stats.completed > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClearCompleted}
            >
              <Text style={styles.clearButtonText}>🗑️ Nettoyer</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.statsContainer}>
          <StatsCard label="Total" value={stats.total} color={COLORS.primary} />
          <StatsCard
            label="Actives"
            value={stats.active}
            color={COLORS.warning}
          />
          <StatsCard
            label="Terminées"
            value={stats.completed}
            color={COLORS.success}
          />
        </View>

        <View style={styles.content}>
          <TaskInput onAddTask={addTask} />

          <FilterTabs
            currentFilter={filter}
            onFilterChange={setFilter}
            stats={stats}
          />

          <FlatList
            data={filteredTasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            )}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>📋</Text>
                <Text style={styles.emptyText}>
                  {filter === "active" && "Aucune tâche active"}
                  {filter === "completed" && "Aucune tâche terminée"}
                  {filter === "all" && "Ajoutez votre première tâche !"}
                </Text>
              </View>
            }
            showsVerticalScrollIndicator={false}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  safeArea: {
    width: "100%",
    maxWidth: 600,
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: COLORS.text,
    fontSize: 18,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  clearButton: {
    backgroundColor: COLORS.danger + "20",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  clearButtonText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: "600",
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 15,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
});
