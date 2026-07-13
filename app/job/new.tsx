import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { BenchButton } from "@/components/BenchButton";
import { STANDARDS } from "@/lib/standards";
import { createJobFromStandard } from "@/lib/storage";
import { theme } from "@/lib/theme";

export default function NewJobScreen() {
  const router = useRouter();
  const { connectorId: paramConnector } = useLocalSearchParams<{
    connectorId?: string;
  }>();
  const [connectorId, setConnectorId] = useState(
    paramConnector || STANDARDS[0]?.id || ""
  );
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const selected = useMemo(
    () => STANDARDS.find((s) => s.id === connectorId),
    [connectorId]
  );

  async function onCreate() {
    try {
      setBusy(true);
      setError("");
      const job = await createJobFromStandard({
        title:
          title.trim() ||
          `${selected?.name ?? "Cable"} — ${new Date().toLocaleDateString()}`,
        connectorId,
        notes,
      });
      router.replace(`/job/${job.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not create job");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.label}>Connector</Text>
      <View style={styles.chips}>
        {STANDARDS.map((s) => {
          const on = s.id === connectorId;
          return (
            <Pressable
              key={s.id}
              onPress={() => setConnectorId(s.id)}
              style={[styles.chip, on && styles.chipOn]}
            >
              <Text style={[styles.chipText, on && styles.chipTextOn]}>
                {s.name}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>Job title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. FOH Edison feed A — spool 12"
        placeholderTextColor={theme.textMuted}
        style={styles.input}
      />

      <Text style={styles.label}>Notes</Text>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="Where it lives, oddities, length…"
        placeholderTextColor={theme.textMuted}
        style={[styles.input, styles.notes]}
        multiline
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <BenchButton
        label={busy ? "Saving…" : "Create job"}
        onPress={onCreate}
        disabled={busy || !connectorId}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 12, paddingBottom: 48, maxWidth: 720 },
  label: {
    color: theme.copper,
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginTop: 6,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.bgCard,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  chipOn: {
    borderColor: theme.copper,
    backgroundColor: "#2a2118",
  },
  chipText: { color: theme.textMuted, fontWeight: "600" },
  chipTextOn: { color: theme.accent },
  input: {
    backgroundColor: theme.bgCard,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: theme.text,
    fontSize: 16,
  },
  notes: { minHeight: 100, textAlignVertical: "top" },
  error: { color: theme.danger },
});
