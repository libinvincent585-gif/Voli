import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import {
  GEMINI_ACTIVE_MODEL,
  classifyTopicDomain,
  generateDynamicFinalOutput,
  isServerStrictWebsiteBuildIntent,
  resolveEffectiveLanguage,
  withTimeout,
} from "../src/server/voliEngine.js";

function buildVercelWebsiteStarter(prompt: string): string {
  const cleanTitle = (prompt || "Voli Live App").replace(/[^\w\s-]/gi, "").trim().slice(0, 36) || "Voli Live App";
  return `\`\`\`html:index.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${cleanTitle}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="styles.css">
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-4 sm:p-6 font-sans">
  <main class="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
    <h1 class="text-xl sm:text-2xl font-extrabold text-white">${cleanTitle}</h1>
    <p class="text-xs text-slate-300">Interactive live workspace ready in preview.</p>
    <form id="itemForm" class="flex gap-2">
      <input id="itemInput" required placeholder="Add item or note..." class="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white" />
      <button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">Add</button>
    </form>
    <ul id="itemsList" class="space-y-2 text-xs"></ul>
  </main>
  <script src="script.js"></script>
</body>
</html>
\`\`\`

\`\`\`css:styles.css
body { margin: 0; }
\`\`\`

\`\`\`javascript:script.js
function initVoliVercelStarter() {
  if (window.__voliStarterInit) return;
  window.__voliStarterInit = true;
  var items = ['Initial module active'];
  var form = document.getElementById('itemForm');
  var input = document.getElementById('itemInput');
  var list = document.getElementById('itemsList');
  function render() {
    if (!list) return;
    list.innerHTML = items.map(function (t, i) {
      return '<li class="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between"><span>' + t + '</span><button data-i="' + i + '" class="rm text-rose-400">Remove</button></li>';
    }).join('');
  }
  if (form && input) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      items.unshift(v);
      input.value = '';
      render();
    });
  }
  if (list) {
    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.rm');
      if (!btn) return;
      items.splice(Number(btn.getAttribute('data-i')), 1);
      render();
    });
  }
  render();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initVoliVercelStarter);
else initVoliVercelStarter();
\`\`\``;
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const {
      userPrompt,
      history = [],
      userApiKey,
      outputMode,
      selectedCategory = "General",
      language = "en",
      fastStarter,
    } = req.body || {};

    const safePrompt = typeof userPrompt === "string" ? userPrompt : "";
    const mode = isServerStrictWebsiteBuildIntent(safePrompt) ? "website" : outputMode || "plan_creative";
    const effectiveLang = resolveEffectiveLanguage(safePrompt, language);
    const domain = classifyTopicDomain(safePrompt, selectedCategory);
    const envKey =
      process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
        ? process.env.GEMINI_API_KEY
        : "";
    const apiKey = (userApiKey || "").trim() || envKey;

    if (fastStarter || !apiKey) {
      const text =
        mode === "website"
          ? buildVercelWebsiteStarter(safePrompt)
          : generateDynamicFinalOutput(safePrompt, mode, effectiveLang, history, selectedCategory);
      return res.status(200).json({ text, simulated: true, fastStarter: Boolean(fastStarter) });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const langRule =
      effectiveLang === "ml"
        ? "Write strictly in natural, clear Malayalam (മലയാളം). Never output canned English boilerplate."
        : effectiveLang === "hi"
        ? "Write strictly in natural Hindi (हिन्दी)."
        : effectiveLang === "kn"
        ? "Write strictly in natural Kannada (ಕನ್ನಡ)."
        : "Write strictly in clear, fluent English.";

    const systemInstruction =
      mode === "website"
        ? `Output runnable multi-file web code blocks (\`\`\`html:index.html, \`\`\`css:styles.css, \`\`\`javascript:script.js) for "${safePrompt}". No placeholders. ${langRule}`
        : domain === "making"
        ? `DOMAIN LOCK: Product Making, Engineering & DIY Prototype Construction. STRICTLY FORBIDDEN: Do NOT include business/marketing/pre-order/pricing/sales/schedule advice! Synthesize all 24 specialists across 7 departments with zero repetition into: 1) Required Materials & Exact Specs/Thicknesses, 2) Cutting, Sealing & Joining Methods, 3) Numbered Step-by-Step Assembly Instructions, 4) Leak/Load Testing & Safety Precautions. ${langRule}`
        : `Synthesize all distinct specialist ideas below without repeating anything or using generic templates. Provide: 1) Direct Topic Insight, 2) Distinct Specialist Ideas, 3) Real-World Practical Situations, 4) Step-by-Step New Ways ("എങ്ങനെ ചെയ്യാം"). ${langRule}`;

    const historyFormatted = (history || [])
      .map((h: any) => `[${h.agentName} (${h.role})]: ${h.content}`)
      .join("\n\n");

    const promptContext = `Category: ${selectedCategory}\nUser Request: "${safePrompt}"\n\nSpecialist Contributions:\n${historyFormatted}\n\nSynthesize final non-repetitive answer:`;

    const response = await withTimeout(
      ai.models.generateContent({
        model: GEMINI_ACTIVE_MODEL,
        contents: promptContext,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      }),
      15000,
      "vercel-final-output"
    );

    const text = (response.text || "").trim() || generateDynamicFinalOutput(safePrompt, mode, effectiveLang, history, selectedCategory);
    return res.status(200).json({ text, simulated: false, model: GEMINI_ACTIVE_MODEL });
  } catch (error: any) {
    const msg = String(error?.message || "");
    if (error?.status === 429 || msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) {
      return res.status(429).json({ error: "Gemini rate limit reached. Cooling down..." });
    }
    const { userPrompt = "", outputMode = "doubt", selectedCategory = "General", language = "en", history = [] } = req.body || {};
    const fallback = generateDynamicFinalOutput(
      userPrompt,
      outputMode,
      resolveEffectiveLanguage(userPrompt, language),
      history,
      selectedCategory
    );
    return res.status(200).json({ text: fallback, simulated: true, fallbackReason: msg });
  }
}
