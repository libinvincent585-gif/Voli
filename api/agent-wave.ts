import { runAgentWave } from "../src/server/voliEngine.js";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const result = await runAgentWave(req.body || {});
    return res.status(result.status).json(result.body);
  } catch (error: any) {
    console.error("Error in Vercel /api/agent-wave:", error);
    return res.status(500).json({ error: error?.message || "Failed to generate agent wave" });
  }
}
