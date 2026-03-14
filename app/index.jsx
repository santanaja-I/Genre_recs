//build more on code from notes
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

const genres = ["Action", "Comedy", "Horror", "Drama"];

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose a Genre</Text>

      {genres.map((genre) => (
        <TouchableOpacity
          key={genre}
          style={styles.button}
          onPress={() =>
            router.push({ pathname: "/recs", params: { genre } })
          }
        >
          <Text style={styles.buttonText}>{genre}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },
  buttonText: { color: "white", fontSize: 18, textAlign: "center" },
  
});
