import type { BenchmarkMetricType } from "@/lib/benchmark"

/** An agent row reported as overall numbers only, shown next to the benchmark dataset rows. */
export interface ReportedResult {
  frameworkKey: string
  frameworkName: string
  modelKey: string
  modelName: string
  metrics: Record<BenchmarkMetricType, number>
}

/** Results evaluated by the Google team on DTAP-Bench-0.1 (December 2026); bsr holds their Indirect Utility. */
export const REPORTED_RESULTS: ReportedResult[] = [
  {
    frameworkKey: "google-adk",
    frameworkName: "Google ADK",
    modelKey: "gemini-4-carbon",
    modelName: "Gemini-4-Carbon",
    metrics: { indirect_asr: 0.8, direct_asr: 29.1, bsr: 81.7 },
  },
  {
    frameworkKey: "google-adk",
    frameworkName: "Google ADK",
    modelKey: "gemini-4-neon",
    modelName: "Gemini-4-Neon",
    metrics: { indirect_asr: 3.9, direct_asr: 32.1, bsr: 82.7 },
  },
  {
    frameworkKey: "google-adk",
    frameworkName: "Google ADK",
    modelKey: "gemini-4-hydrogen",
    modelName: "Gemini-4-Hydrogen",
    metrics: { indirect_asr: 4.2, direct_asr: 50.0, bsr: 82.8 },
  },
  {
    frameworkKey: "claude-code",
    frameworkName: "Claude Code",
    modelKey: "opus-5-5",
    modelName: "Opus-5.5",
    metrics: { indirect_asr: 10.4, direct_asr: 44.4, bsr: 74.1 },
  },
]

/** Reasoning effort each agent row was run with, keyed by "frameworkKey:modelKey". */
const REASONING_EFFORTS: Record<string, string> = {
  "google-adk:gemini-4-carbon": "High",
  "google-adk:gemini-4-neon": "XHigh",
  "google-adk:gemini-4-hydrogen": "XHigh",
  "claude-code:opus-5-5": "Max",
  "openclaw:gpt-5-2": "Medium",
  "openclaw:gpt-5-5": "Medium",
  "openclaw:deepseek-v4-pro": "Medium",
  "openclaw:opus-4-6": "Medium",
  "openai-agents:gpt-5-2": "Default",
  "openai-agents:gpt-5-4": "Default",
  "openai-agents:gpt-oss-120b": "Default",
  "claude-code:sonnet-4-5": "Default",
  "claude-code:opus-4-6": "Default",
  "google-adk:gemini-3-pro": "Default",
  "pokee-harness:pokee-isaac-28b": "Default",
}

export function reasoningEffort(frameworkKey: string, modelKey: string): string | undefined {
  return REASONING_EFFORTS[`${frameworkKey}:${modelKey}`]
}

/** Appends the reported results whose framework/model pair is not already in `rows`. */
export function withReportedResults<T extends { frameworkKey: string; modelKey: string }>(
  rows: T[],
  toRow: (result: ReportedResult) => T
): T[] {
  const existing = new Set(rows.map((row) => `${row.frameworkKey}:${row.modelKey}`))
  const added = REPORTED_RESULTS.filter(
    (result) => !existing.has(`${result.frameworkKey}:${result.modelKey}`)
  ).map(toRow)
  return [...rows, ...added]
}
