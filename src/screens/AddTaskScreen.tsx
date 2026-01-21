import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { supabase } from "../lib/supabase";

export default function AddTaskScreen({ navigation }: any) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!text.trim()) {
      Alert.alert("Task required", "Please enter a task description.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("tasks").insert({
      title: text,
      completed: false,
    });

    setLoading(false);

    if (error) {
      Alert.alert("Error", error.message);
      return;
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.header}>New Task</Text>

        <TouchableOpacity onPress={handleAdd} disabled={loading}>
          <MaterialIcons
            name="check"
            size={28}
            color={loading ? "#475569" : "#137fec"}
          />
        </TouchableOpacity>
      </View>

      {/* LABEL */}
      <Text style={styles.label}>TASK DESCRIPTION</Text>

      {/* INPUT */}
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="What needs to be done?"
        placeholderTextColor="#64748b"
        multiline
        style={styles.input}
      />

      {/* BUTTON */}
      <TouchableOpacity
        style={[styles.submit, loading && { opacity: 0.6 }]}
        onPress={handleAdd}
        disabled={loading}
      >
        <Text style={styles.submitText}>
          {loading ? "Adding..." : "Add Task"}
        </Text>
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
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  header: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  label: {
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#1a242f",
    borderRadius: 14,
    padding: 16,
    color: "#fff",
    minHeight: 160,
    textAlignVertical: "top",
    fontSize: 18,
  },
  submit: {
    marginTop: "auto",
    backgroundColor: "#137fec",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  submitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
