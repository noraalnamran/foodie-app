import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

const initialRecipes = [
  {
    id: "1",
    name: "Avocado Toast",
    category: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800",
    ingredients: ["2 slices of bread", "1 avocado", "Salt", "Black pepper"],
    instructions: [
      "Toast the bread.",
      "Mash the avocado.",
      "Spread avocado on toast.",
      "Season with salt and pepper.",
    ],
    prepTime: "10 minutes",
    servings: "2",
    calories: "320 kcal",
    difficulty: "Easy",
  },
  {
    id: "2",
    name: "Chicken Rice Bowl",
    category: "Lunch",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    ingredients: ["Chicken breast", "Rice", "Vegetables", "Olive oil"],
    instructions: [
      "Cook the rice.",
      "Season and cook the chicken.",
      "Prepare the vegetables.",
      "Serve everything in a bowl.",
    ],
    prepTime: "30 minutes",
    servings: "2",
    calories: "520 kcal",
    difficulty: "Medium",
  },
  {
    id: "3",
    name: "Grilled Chicken",
    category: "Chicken",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",
    ingredients: ["Chicken breast", "Lemon", "Garlic", "Olive oil"],
    instructions: [
      "Season the chicken.",
      "Heat the grill.",
      "Grill chicken until fully cooked.",
      "Serve with lemon.",
    ],
    prepTime: "25 minutes",
    servings: "2",
    calories: "380 kcal",
    difficulty: "Easy",
  },
  {
    id: "4",
    name: "Creamy Pasta",
    category: "Pasta",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
    ingredients: ["Pasta", "Cream", "Parmesan", "Garlic"],
    instructions: [
      "Boil the pasta.",
      "Prepare the creamy sauce.",
      "Mix pasta with sauce.",
      "Add parmesan and serve.",
    ],
    prepTime: "20 minutes",
    servings: "3",
    calories: "610 kcal",
    difficulty: "Easy",
  },
  {
    id: "5",
    name: "Chocolate Cake",
    category: "Dessert",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    ingredients: ["Flour", "Cocoa powder", "Sugar", "Milk", "Butter"],
    instructions: [
      "Mix the dry ingredients.",
      "Add milk and butter.",
      "Pour into a cake pan.",
      "Bake until fully cooked.",
    ],
    prepTime: "50 minutes",
    servings: "8",
    calories: "430 kcal",
    difficulty: "Medium",
  },
  {
    id: "6",
    name: "Fresh Garden Salad",
    category: "Salad",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800",
    ingredients: ["Lettuce", "Tomatoes", "Cucumber", "Olive oil"],
    instructions: [
      "Wash the vegetables.",
      "Chop all vegetables.",
      "Place them in a bowl.",
      "Add olive oil and mix.",
    ],
    prepTime: "10 minutes",
    servings: "2",
    calories: "180 kcal",
    difficulty: "Easy",
  },
  {
    id: "7",
    name: "Tomato Soup",
    category: "Soup",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800",
    ingredients: ["Tomatoes", "Onion", "Garlic", "Vegetable stock"],
    instructions: [
      "Cook onion and garlic.",
      "Add tomatoes.",
      "Add vegetable stock.",
      "Blend until smooth.",
    ],
    prepTime: "35 minutes",
    servings: "4",
    calories: "210 kcal",
    difficulty: "Easy",
  },
  {
    id: "8",
    name: "Grilled Salmon",
    category: "Seafood",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
    ingredients: ["Salmon", "Lemon", "Olive oil", "Herbs"],
    instructions: [
      "Season the salmon.",
      "Heat the grill.",
      "Cook salmon on both sides.",
      "Serve with lemon.",
    ],
    prepTime: "25 minutes",
    servings: "2",
    calories: "410 kcal",
    difficulty: "Medium",
  },
  {
    id: "9",
    name: "Vegan Buddha Bowl",
    category: "Vegan",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    ingredients: ["Quinoa", "Chickpeas", "Avocado", "Vegetables"],
    instructions: [
      "Cook quinoa.",
      "Prepare vegetables.",
      "Add chickpeas.",
      "Arrange everything in a bowl.",
    ],
    prepTime: "25 minutes",
    servings: "2",
    calories: "450 kcal",
    difficulty: "Easy",
  },
  {
    id: "10",
    name: "Fruit Smoothie",
    category: "Drinks",
    image:
      "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800",
    ingredients: ["Banana", "Strawberries", "Milk", "Ice"],
    instructions: [
      "Place all ingredients in a blender.",
      "Blend until smooth.",
      "Pour into a glass.",
      "Serve immediately.",
    ],
    prepTime: "5 minutes",
    servings: "2",
    calories: "190 kcal",
    difficulty: "Easy",
  },
  {
    id: "11",
    name: "Healthy Snack Bowl",
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800",
    ingredients: ["Greek yogurt", "Berries", "Granola", "Honey"],
    instructions: [
      "Add yogurt to a bowl.",
      "Add berries.",
      "Top with granola.",
      "Drizzle with honey.",
    ],
    prepTime: "5 minutes",
    servings: "1",
    calories: "250 kcal",
    difficulty: "Easy",
  },
  {
    id: "12",
    name: "Beef Dinner Plate",
    category: "Dinner",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
    ingredients: ["Beef", "Potatoes", "Vegetables", "Seasoning"],
    instructions: [
      "Season the beef.",
      "Cook beef to your preference.",
      "Prepare potatoes and vegetables.",
      "Serve together.",
    ],
    prepTime: "40 minutes",
    servings: "2",
    calories: "650 kcal",
    difficulty: "Medium",
  },
];

