import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@taskmaster_tasks";

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: string;
}

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger les tâches au démarrage
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const tasksJson = await AsyncStorage.getItem(STORAGE_KEY);
        const loadedTasks: Task[] = tasksJson ? JSON.parse(tasksJson) : [];

        if (loadedTasks.length === 0) {
          // Tâches par défaut
          const defaultTasks: Task[] = [
            {
              id: "1",
              text: "Bienvenue sur TaskMaster ! 👋",
              completed: false,
              priority: "high",
              createdAt: new Date().toISOString(),
            },
            {
              id: "2",
              text: "Appuyez pour marquer comme terminée",
              completed: false,
              priority: "medium",
              createdAt: new Date().toISOString(),
            },
          ];
          setTasks(defaultTasks);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTasks));
        } else {
          setTasks(loadedTasks);
        }
      } catch (error) {
        console.error("Erreur lors du chargement:", error);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // Sauvegarder à chaque modification
  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, loading]);

  const addTask = (
    text: string,
    priority: "low" | "medium" | "high" = "medium"
  ) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const deleteCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const stats = {
    total: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return {
    tasks,
    loading,
    addTask,
    toggleTask,
    deleteTask,
    deleteCompleted,
    stats,
  };
};
