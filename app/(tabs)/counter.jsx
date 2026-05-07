import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useDispatch, useSelector } from "react-redux";

import {
  addCategory,
  startCategoriesListener,
} from "../../store/categoriesSlice";

export default function Categories() {
  const [newCategory, setNewCategory] = useState("");

  const dispatch = useDispatch();

  const categories = useSelector(
    (state) => state.categories.categories
  );

  useEffect(() => {
    const unsubscribe = dispatch(startCategoriesListener());

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const handleAddCategory = async () => {
    if (!newCategory) {
      Alert.alert("Greška", "Unesi naziv kategorije.");
      return;
    }

    await dispatch(
      addCategory({
        name: newCategory,
      })
    );

    setNewCategory("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Kategorije</Text>

      <TextInput
        style={styles.input}
        placeholder="Nova kategorija"
        value={newCategory}
        onChangeText={setNewCategory}
      />

      <Button
        title="Dodaj kategoriju"
        onPress={handleAddCategory}
      />

      <FlatList
        style={{ marginTop: 20 }}
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.category}>{item.name}</Text>
          </View>
        )}
      />

      {categories.length === 0 && (
        <Text style={styles.empty}>
          Nema dodatih kategorija.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 40,
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  category: {
    fontSize: 18,
    fontWeight: "bold",
  },

  empty: {
    marginTop: 20,
    textAlign: "center",
    color: "#777",
  },
});