import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, FlatList, Text, TouchableOpacity, View } from "react-native";

type Recipe = {
  id: string;
  title: string;
  ingredients: string[];
  cookTime: number;
};

export default function HomeScreen() {
  const router = useRouter();
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    loadRecipes();
  }, []);

  async function loadRecipes() {
    const data = await AsyncStorage.getItem("recipes");
    if (data) setRecipes(JSON.parse(data));
  }

  async function deleteRecipe(id: string) {
    const newList = recipes.filter((r) => r.id !== id);
    setRecipes(newList);
    await AsyncStorage.setItem("recipes", JSON.stringify(newList));
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="➕ Lägg till recept" onPress={() => router.push("/add")} />
      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => router.push(`/${item.id}`)}>
            <View style={{ padding: 10, borderBottomWidth: 1 }}>
              <Text style={{ fontSize: 18 }}>{item.title}</Text>
              <Button title="Ta bort" onPress={() => deleteRecipe(item.id)} />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
