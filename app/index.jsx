import { Text, View, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import React, { useState } from "react";

export default function Index() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!title.trim() || !description.trim()) return;

    const newItem = {
      id: Date.now().toString(),
      title,
      description,
      emoji: title.toLowerCase().includes("серіал") ? "📺" : "🎬",
    };

    setItems([...items, newItem]);
    setTitle("");
    setDescription("");
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.emoji} {item.title}</Text>
      <Text style={styles.cardDesc}>Короткий опис: {item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Моя колекція серіалів/фільмів 🎬</Text>

      <TextInput
        style={styles.input}
        placeholder="Назва серіалу/фільму"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Короткий опис"
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={addItem}
      >
        <Text style={styles.nameBtn}>Додати</Text>
      </TouchableOpacity>

      <Text style={styles.nameBtn2}>Додано: {items.length}</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    paddingTop: 50 
  },

  title: { 
    fontSize: 20, 
    marginBottom: 20,
    fontWeight: 600
  },
  
  input: {
    borderWidth: 1,
    borderColor: "#b4b4b4ff",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#f4c731ff",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 20,
  },

  nameBtn: { 
    fontSize: 20,
    fontWeight: 600
  },

  nameBtn2: { 
    fontSize: 20,
    fontWeight: 600,
    marginBottom: 20, 
  },

  card: {
    backgroundColor: "#f3f0d5ff",
    borderColor: "#b4b4b4ff",
    borderWidth: 1,
    padding: 12,
    borderRadius: 5,
    marginBottom: 10,
  },

  cardTitle: { 
    fontSize: 18, 
    fontWeight: "bold" 
  },

  cardDesc: { 
    marginTop: 5 
  },
});
