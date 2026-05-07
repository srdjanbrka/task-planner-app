import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

export default function Total() {
  const contacts = useSelector((state) => state.contacts.contacts);

  const tasks = contacts.filter((task) => task.title);

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Završeno"
  ).length;

  const activeTasks = tasks.filter(
    (task) => task.status !== "Završeno"
  ).length;

  const highPriority = tasks.filter(
    (task) => task.priority === "Jako bitno"
  ).length;

  const mediumPriority = tasks.filter(
    (task) => task.priority === "Srednje bitno"
  ).length;

  const lowPriority = tasks.filter(
    (task) =>
      task.priority === "Manje bitno" ||
      task.priority === "Najmanje bitno"
  ).length;

  const successRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Statistika zadataka</Text>

      <View style={styles.card}>
        <Text style={styles.text}>
          📋 Ukupno zadataka: {totalTasks}
        </Text>

        <Text style={styles.text}>
          ✅ Završeni zadaci: {completedTasks}
        </Text>

        <Text style={styles.text}>
          🟡 Aktivni zadaci: {activeTasks}
        </Text>

        <Text style={styles.text}>
          📈 Uspešnost: {successRate}%
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.subHeader}>
          Prioritet zadataka
        </Text>

        <Text style={styles.text}>
          🔴 Jako bitno: {highPriority}
        </Text>

        <Text style={styles.text}>
          🟡 Srednje bitno: {mediumPriority}
        </Text>

        <Text style={styles.text}>
          🟢 Manje bitno: {lowPriority}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  subHeader: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },

  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});