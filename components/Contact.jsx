import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useDispatch } from "react-redux";
import { updateContact } from "../firebase/firestore/contactsCRUD";
import { removeContact } from "../store/contactsSlice";

const Contact = ({ id, title, description, category, status, priority, dueDate }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const getPriorityIcon = () => {
    if (priority === "Jako bitno") return "🔴";
    if (priority === "Srednje bitno") return "🟡";
    return "🟢";
  };

  const handleEdit = () => {
    router.push({
      pathname: "/update",
      params: { id, title, description, category, status, priority, dueDate },
    });
  };

  const handleDelete = () => {
    dispatch(removeContact(id));
  };

  const toggleStatus = async () => {
    const newStatus = status === "Završeno" ? "U toku" : "Završeno";

    await updateContact(id, {
      title,
      description,
      category,
      priority,
      dueDate,
      status: newStatus,
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
        <Text style={styles.title}>
          {status === "Završeno" ? "✅ " : "⬜ "}
          {getPriorityIcon()} {title}
        </Text>
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.expanded}>
          <View>
            <Text>Opis: {description}</Text>
            <Text>Rok: 📅 {dueDate}</Text>
            <Text>Kategorija: {category}</Text>
            <Text>Prioritet: {getPriorityIcon()} {priority}</Text>
            <Text>Status: {status}</Text>
          </View>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.doneBtn} onPress={toggleStatus}>
              <Text style={{ color: "white" }}>✔</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.editBtn} onPress={handleEdit}>
              <Text style={{ color: "white" }}>Izmeni</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
              <Text style={{ color: "white" }}>Obriši</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  expanded: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
  },
  doneBtn: {
    backgroundColor: "green",
    padding: 8,
    borderRadius: 5,
  },
  editBtn: {
    backgroundColor: "blue",
    padding: 8,
    borderRadius: 5,
  },
  deleteBtn: {
    backgroundColor: "red",
    padding: 8,
    borderRadius: 5,
  },
});

export default Contact;