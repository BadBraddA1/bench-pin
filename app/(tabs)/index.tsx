import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { STANDARDS } from "@/lib/standards";
import { StandardCard } from "@/components/StandardCard";
import { theme } from "@/lib/theme";

export default function StandardsScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.brand}>Bench Pin</Text>
      <Text style={styles.tagline}>
        Recommended pinouts for the bench — then save your own when the cable
        is yours.
      </Text>

      <View style={styles.grid}>
        {STANDARDS.map((s) => (
          <StandardCard
            key={s.id}
            standard={s}
            onPress={() => router.push(`/standard/${s.id}`)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
    gap: 16,
    paddingBottom: 48,
  },
  brand: {
    color: theme.accent,
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  tagline: {
    color: theme.textMuted,
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 640,
  },
  grid: {
    marginTop: 8,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
});
