import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { updateContact } from "../firebase/firestore/contactsCRUD";

export default function Update() {
  const router = useRouter();
  const { id, title, description, category, status } = useLocalSearchParams();

  const [newTitle, setNewTitle] = useState(title || "");
  const [newDescription, setNewDescription] = useState(description || "");
  const [newCategory, setNewCategory] = useState(category || "");
  const [newStatus, setNewStatus] = useState(status || "U toku");

  const handleUpdate = async () => {
    if (!newTitle || !newDescription || !newCategory || !newStatus) {
      Alert.alert("Greška", "Popuni sva polja.");
      return;
    }

    try {
      await updateContact(id, {
        title: newTitle,
        description: newDescription,
        category: newCategory,
        status: newStatus,
      });

      router.back();
    } catch (error) {
      Alert.alert("Greška", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Izmeni zadatak</Text>

      <TextInput
        style={styles.input}
        value={newTitle}
        onChangeText={setNewTitle}
        placeholder="Naziv zadatka"
      />

      <TextInput
        style={styles.input}
        value={newDescription}
        onChangeText={setNewDescription}
        placeholder="Opis zadatka"
      />

      <TextInput
        style={styles.input}
        value={newCategory}
        onChangeText={setNewCategory}
        placeholder="Kategorija"
      />

      <TextInput
        style={styles.input}
        value={newStatus}
        onChangeText={setNewStatus}
        placeholder="Status"
      />

      <Button title="Sačuvaj izmene" onPress={handleUpdate} />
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
});