import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import Contact from "../../components/Contact";
import { auth } from "../../firebase/config";

import { useDispatch, useSelector } from "react-redux";
import { startContactsListener } from "../../store/contactsSlice";

export default function Home() {
  const router = useRouter();
  const currentUser = auth.currentUser;
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();
  const contacts = useSelector((state) => state.contacts.contacts);

  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = dispatch(startContactsListener());

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [currentUser]);

  const tasks = contacts.filter((task) => task.title);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "Završeno").length;
  const activeTasks = tasks.filter((task) => task.status !== "Završeno").length;
  const successRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const highPriorityTasks = tasks.filter((task) => task.priority === "Jako bitno");
  const mediumPriorityTasks = tasks.filter((task) => task.priority === "Srednje bitno");
  const lowPriorityTasks = tasks.filter(
    (task) =>
      task.priority === "Manje bitno" ||
      task.priority === "Najmanje bitno"
  );

  const highDone = highPriorityTasks.filter((task) => task.status === "Završeno").length;
  const highActive = highPriorityTasks.filter((task) => task.status !== "Završeno").length;

  const mediumDone = mediumPriorityTasks.filter((task) => task.status === "Završeno").length;
  const mediumActive = mediumPriorityTasks.filter((task) => task.status !== "Završeno").length;

  const lowDone = lowPriorityTasks.filter((task) => task.status === "Završeno").length;
  const lowActive = lowPriorityTasks.filter((task) => task.status !== "Završeno").length;

  const filteredTasks = tasks.filter(
    (task) =>
      task.title?.toLowerCase().includes(search.toLowerCase()) ||
      task.description?.toLowerCase().includes(search.toLowerCase()) ||
      task.category?.toLowerCase().includes(search.toLowerCase()) ||
      task.priority?.toLowerCase().includes(search.toLowerCase()) ||
      task.dueDate?.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      console.log("Logout error:", error.message);
    }
  };

  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Nisi ulogovan.</Text>

        <Button
          title="Idi na login"
          onPress={() => router.push("/login")}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>
        Dobrodošao, {currentUser.email}!
      </Text>

      <Button title="Logout" onPress={handleLogout} />

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Praćenje uspešnosti</Text>

        <View style={styles.statsRow}>
          <Text>Ukupno zadataka:</Text>
          <Text style={styles.statsValue}>{totalTasks}</Text>
        </View>

        <View style={styles.statsRow}>
          <Text>✅ Završeno:</Text>
          <Text style={styles.statsValue}>{completedTasks}</Text>
        </View>

        <View style={styles.statsRow}>
          <Text>🟡 U toku:</Text>
          <Text style={styles.statsValue}>{activeTasks}</Text>
        </View>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${successRate}%` },
            ]}
          />
        </View>

        <Text style={styles.successText}>
          Uspešnost: {successRate}%
        </Text>
      </View>

      <View style={styles.priorityCard}>
        <Text style={styles.statsTitle}>Prioritet obaveza</Text>

        <View style={styles.statsRow}>
          <Text>🔴 Jako bitno:</Text>
          <Text style={styles.statsValue}>
            ✅ {highDone} | ⬜ {highActive}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <Text>🟡 Srednje bitno:</Text>
          <Text style={styles.statsValue}>
            ✅ {mediumDone} | ⬜ {mediumActive}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <Text>🟢 Manje bitno:</Text>
          <Text style={styles.statsValue}>
            ✅ {lowDone} | ⬜ {lowActive}
          </Text>
        </View>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Pretraži po nazivu, opisu, kategoriji, prioritetu ili datumu"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Contact
            id={item.id}
            title={item.title}
            description={item.description}
            category={item.category}
            status={item.status}
            priority={item.priority}
            dueDate={item.dueDate}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  welcome: {
    fontSize: 18,
    marginBottom: 15,
  },

  message: {
    fontSize: 18,
    marginBottom: 15,
  },

  statsCard: {
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 15,
    marginVertical: 15,
  },

  priorityCard: {
    backgroundColor: "#fff3cd",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },

  statsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  statsValue: {
    fontWeight: "bold",
  },

  progressBar: {
    height: 12,
    backgroundColor: "#ddd",
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 10,
  },

  progressFill: {
    height: "100%",
    backgroundColor: "green",
  },

  successText: {
    marginTop: 8,
    fontWeight: "bold",
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 40,
    marginVertical: 10,
  },
});