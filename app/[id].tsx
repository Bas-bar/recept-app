import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

type Recipe = {
  id: string;
  title: string;
  ingredients: string[];
  cookTime: number;
};

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    loadRecipe();
  }, []);

  async function loadRecipe() {
    const data = await AsyncStorage.getItem("recipes");
    if (!data) return;
    const recipes: Recipe[] = JSON.parse(data);
    const found = recipes.find((r) => r.id === id);
    if (found) setRecipe(found);
  }

  if (!recipe) return <Text>Laddar...</Text>;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>{recipe.title}</Text>
      <Text style={{ marginTop: 10 }}>⏱️ Koktid: {recipe.cookTime} min</Text>
      <Text style={{ marginTop: 10, fontWeight: "bold" }}>Ingredienser:</Text>
      {recipe.ingredients.map((ing, index) => (
        <Text key={index}>- {ing.trim()}</Text>
      ))}
    </View>
  );
}
