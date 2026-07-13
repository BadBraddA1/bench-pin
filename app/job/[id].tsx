import { useCallback, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { BenchButton } from "@/components/BenchButton";
import { PinMatchList } from "@/components/PinMatchList";
import { deleteJob, getJob, updateJob } from "@/lib/storage";
import { getStandard } from "@/lib/standards";
import type { BenchJob, WireColorId } from "@/lib/types";
import { theme } from "@/lib/theme";

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [job, setJob] = useState<BenchJob | null>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getJob(String(id)).then((j) => {
        if (alive) setJob(j);
      });
      return () => {
        alive = false;
      };
    }, [id])
  );

  if (!job) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Loading job…</Text>
      </View>
    );
  }

  const standard = getStandard(job.connectorId);

  async function onChangeColor(pinId: string, wireColorId: WireColorId) {
    const next: BenchJob = {
      ...job!,
      assignments: job!.assignments.map((a) =>
        a.pinId === pinId ? { ...a, wireColorId } : a
      ),
    };
    setJob(next);
    await updateJob(next);
  }

  async function onSaveNotes(notes: string) {
    const next = { ...job!, notes };
    setJob(next);
    await updateJob(next);
  }

  function onDelete() {
    Alert.alert("Delete this job?", "You can’t undo this.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteJob(job!.id);
          router.replace("/(tabs)/jobs");
        },
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>{job.title}</Text>
      <Text style={styles.meta}>
        {standard?.name ?? job.connectorId}
        {standard ? ` · ${standard.viewHint}` : ""}
      </Text>

      <Text style={styles.section}>Match pins to wires</Text>
      <Text style={styles.help}>
        Tap a color under each pin to match what you see when the connector is
        open. Save happens as you go.
      </Text>
      <PinMatchList
        assignments={job.assignments}
        editable
        onChangeColor={onChangeColor}
      />

      <Text style={styles.section}>Notes</Text>
      <TextInput
        value={job.notes}
        onChangeText={onSaveNotes}
        placeholder="Anything you’ll forget later…"
        placeholderTextColor={theme.textMuted}
        style={styles.notes}
        multiline
      />

      <View style={styles.actions}>
        <BenchButton label="Delete job" variant="danger" onPress={onDelete} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 12, paddingBottom: 60, maxWidth: 800 },
  missing: { flex: 1, alignItems: "center", justifyContent: "center" },
  missingText: { color: theme.textMuted },
  title: { color: theme.text, fontSize: 26, fontWeight: "900" },
  meta: { color: theme.accent, fontSize: 14, fontWeight: "600" },
  section: {
    marginTop: 10,
    color: theme.copper,
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  help: { color: theme.textMuted, fontSize: 14, lineHeight: 20 },
  notes: {
    backgroundColor: theme.bgCard,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    padding: 14,
    color: theme.text,
    minHeight: 100,
    textAlignVertical: "top",
    fontSize: 16,
  },
  actions: { marginTop: 16 },
});
