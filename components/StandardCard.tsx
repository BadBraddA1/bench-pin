import { Pressable, StyleSheet, Text, View } from "react-native";
import type { ConnectorStandard } from "@/lib/types";
import { theme } from "@/lib/theme";

type Props = {
  standard: ConnectorStandard;
  onPress: () => void;
};

export function StandardCard({ standard, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}
    >
      <Text style={styles.family}>{standard.family.toUpperCase()}</Text>
      <Text style={styles.name}>{standard.name}</Text>
      <Text style={styles.desc}>{standard.shortDescription}</Text>
      <Text style={styles.meta}>{standard.pins.length} pins · recommended</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.bgCard,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 18,
    gap: 6,
    minWidth: 260,
    flexGrow: 1,
  },
  family: {
    color: theme.copper,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  name: {
    color: theme.text,
    fontSize: 20,
    fontWeight: "800",
  },
  desc: {
    color: theme.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  meta: {
    marginTop: 8,
    color: theme.accent,
    fontSize: 12,
    fontWeight: "600",
  },
});
