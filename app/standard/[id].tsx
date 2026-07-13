import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { BenchButton } from "@/components/BenchButton";
import { PinMatchList } from "@/components/PinMatchList";
import { getStandard } from "@/lib/standards";
import { theme } from "@/lib/theme";
import type { PinAssignment } from "@/lib/types";

export default function StandardDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const standard = getStandard(String(id));

  if (!standard) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Standard not found.</Text>
      </View>
    );
  }

  const assignments: PinAssignment[] = standard.pins.map((p) => ({
    pinId: p.id,
    pinLabel: p.label,
    function: p.function,
    wireColorId: p.recommendedColor,
    wireNote: p.recommendedNote,
  }));

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.name}>{standard.name}</Text>
      <Text style={styles.hint}>{standard.viewHint}</Text>
      <Text style={styles.desc}>{standard.shortDescription}</Text>

      <View style={styles.warn}>
        <Text style={styles.warnText}>{standard.disclaimer}</Text>
      </View>

      <Text style={styles.section}>Recommended wire match</Text>
      <PinMatchList assignments={assignments} />

      <View style={styles.actions}>
        <BenchButton
          label="Start custom job from this"
          onPress={() =>
            router.push({
              pathname: "/job/new",
              params: { connectorId: standard.id },
            })
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 14, paddingBottom: 60, maxWidth: 800 },
  missing: { flex: 1, alignItems: "center", justifyContent: "center" },
  missingText: { color: theme.textMuted },
  name: { color: theme.text, fontSize: 28, fontWeight: "900" },
  hint: { color: theme.accent, fontSize: 14, fontWeight: "600" },
  desc: { color: theme.textMuted, fontSize: 15, lineHeight: 22 },
  warn: {
    backgroundColor: "#2a2218",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.copperDim,
    padding: 12,
  },
  warnText: { color: theme.warning, fontSize: 13, lineHeight: 19 },
  section: {
    marginTop: 8,
    color: theme.copper,
    fontWeight: "800",
    fontSize: 13,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  actions: { marginTop: 8 },
});
