import { ScrollView, StyleSheet, Text, View } from "react-native";
import { theme } from "@/lib/theme";

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.brand}>Bench Pin</Text>
      <Text style={styles.body}>
        A soldering friend for fogarty-style shop work: remember how cables,
        Edison plugs, XLR, and powerCON were pinned when you take them apart.
      </Text>

      <View style={styles.block}>
        <Text style={styles.h}>Recommended</Text>
        <Text style={styles.body}>
          Common shop standards to start from. Always verify against code and
          the connector manufacturer before powering anything.
        </Text>
      </View>

      <View style={styles.block}>
        <Text style={styles.h}>Custom jobs</Text>
        <Text style={styles.body}>
          Your real cable. Change wire colors to match what you found, add
          notes, open it again months later when you resolder.
        </Text>
      </View>

      <View style={styles.warn}>
        <Text style={styles.warnTitle}>Safety</Text>
        <Text style={styles.body}>
          Bench Pin is a memory aid, not an electrical certification. Wrong
          polarity or ground can injure people and gear. Meter before hot.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 16, paddingBottom: 48, maxWidth: 720 },
  brand: {
    color: theme.accent,
    fontSize: 32,
    fontWeight: "900",
  },
  h: {
    color: theme.copper,
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 6,
    letterSpacing: 0.4,
  },
  body: {
    color: theme.textMuted,
    fontSize: 15,
    lineHeight: 23,
  },
  block: {
    backgroundColor: theme.bgCard,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 16,
  },
  warn: {
    backgroundColor: "#2a2218",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.copperDim,
    padding: 16,
    gap: 6,
  },
  warnTitle: {
    color: theme.warning,
    fontWeight: "800",
    fontSize: 15,
  },
});
