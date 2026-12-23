import { createSupabaseAdminClient } from "@/lib/supabaseServer";

export type DailyToolOutcome = "started" | "completed" | "error";

/**
 * Strictly cookieless, zero-PII server-side aggregate counter.
 * Stores only (Europe/London date, tool_name, outcome, total_count).
 * Completely non-fatal: never throws or slows down API responses if unconfigured.
 */
export async function incrementDailyToolCount(
  toolName: string,
  outcome: DailyToolOutcome
): Promise<void> {
  try {
    if (process.env.ANALYTICS_ENABLED === "false") return;
    const safeTool = toolName.trim().toLowerCase().slice(0, 64);
    if (!safeTool) return;

    const client = createSupabaseAdminClient();
    if (!client) return;

    await client.rpc("increment_daily_tool_count", {
      p_tool_name: safeTool,
      p_outcome: outcome,
    });
  } catch {
    // Non-fatal telemetry failure must never break tool endpoints
  }
}
