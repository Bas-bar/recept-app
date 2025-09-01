import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";

export default function AddRecipe() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [cookTime, setCookTime] = useState("");

  async function saveRecipe() {
    const newRecipe = {
      id: uuidv4(),
      title,
      ingredients: ingredients.split(","),
      cookTime: Number(cookTime),
    };

    const data = await AsyncStorage.getItem("recipes");
    const recipes = data ? JSON.parse(data) : [];
    recipes.push(newRecipe);
    await AsyncStorage.setItem("recipes", JSON.stringify(recipes));

    router.back();
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Titel"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <TextInput
        placeholder="Ingredienser (komma-separerade)"
        value={ingredients}
        onChangeText={setIngredients}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <TextInput
        placeholder="Koktid (min)"
        value={cookTime}
        onChangeText={setCookTime}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <Button title="Spara" onPress={saveRecipe} />
    </View>
  );
}