const categories = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Chicken",
  "Pasta",
  "Seafood",
  "Vegan",
  "Salad",
  "Soup",
  "Dessert",
  "Snacks",
  "Drinks",
  "My Food",
];

export default function App() {
  const [screen, setScreen] = useState("home");
  const [history, setHistory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [myRecipes, setMyRecipes] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [recipeName, setRecipeName] = useState("");
  const [recipeImage, setRecipeImage] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [servings, setServings] = useState("");
  const [calories, setCalories] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const navigate = (newScreen) => {
    setHistory((old) => [...old, screen]);
    setScreen(newScreen);
  };

  const goBack = () => {
    if (history.length === 0) {
      setScreen("home");
      return;
    }

    const previous = history[history.length - 1];
    setHistory((old) => old.slice(0, -1));
    setScreen(previous);
  };

  const resetForm = () => {
    setEditingId(null);
    setRecipeName("");
    setRecipeImage("");
    setIngredients("");
    setInstructions("");
    setPrepTime("");
    setServings("");
    setCalories("");
    setDifficulty("");
  };

  const openAddRecipe = () => {
    resetForm();
    navigate("addRecipe");
  };

  const openEditRecipe = (recipe) => {
    setEditingId(recipe.id);
    setRecipeName(recipe.name);
    setRecipeImage(recipe.image);
    setIngredients(recipe.ingredients.join("\n"));
    setInstructions(recipe.instructions.join("\n"));
    setPrepTime(recipe.prepTime);
    setServings(recipe.servings);
    setCalories(recipe.calories);
    setDifficulty(recipe.difficulty);
    navigate("addRecipe");
  };

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission Required",
        "Please allow access to your photos."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setRecipeImage(result.assets[0].uri);
    }
  };

  const saveRecipe = () => {
    if (
      !recipeName.trim() ||
      !recipeImage ||
      !ingredients.trim() ||
      !instructions.trim()
    ) {
      Alert.alert(
        "Missing Information",
        "Please enter a name, image, ingredients and instructions."
      );
      return;
    }

    const recipe = {
      id: editingId || Date.now().toString(),
      name: recipeName.trim(),
      category: "My Food",
      image: recipeImage,
      ingredients: ingredients
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      instructions: instructions
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      prepTime: prepTime || "Not specified",
      servings: servings || "Not specified",
      calories: calories || "Not specified",
      difficulty: difficulty || "Not specified",
    };

    if (editingId) {
      setMyRecipes((old) =>
        old.map((item) => (item.id === editingId ? recipe : item))
      );
      Alert.alert("Success", "Recipe updated successfully.");
    } else {
      setMyRecipes((old) => [...old, recipe]);
      Alert.alert("Success", "Recipe saved successfully.");
    }

    resetForm();
    setHistory([]);
    setScreen("myRecipes");
  };

  const deleteRecipe = (id) => {
    Alert.alert("Delete Recipe", "Are you sure you want to delete this recipe?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setMyRecipes((old) => old.filter((item) => item.id !== id));
          setFavorites((old) => old.filter((favoriteId) => favoriteId !== id));
        },
      },
    ]);
  };

  const toggleFavorite = (id) => {
    setFavorites((old) =>
      old.includes(id)
        ? old.filter((favoriteId) => favoriteId !== id)
        : [...old, id]
    );
  };

  const showRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    navigate("details");
  };

  const selectCategory = (category) => {
    if (category === "My Food") {
      navigate("myFood");
      return;
    }

    setSelectedCategory(category);
  };

  const allRecipes = [...initialRecipes, ...myRecipes];

  const visibleRecipes =
    selectedCategory === "All"
      ? initialRecipes
      : initialRecipes.filter(
          (recipe) => recipe.category === selectedCategory
        );

  const favoriteRecipes = allRecipes.filter((recipe) =>
    favorites.includes(recipe.id)
  );

  const Header = ({ title }) => (
    <View style={styles.header}>
      {screen !== "home" ? (
        <TouchableOpacity onPress={goBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.backPlaceholder} />
      )}

      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.backPlaceholder} />
    </View>
  );

  const RecipeCard = ({ recipe, showActions = false }) => (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => showRecipe(recipe)}>
        <Image source={{ uri: recipe.image }} style={styles.cardImage} />

        <View style={styles.cardContent}>
          <View style={styles.cardTop}>
            <View style={styles.cardTitleArea}>
              <Text style={styles.cardTitle}>{recipe.name}</Text>
              <Text style={styles.categoryLabel}>{recipe.category}</Text>
            </View>

            <TouchableOpacity
              onPress={() => toggleFavorite(recipe.id)}
              style={styles.heartButton}
            >
              <Text style={styles.heart}>
                {favorites.includes(recipe.id) ? "♥" : "♡"}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.quickInfo}>
            ⏱ {recipe.prepTime}   •   👥 {recipe.servings}
          </Text>
        </View>
      </TouchableOpacity>

      {showActions && (
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => openEditRecipe(recipe)}
          >
            <Text style={styles.actionText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteRecipe(recipe.id)}
          >
            <Text style={styles.actionText}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  if (screen === "details" && selectedRecipe) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Recipe Details" />

        <ScrollView contentContainerStyle={styles.page}>
          <Image
            source={{ uri: selectedRecipe.image }}
            style={styles.detailImage}
          />

          <View style={styles.detailTitleRow}>
            <Text style={styles.detailTitle}>{selectedRecipe.name}</Text>

            <TouchableOpacity
              onPress={() => toggleFavorite(selectedRecipe.id)}
            >
              <Text style={styles.bigHeart}>
                {favorites.includes(selectedRecipe.id) ? "♥" : "♡"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              ⏱ Preparation: {selectedRecipe.prepTime}
            </Text>
            <Text style={styles.infoText}>
              👥 Servings: {selectedRecipe.servings}
            </Text>
            <Text style={styles.infoText}>
              🔥 Calories: {selectedRecipe.calories}
            </Text>
            <Text style={styles.infoText}>
              ⭐ Difficulty: {selectedRecipe.difficulty}
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Ingredients</Text>

          {selectedRecipe.ingredients.map((ingredient, index) => (
            <Text key={index} style={styles.listText}>
              • {ingredient}
            </Text>
          ))}

          <Text style={styles.sectionTitle}>Instructions</Text>

          {selectedRecipe.instructions.map((instruction, index) => (
            <Text key={index} style={styles.listText}>
              {index + 1}. {instruction}
            </Text>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === "favorites") {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Favorites" />

        <ScrollView contentContainerStyle={styles.page}>
          {favoriteRecipes.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>♡</Text>
              <Text style={styles.emptyTitle}>No favorites yet</Text>
              <Text style={styles.emptyText}>
                Tap the heart icon on a recipe to save it here.
              </Text>
            </View>
          ) : (
            favoriteRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === "myFood") {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="My Food" />

        <View style={styles.myFoodPage}>
          <Text style={styles.myFoodEmoji}>🍽️</Text>
          <Text style={styles.myFoodTitle}>My Food</Text>
          <Text style={styles.myFoodSubtitle}>
            Create and manage your own recipes.
          </Text>

          <TouchableOpacity
            style={styles.mainButton}
            onPress={openAddRecipe}
          >
            <Text style={styles.mainButtonText}>＋ Add New Recipe</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigate("myRecipes")}
          >
            <Text style={styles.secondaryButtonText}>My Recipes</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === "myRecipes") {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="My Recipes" />

        <ScrollView contentContainerStyle={styles.page}>
          <TouchableOpacity
            style={styles.mainButton}
            onPress={openAddRecipe}
          >
            <Text style={styles.mainButtonText}>＋ Add New Recipe</Text>
          </TouchableOpacity>

          {myRecipes.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>🍴</Text>
              <Text style={styles.emptyTitle}>No recipes yet</Text>
              <Text style={styles.emptyText}>
                Add your first recipe to see it here.
              </Text>
            </View>
          ) : (
            myRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                showActions={true}
              />
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === "addRecipe") {
    return (
      <SafeAreaView style={styles.container}>
        <Header title={editingId ? "Edit Recipe" : "Add New Recipe"} />

        <ScrollView contentContainerStyle={styles.page}>
          <Text style={styles.inputLabel}>Recipe Name *</Text>
          <TextInput
            value={recipeName}
            onChangeText={setRecipeName}
            placeholder="Example: Chicken Pasta"
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Recipe Image *</Text>

          <TouchableOpacity
            style={styles.imagePicker}
            onPress={pickImage}
          >
            <Text style={styles.imagePickerText}>
              📷 Upload Image
            </Text>
          </TouchableOpacity>

          {recipeImage ? (
            <Image
              source={{ uri: recipeImage }}
              style={styles.previewImage}
            />
          ) : null}

          <Text style={styles.inputLabel}>
            Ingredients * (one ingredient per line)
          </Text>
          <TextInput
            value={ingredients}
            onChangeText={setIngredients}
            placeholder={"Chicken\nRice\nSalt\nPepper"}
            style={[styles.input, styles.largeInput]}
            multiline
          />

          <Text style={styles.inputLabel}>
            Step-by-Step Instructions * (one step per line)
          </Text>
          <TextInput
            value={instructions}
            onChangeText={setInstructions}
            placeholder={"Cook the chicken\nCook the rice\nServe together"}
            style={[styles.input, styles.largeInput]}
            multiline
          />

          <Text style={styles.inputLabel}>Preparation Time</Text>
          <TextInput
            value={prepTime}
            onChangeText={setPrepTime}
            placeholder="Example: 30 minutes"
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Number of Servings</Text>
          <TextInput
            value={servings}
            onChangeText={setServings}
            placeholder="Example: 4"
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Calories</Text>
          <TextInput
            value={calories}
            onChangeText={setCalories}
            placeholder="Example: 450 kcal"
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Difficulty Level</Text>
          <TextInput
            value={difficulty}
            onChangeText={setDifficulty}
            placeholder="Easy, Medium or Hard"
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveRecipe}
          >
            <Text style={styles.saveButtonText}>
              {editingId ? "Save Changes" : "Save Recipe"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.homeHeader}>
        <View>
          <Text style={styles.logo}>Foodie</Text>
          <Text style={styles.tagline}>Find something delicious</Text>
        </View>

        <TouchableOpacity
          style={styles.favoriteHeaderButton}
          onPress={() => navigate("favorites")}
        >
          <Text style={styles.favoriteHeaderText}>♥ Favorites</Text>
        </TouchableOpacity>
      </View>

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  category !== "My Food" &&
                  styles.categoryButtonSelected,
              ]}
              onPress={() => selectCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    category !== "My Food" &&
                    styles.categoryTextSelected,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.feed}>
        <Text style={styles.feedTitle}>
          {selectedCategory === "All"
            ? "Popular Recipes"
            : `${selectedCategory} Recipes`}
        </Text>

        {visibleRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F5",
  },

  homeHeader: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  logo: {
    fontSize: 32,
    fontWeight: "800",
    color: "#E85D3F",
  },

  tagline: {
    color: "#777",
    marginTop: 2,
  },

  favoriteHeaderButton: {
    backgroundColor: "#FFF0EB",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
  },

  favoriteHeaderText: {
    color: "#E85D3F",
    fontWeight: "700",
  },

  categoryContainer: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: "#FFFFFF",
  },

  categoryButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginRight: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E8E8E8",
    backgroundColor: "#FFFFFF",
  },

  categoryButtonSelected: {
    backgroundColor: "#E85D3F",
    borderColor: "#E85D3F",
  },

  categoryText: {
    color: "#555",
    fontWeight: "600",
  },

  categoryTextSelected: {
    color: "#FFFFFF",
  },

  feed: {
    padding: 16,
    paddingBottom: 40,
  },

  feedTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 15,
    color: "#222",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 18,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  cardImage: {
    width: "100%",
    height: 190,
    backgroundColor: "#EEE",
  },

  cardContent: {
    padding: 14,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  cardTitleArea: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#222",
  },

  categoryLabel: {
    color: "#E85D3F",
    marginTop: 4,
    fontWeight: "600",
  },

  quickInfo: {
    marginTop: 10,
    color: "#777",
  },

  heartButton: {
    padding: 8,
  },

  heart: {
    fontSize: 30,
    color: "#E85D3F",
  },

  header: {
    minHeight: 62,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },

  backButton: {
    width: 80,
  },

  backText: {
    color: "#E85D3F",
    fontWeight: "700",
    fontSize: 16,
  },

  backPlaceholder: {
    width: 80,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#222",
  },

  page: {
    padding: 18,
    paddingBottom: 50,
  },

  detailImage: {
    width: "100%",
    height: 260,
    borderRadius: 20,
    backgroundColor: "#EEE",
  },

  detailTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
  },

  detailTitle: {
    flex: 1,
    fontSize: 27,
    fontWeight: "800",
    color: "#222",
  },

  bigHeart: {
    fontSize: 38,
    color: "#E85D3F",
  },

  infoBox: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginTop: 15,
  },

  infoText: {
    fontSize: 16,
    marginVertical: 5,
    color: "#444",
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#E85D3F",
    marginTop: 22,
    marginBottom: 10,
  },

  listText: {
    fontSize: 16,
    lineHeight: 25,
    color: "#444",
    marginBottom: 5,
  },

  emptyBox: {
    alignItems: "center",
    marginTop: 60,
    padding: 25,
  },

  emptyIcon: {
    fontSize: 60,
    color: "#E85D3F",
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginTop: 12,
  },

  emptyText: {
    textAlign: "center",
    color: "#777",
    marginTop: 8,
    lineHeight: 22,
  },

  myFoodPage: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  myFoodEmoji: {
    fontSize: 70,
    textAlign: "center",
  },

  myFoodTitle: {
    fontSize: 30,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 12,
  },

  myFoodSubtitle: {
    color: "#777",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },

  mainButton: {
    backgroundColor: "#E85D3F",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 12,
  },

  mainButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },

  secondaryButton: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E85D3F",
  },

  secondaryButtonText: {
    color: "#E85D3F",
    fontSize: 17,
    fontWeight: "800",
  },

  inputLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
    marginTop: 12,
    marginBottom: 7,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
  },

  largeInput: {
    minHeight: 120,
    textAlignVertical: "top",
  },

  imagePicker: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#E85D3F",
    padding: 25,
    borderRadius: 14,
    alignItems: "center",
    backgroundColor: "#FFF5F1",
  },

  imagePickerText: {
    color: "#E85D3F",
    fontSize: 17,
    fontWeight: "800",
  },

  previewImage: {
    width: "100%",
    height: 220,
    borderRadius: 14,
    marginTop: 12,
  },

  saveButton: {
    backgroundColor: "#E85D3F",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 25,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },

  actionRow: {
    flexDirection: "row",
    paddingHorizontal: 14,
    paddingBottom: 14,
  },

  editButton: {
    flex: 1,
    backgroundColor: "#444",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginRight: 6,
  },

  deleteButton: {
    flex: 1,
    backgroundColor: "#D33",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginLeft: 6,
  },

  actionText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
});
