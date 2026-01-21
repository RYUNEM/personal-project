import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useEffect, useState, useCallback } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import TaskItem from "../components/TaskItem";
import { Task } from "../types/Task";
import { supabase } from "../lib/supabase";

export default function HomeScreen({ navigation }: any) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔄 FETCH TASKS
  const fetchTasks = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setTasks(data);
    }

    setLoading(false);
  };

  // 🔁 RUN ON FIRST LOAD
  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔁 RUN WHEN SCREEN COMES BACK INTO FOCUS
  useFocusEffect(
    useCallback(() => {
      fetchTasks();
    }, [])
  );

  // ✅ TOGGLE COMPLETE (Supabase)
  const toggleTask = async (id: string, completed: boolean) => {
    await supabase
      .from("tasks")
      .update({ completed: !completed })
      .eq("id", id);

    fetchTasks();
  };

  // 🗑️ DELETE TASK (Supabase)
  const deleteTask = async (id: string) => {
    await supabase.from("tasks").delete().eq("id", id);
    fetchTasks();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ttrack</Text>

      {loading ? (
        <Text style={{ color: "#94a3b8" }}>Loading tasks...</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              title={item.title}
              completed={item.completed}
              onToggle={() => toggleTask(item.id, item.completed)}
              onDelete={() => deleteTask(item.id)}
            />
          )}
        />
      )}

      {/* ➕ ADD BUTTON */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddTask")}
      >
        <MaterialIcons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101922",
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 16,
  },
  addButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#137fec",
    justifyContent: "center",
    alignItems: "center",
  },
});
