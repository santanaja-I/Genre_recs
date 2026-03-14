import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { recs } from "../data/recs";

export default function RecommendationsScreen() {
  const { genre } = useLocalSearchParams();
  const data = recs[genre];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{genre} Recommendations</Text>

      <Text style={styles.section}>Movies:</Text>
      {data.movies.map((movie) => (
        <Text key={movie} style={styles.item}>
          • {movie}
        </Text>
      ))}

      <Text style={styles.section}>Books:</Text>
      {data.books.map((book) => (
        <Text key={book} style={styles.item}>
          • {book}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  section: { fontSize: 20, marginTop: 15, fontWeight: "600" },
  item: { fontSize: 18, marginLeft: 10, marginTop: 5 },
});
