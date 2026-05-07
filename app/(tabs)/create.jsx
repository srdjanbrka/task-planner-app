import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { useDispatch, useSelector } from "react-redux";
import { startCategoriesListener } from "../../store/categoriesSlice";
import { addContact } from "../../store/contactsSlice";

export default function Create() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");

  const dispatch = useDispatch();
  const router = useRouter();

  const categories = useSelector((state) => state.categories.categories);

  useEffect(() => {
    const unsubscribe = dispatch(startCategoriesListener());

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const handleSubmit = async () => {
    if (!title || !description || !dueDate || !category || !priority) {
      Alert.alert("Greška", "Popuni sva polja, datum, kategoriju i prioritet.");
      return;
    }

    const taskData = {
      title,
      description,
      dueDate,
      category,
      priority,
      status: "U toku",
    };

    await dispatch(addContact(taskData));

    setTitle("");
    setDescription("");
    setDueDate("");
    setCategory("");
    setPriority("");

    router.push("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dodaj zadatak</Text>

      <TextInput
        style={styles.input}
        placeholder="Naziv zadatka"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Opis zadatka"
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        style={styles.input}
        placeholder="Datum roka (YYYY-MM-DD)"
        value={dueDate}
        onChangeText={setDueDate}
      />

      <Text style={styles.label}>Izaberi kategoriju:</Text>

      <View style={styles.categoryBox}>
        {categories.length === 0 ? (
          <Text style={styles.empty}>Nema kategorija. Dodaj ih u tabu Kategorije.</Text>
        ) : (
          categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.categoryButton,
                category === item.name && styles.selectedCategory,
              ]}
              onPress={() => setCategory(item.name)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item.name && styles.selectedCategoryText,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))
        )}
      </View>

      <Text style={styles.label}>Izaberi prioritet:</Text>

      <View style={styles.priorityBox}>
        {["Jako bitno", "Srednje bitno", "Manje bitno"].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.priorityButton,
              priority === item && styles.selectedPriority,
            ]}
            onPress={() => setPriority(item)}
          >
            <Text
              style={[
                styles.priorityText,
                priority === item && styles.selectedPriorityText,
              ]}
            >
              {item === "Jako bitno" ? "🔴 " : item === "Srednje bitno" ? "🟡 " : "🟢 "}
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button title="Sačuvaj zadatak" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  categoryBox: {
    marginBottom: 15,
  },
  categoryButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedCategory: {
    backgroundColor: "#2196f3",
    borderColor: "#2196f3",
  },
  categoryText: {
    color: "#333",
  },
  selectedCategoryText: {
    color: "white",
    fontWeight: "bold",
  },
  priorityBox: {
    marginBottom: 15,
  },
  priorityButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedPriority: {
    backgroundColor: "#333",
    borderColor: "#333",
  },
  priorityText: {
    color: "#333",
  },
  selectedPriorityText: {
    color: "white",
    fontWeight: "bold",
  },
  empty: {
    color: "#777",
    marginBottom: 10,
  },
});