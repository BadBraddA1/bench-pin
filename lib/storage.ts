import AsyncStorage from "@react-native-async-storage/async-storage";
import type { BenchJob, PinAssignment } from "./types";
import { getStandard } from "./standards";

const JOBS_KEY = "bench-pin.jobs.v1";

function uid() {
  return `job_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export async function listJobs(): Promise<BenchJob[]> {
  const raw = await AsyncStorage.getItem(JOBS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as BenchJob[];
    return parsed.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch {
    return [];
  }
}

async function saveAll(jobs: BenchJob[]) {
  await AsyncStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
}

export async function getJob(id: string) {
  const jobs = await listJobs();
  return jobs.find((j) => j.id === id) ?? null;
}

export async function createJobFromStandard(opts: {
  title: string;
  connectorId: string;
  notes?: string;
}): Promise<BenchJob> {
  const standard = getStandard(opts.connectorId);
  if (!standard) throw new Error("Unknown connector");

  const now = new Date().toISOString();
  const assignments: PinAssignment[] = standard.pins.map((p) => ({
    pinId: p.id,
    pinLabel: p.label,
    function: p.function,
    wireColorId: p.recommendedColor,
    wireNote: p.recommendedNote,
  }));

  const job: BenchJob = {
    id: uid(),
    title: opts.title.trim() || `${standard.name} job`,
    connectorId: opts.connectorId,
    notes: opts.notes?.trim() || "",
    assignments,
    createdAt: now,
    updatedAt: now,
  };

  const jobs = await listJobs();
  jobs.unshift(job);
  await saveAll(jobs);
  return job;
}

export async function updateJob(job: BenchJob): Promise<BenchJob> {
  const jobs = await listJobs();
  const next = {
    ...job,
    updatedAt: new Date().toISOString(),
  };
  const idx = jobs.findIndex((j) => j.id === job.id);
  if (idx === -1) {
    jobs.unshift(next);
  } else {
    jobs[idx] = next;
  }
  await saveAll(jobs);
  return next;
}

export async function deleteJob(id: string) {
  const jobs = await listJobs();
  await saveAll(jobs.filter((j) => j.id !== id));
}
