import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Genre Recs" }}
      />
      <Stack.Screen
        name="recs"
        options={{ title: "Suggestions" }}
      />
    </Stack>
  );
}