import { useCallback, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { BenchButton } from "@/components/BenchButton";
import { listJobs } from "@/lib/storage";
import { getStandard } from "@/lib/standards";
import type { BenchJob } from "@/lib/types";
import { theme } from "@/lib/theme";

export default function JobsScreen() {
  const router = useRouter();
  const [jobs, setJobs] = useState<BenchJob[]>([]);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      listJobs().then((j) => {
        if (alive) setJobs(j);
      });
      return () => {
        alive = false;
      };
    }, [])
  );

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Custom jobs</Text>
      <Text style={styles.sub}>
        Start from a recommended pinout, then change wire colors to match what
        you actually opened on the bench.
      </Text>

      <BenchButton
        label="New job from standard"
        onPress={() => router.push("/job/new")}
      />

      <View style={styles.list}>
        {jobs.length === 0 ? (
          <Text style={styles.empty}>
            No saved jobs yet. When you take a cable apart, create one so
            resoldering is obvious later.
          </Text>
        ) : (
          jobs.map((job) => {
            const std = getStandard(job.connectorId);
            return (
              <Pressable
                key={job.id}
                onPress={() => router.push(`/job/${job.id}`)}
                style={({ pressed }) => [
                  styles.card,
                  pressed && { opacity: 0.9 },
                ]}
              >
                <Text style={styles.title}>{job.title}</Text>
                <Text style={styles.meta}>
                  {std?.name ?? job.connectorId} ·{" "}
                  {new Date(job.updatedAt).toLocaleString()}
                </Text>
                {job.notes ? (
                  <Text style={styles.notes} numberOfLines={2}>
                    {job.notes}
                  </Text>
                ) : null}
              </Pressable>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 14, paddingBottom: 48 },
  heading: {
    color: theme.text,
    fontSize: 28,
    fontWeight: "900",
  },
  sub: {
    color: theme.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 4,
  },
  list: { gap: 12, marginTop: 8 },
  empty: {
    color: theme.textMuted,
    fontSize: 15,
    lineHeight: 22,
    paddingVertical: 12,
  },
  card: {
    backgroundColor: theme.bgCard,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 16,
    gap: 4,
  },
  title: { color: theme.text, fontSize: 18, fontWeight: "800" },
  meta: { color: theme.copper, fontSize: 13, fontWeight: "600" },
  notes: { color: theme.textMuted, fontSize: 14, marginTop: 4 },
});
