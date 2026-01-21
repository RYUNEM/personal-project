import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type Props = {
  title: string;
  completed?: boolean;
  onToggle: () => void;
  onDelete: () => void;
};

export default function TaskItem({
  title,
  completed = false,
  onToggle,
  onDelete,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <TouchableOpacity
          style={[styles.checkbox, completed && styles.checked]}
          onPress={onToggle}
        />

        <Text style={[styles.text, completed && styles.completed]}>
          {title}
        </Text>
      </View>

      <TouchableOpacity onPress={onDelete}>
        <MaterialIcons name="delete" size={24} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1a242f",
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#475569",
  },
  checked: {
    backgroundColor: "#137fec",
    borderColor: "#137fec",
  },
  text: {
    color: "#fff",
    fontSize: 16,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#64748b",
  },
});
