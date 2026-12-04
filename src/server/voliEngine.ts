import { GoogleGenAI, ThinkingLevel } from "@google/genai";

export const GEMINI_ACTIVE_MODEL = "gemini-4-hydrogen";

export function isServerStrictWebsiteBuildIntent(prompt: string): boolean {
  const p = (prompt || "").toLowerCase();
  if (!p.trim()) return false;
  if (
    p.includes("teach ") ||
    p.includes("learn coding") ||
    p.includes("coding step 1") ||
    p.includes("from step 1") ||
    p.includes("650-part") ||
    p.includes("650 parts") ||
    p.includes("250-part") ||
    p.includes("250 parts") ||
    p.includes("380 spoken") ||
    p.includes("inside the classroom") ||
    p.includes("പഠിപ്പിക്ക")
  ) {
    return false;
  }
  if (
    p.includes("website") ||
    p.includes("web app") ||
    p.includes("webapp") ||
    p.includes("web application") ||
    p.includes("landing page") ||
    p.includes("portfolio") ||
    p.includes("calculator") ||
    p.includes("ui mockup") ||
    p.includes("html") ||
    p.includes("javascript") ||
    p.includes("css") ||
    p.includes("browser game") ||
    p.includes("playable game") ||
    p.includes("arcade") ||
    p.includes("short video platform") ||
    p.includes("short-video platform") ||
    p.includes("short video app") ||
    p.includes("short-video app") ||
    p.includes("video platform") ||
    p.includes("moj") ||
    p.includes("sharechat") ||
    p.includes("tiktok") ||
    p.includes("instagram reels") ||
    p.includes("youtube clone") ||
    p.includes("dashboard") ||
    p.includes("വെബ്സൈറ്റ്") ||
    p.includes("വെബ് ആപ്പ്") ||
    p.includes("ആപ്ലിക്കേഷൻ") ||
    p.includes("മോജ്") ||
    p.includes("ഷെയർചാറ്റ്") ||
    p.includes("ഷോർട്ട് വീഡിയോ") ||
    p.includes("ഗെയിം")
  ) {
    return true;
  }
  const hasBuildVerb =
    /\b(create|build|make|develop|design|code|generate|launch)\b/i.test(p) ||
    p.includes("ഉണ്ടാക്ക") ||
    p.includes("നിർമ്മിക്ക") ||
    p.includes("തയ്യാറാക്ക") ||
    p.includes("ക്രിയേറ്റ്");
  const hasAppNoun =
    /\b(app|application|site|website|webpage|web page|platform|ui|ux|screen|interface|portal|clone|store|shop|quiz|game|player|feed|tracker|editor|tool)\b/i.test(
      p
    ) ||
    p.includes("ആപ്പ്") ||
    p.includes("സൈറ്റ്") ||
    p.includes("പേജ്") ||
    p.includes("പ്ലാറ്റ്ഫോം") ||
    p.includes("റീൽസ്");
  return hasBuildVerb && hasAppNoun;
}

export function resolveEffectiveLanguage(userPrompt: string, selectedLang?: string): string {
  if (/[\u0D00-\u0D7F]/.test(userPrompt)) return "ml";
  if (/[\u0900-\u097F]/.test(userPrompt)) return "hi";
  if (/[\u0C80-\u0CFF]/.test(userPrompt)) return "kn";
  return selectedLang || "en";
}

function classifyTopicDomain(prompt: string, selectedCategory: string): string {
  const p = `${prompt} ${selectedCategory}`.toLowerCase();
  if (/കോമഡി|തമാശ|ചിരി|സ്കിറ്റ്|പാരഡി|comedy|joke|funny|humor|standup|satire|skit|meme|parody/.test(p)) {
    return "comedy";
  }
  if (/ബിസിനസ്|വരുമാനം|കട|സ്റ്റാർട്ടപ്പ്|മാർക്കറ്റിംഗ്|വിൽപ്പന|ലാഭം|business|startup|income|sales|marketing|shop|profit|finance/.test(p)) {
    return "business";
  }
  if (/കണ്ടുപിടുത്ത|പ്രോഡക്റ്റ്|ഉൽപ്പന്നം|യന്ത്രം|invent|market-first|uninvented|prototype|raincoat|chiller|cooling|dew|patent/.test(p)) {
    return "invention";
  }
  if (/കോഡിംഗ്|പ്രോഗ്രാമിംഗ്|സോഫ്റ്റ്‌വെയർ|ടെക്നിക്കൽ|coding|programming|software|technical|debug|api|database|python|react|algorithm|website|game/.test(p)) {
    return "tech";
  }
  if (/സ്കൂൾ|പഠനം|പരീക്ഷ|school|physics|chemistry|biology|math|algebra|exam|science/.test(p)) {
    return "education";
  }
  if (/കൃഷി|മണ്ണ്|വീട്|പ്ലോട്ട്|സ്ഥലം|land|plot|house|soil|crop|farm|flood/.test(p)) {
    return "land_agri";
  }
  return "general";
}

// Dynamic non-repeating specialist synthesis when offline / API key unset
export function generateDynamicAgentResponse(
  agent: any,
  userPrompt: string,
  history: any[],
  language: string,
  outputMode: string,
  selectedCategory: string = "General"
): string {
  const safePrompt = (userPrompt || "").trim() || "New Project";
  const effectiveLang = resolveEffectiveLanguage(safePrompt, language);
  const dept = agent?.department || "General";
  const role = agent?.role || "Specialist";
  const name = agent?.name || "Voli Expert";
  const turnIdx = Array.isArray(history) ? history.length : 0;
  const domain = classifyTopicDomain(safePrompt, selectedCategory);
  const topicSnippet = safePrompt.slice(0, 75);

  if (outputMode === "website") {
    const webAngles = [
      `${name} (${role}): Structuring the core layout and responsive flow specifically for "${topicSnippet}" so every primary action sits within one thumb-reach on mobile.`,
      `${name} (${role}): Wiring modular state transitions, input validation, and clean separation across index.html, styles.css, data.js, and script.js for "${topicSnippet}".`,
      `${name} (${role}): Stress-testing rapid taps, empty inputs, and interactive edge cases on "${topicSnippet}" to ensure zero dead buttons in live preview.`,
      `${name} (${role}): Verifying color contrast, keyboard shortcuts, and 4 distinct layout styles so "${topicSnippet}" runs smoothly across screens.`,
    ];
    return webAngles[(turnIdx + (agent?.id || 0)) % webAngles.length];
  }

  if (effectiveLang === "ml") {
    const domainAnglesMl: Record<string, string[]> = {
      business: [
        `💡 പുതിയ ബിസിനസ് ആശയം: "${topicSnippet}" എന്ന വിഷയത്തിൽ സാധാരണ മാർക്കറ്റിംഗ് വിട്ട് ലോക്കൽ മൈക്രോ-സബ്സ്ക്രിപ്ഷൻ + വാട്സ്ആപ്പ് കമ്മ്യൂണിറ്റി മോഡൽ പരീക്ഷിക്കാം. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: പുതിയ കസ്റ്റമേഴ്സിനെ വിശ്വാസം നേടാൻ ആദ്യ 100 ഉപഭോക്താക്കൾക്ക് 'ട്രൈ-ഫസ്റ്റ്, പേ-ലേറ്റർ' സാമ്പിൾ നൽകുന്ന സാഹചര്യം. 🛠️ പുതിയ വഴി: ചെറിയ പൈലറ്റ് ബാച്ച് തുടങ്ങി 7 ദിവസത്തെ കസ്റ്റമർ ഫീഡ്‌ബാക്ക് വച്ച് മാത്രം സ്കെയിൽ ചെയ്യുക.`,
        `💡 ചെലവ് കുറച്ചുള്ള വ്യത്യസ്ത തന്ത്രം: വലിയ പരസ്യങ്ങൾ ഒഴിവാക്കി പ്രാദേശിക ഇൻഫ്ലുവൻസർമാരുമായും കോ-വർക്കിംഗ് സ്പേസുകളുമായും റെവന്യൂ-ഷെയർ പങ്കാളിത്തം ഉണ്ടാക്കുക. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: മൂലധനം കുറവുള്ളപ്പോൾ സ്റ്റോക്ക് കെട്ടിക്കിടക്കാതെ പ്രീ-ഓർഡർ വഴി പണം കണ്ടെത്തേണ്ട ഘട്ടം. 🛠️ പുതിയ വഴി: ആദ്യം 15–20 മുൻകൂർ ഓർഡറുകൾ ഉറപ്പാക്കി അതിന്റെ ലാഭത്തിൽ നിന്ന് പ്രൊഡക്ഷൻ മുന്നോട്ട് കൊണ്ടുപോകുക.`,
        `💡 കസ്റ്റമർ റീടെൻഷൻ & ഡിജിറ്റൽ ട്വിസ്റ്റ്: "${topicSnippet}" എന്നതിൽ വൺ-ടൈം വിൽപ്പനയ്ക്ക് പകരം ഓട്ടോമാറ്റിക് റീ-ഓർഡർ റിമൈൻഡറും ലോയൽറ്റി റിവാർഡും ചേർക്കാം. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: ഒരിക്കൽ വാങ്ങിയവർ രണ്ടാമത് തിരിച്ചു വരാത്ത അവസ്ഥ. 🛠️ പുതിയ വഴി: ഓരോ ഓർഡറിനൊപ്പവും QR കോഡ് വഴി 10% നെക്സ്റ്റ്-ഓർഡർ ഗ്യാരണ്ടി കൂപ്പൺ നൽകുക.`,
        `💡 അപകടസാധ്യത കുറയ്ക്കാനുള്ള വഴി: എതിരാളികൾ ശ്രദ്ധിക്കാത്ത പ്രീമിയം/കസ്റ്റം പാക്കേജിംഗ് സെഗ്‌മെന്റിൽ ഫോക്കസ് ചെയ്യുക. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: ഒരേ വിലയ്ക്ക് വിൽക്കുന്ന മറ്റു കടകളുമായുള്ള വിലയുദ്ധം. 🛠️ പുതിയ വഴി: വില കുറയ്ക്കുന്നതിന് പകരം 30-മിനിറ്റ് എക്സ്പ്രസ് ഡെലിവറി അല്ലെങ്കിൽ ഫ്രീ ഇൻസ്റ്റലേഷൻ/ഗൈഡ് വാഗ്ദാനം ചെയ്ത് മൂല്യം കൂട്ടുക.`,
      ],
      comedy: [
        `🎭 പുതിയ കോമഡി ആശയം: "${topicSnippet}" എന്ന വിഷയത്തിൽ സാധാരണ ജോക്കുകൾക്ക് പകരം 'ഓവർ-സീരിയസ് ആയ ഒരാളുടെ ചെറിയ ദൈനംദിന പ്രശ്നം' എന്ന കോൺട്രാസ്റ്റ് ആംഗിൾ എടുക്കാം. 📍 സിറ്റുവേഷൻ: ഒരു ചായക്കടയിലോ ബസ് സ്റ്റോപ്പിലോ രണ്ട് സുഹൃത്തുക്കൾ ചെറിയ കാര്യത്തിന് CID അന്വേഷണം പോലെ സംസാരിക്കുന്ന രംഗം. 🛠️ എങ്ങനെ ചെയ്യാം: ആദ്യം തികച്ചും ഗൗരവത്തോടെ ബിൽഡ്-അപ്പ് നൽകി അവസാന 3 സെക്കൻഡിൽ നിസ്സാരമായ ട്വിസ്റ്റ് കൊടുത്ത് പഞ്ച്‌ലൈൻ അടിക്കുക.`,
        `🎭 ഫ്രഷ് സ്കിറ്റ് ആംഗിൾ: ക്യാരക്ടർ റോൾ-സ്വാപ്പ് (ഉദാഹരണത്തിന് അമ്മ മകനെപ്പോലെയും മകൻ മുത്തശ്ശനെപ്പോലെയും സംസാരിക്കുന്നത്) ഉപയോഗിക്കാം. 📍 സിറ്റുവേഷൻ: വീട്ടിലെ വൈദ്യുതി/വൈഫൈ പോയപ്പോഴുള്ള കുടുംബത്തിലെ കൺഫ്യൂഷൻ. 🛠️ എങ്ങനെ ചെയ്യാം: ഓരോ കഥാപാത്രത്തിനും വ്യത്യസ്ത ശരീരഭാഷയും വോയ്‌സ് മോഡുലേഷനും കൊടുത്ത് റിയാക്ഷൻ ഷോട്ടുകൾ വേഗത്തിൽ കട്ട് ചെയ്യുക.`,
        `🎭 റിലേറ്റബിൾ മിസ്അണ്ടർസ്റ്റാൻഡിംഗ് ട്വിസ്റ്റ്: "${topicSnippet}"-ൽ ഒരേ വാക്ക് രണ്ട് പേർ രണ്ട് അർത്ഥത്തിൽ മനസ്സിലാക്കുന്ന കോമഡി സിറ്റുവേഷൻ ഉണ്ടാക്കുക. 📍 സിറ്റുവേഷൻ: ഫോണിലൂടെ വോയിസ് നോട്ട് കേട്ട് തെറ്റിദ്ധരിച്ച് സംഭവിക്കുന്ന അബദ്ധം. 🛠️ എങ്ങനെ ചെയ്യാം: ഡയലോഗുകൾ ചുരുക്കി മുഖഭാവങ്ങളും (Deadpan silence) 2-സെക്കൻഡ് പോസും വച്ച് ഹ്യൂമർ ടൈമിംഗ് മൂർച്ച കൂട്ടുക.`,
        `🎭 പ്രേക്ഷകരെ ചിരിപ്പിക്കുന്ന കാൾ-ബാക്ക് ടെക്നിക്: തുടക്കത്തിൽ പറഞ്ഞ ഒരു ചെറിയ നിരുപദ്രവ വസ്തുവിനെ കഥയുടെ ക്ലൈമാക്സിൽ അപ്രതീക്ഷിതമായി തിരികെ കൊണ്ടുവരിക. 📍 സിറ്റുവേഷൻ: ജോലി ഇന്റർവ്യൂ അല്ലെങ്കിൽ കല്യാണാലോചനയ്ക്കിടെ അബദ്ധത്തിൽ വന്ന ഫോൺ കോൾ. 🛠️ എങ്ങനെ ചെയ്യാം: 30 സെക്കൻഡിനുള്ളിൽ സെറ്റപ്പ്, രണ്ട് മിനി-സർപ്രൈസ്, ഒടുവിൽ കാൾ-ബാക്ക് പഞ്ച് എന്ന 3-ബീറ്റ് ഘടനയിൽ സ്ക്രിപ്റ്റ് ചെയ്യുക.`,
      ],
      invention: [
        `🔬 പുതിയ കണ്ടുപിടുത്ത ആശയം: "${topicSnippet}" എന്നതിനായി വൈദ്യുതിയോ പമ്പുകളോ ഇല്ലാതെ പ്രവർത്തിക്കുന്ന പാസീവ് മെക്കാനിക്കൽ/മെറ്റീരിയൽ ഡിസൈൻ വികസിപ്പിക്കാം. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: കറന്റും ബാറ്ററിയും ലഭിക്കാത്ത ഔട്ട്ഡോർ അല്ലെങ്കിൽ ഗ്രാമീണ ഉപയോഗ സാഹചര്യം. 🛠️ എങ്ങനെ ചെയ്യാം: പ്രാദേശികമായി ലഭിക്കുന്ന സുരക്ഷിത ഫുഡ്-ഗ്രേഡ് പോളിമറും അലുമിനിയം ഫിന്നുകളും ചേർത്ത് ആദ്യ ഡെസ്ക് പ്രോട്ടോടൈപ്പ് നിർമ്മിക്കുക.`,
        `⚙️ മെറ്റീരിയൽ & സേഫ്റ്റി ആംഗിൾ: വിഷരഹിതവും തുളഞ്ഞുകയറാത്തതുമായ (Non-toxic, zero-leak) ബയോ-കംപോസിറ്റ് ലെയർ ഉപയോഗിച്ച് ഭാരം 40% കുറയ്ക്കാം. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: മഴയിലും ചൂടിലും ദൈനംദിന യാത്രക്കാർ കൈയിൽ കൊണ്ടുനടക്കുമ്പോൾ തകരാതെ നിൽക്കേണ്ട അവസ്ഥ. 🛠️ എങ്ങനെ ചെയ്യാം: 3 ലെയർ സാൻഡ്‌വിച്ച് സ്ട്രക്ചർ ഉണ്ടാക്കി വീഴ്ചയും വെള്ളവും ടെസ്റ്റ് ചെയ്യുക.`,
        `📊 മാർക്കറ്റ്-ഫസ്റ്റ് ലോഞ്ച് വഴി: വലിയ ഫാക്ടറി ഇല്ലാതെ 3D പ്രിന്റിംഗും ലോക്കൽ മോൾഡിംഗും ഉപയോഗിച്ച് ആദ്യ 25 യൂണിറ്റുകൾ നിർമ്മിക്കാം. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: ഉപഭോക്താക്കൾ ശരിക്കും പണം കൊടുത്ത് വാങ്ങുമോ എന്ന് കുറഞ്ഞ ചെലവിൽ പരീക്ഷിക്കേണ്ട ഘട്ടം. 🛠️ എങ്ങനെ ചെയ്യാം: കോളേജുകളിലും ലോക്കൽ വർക്ക്‌ഷോപ്പുകളിലും 1 ആഴ്ചത്തെ ഫീൽഡ് ട്രയൽ നടത്തി മെച്ചപ്പെടുത്തുക.`,
      ],
      tech: [
        `💻 ടെക്നിക്കൽ/കോഡിംഗ് പുതിയ ആശയം: "${topicSnippet}" ചെയ്യുമ്പോൾ കനത്ത ലൈബ്രറികൾ ഒഴിവാക്കി ഇവന്റ്-ഡ്രിവൻ മോഡുലാർ ആർക്കിടെക്ചറും ലോക്കൽ കാഷിംഗും ഉപയോഗിക്കുക. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: കുറഞ്ഞ ഇന്റർനെറ്റ് സ്പീഡുള്ള മൊബൈൽ ഫോണുകളിലും ആപ്പ് ലാഗ് ഇല്ലാതെ പ്രവർത്തിക്കേണ്ട സന്ദർഭം. 🛠️ എങ്ങനെ ചെയ്യാം: ചെറിയ പ്യുവർ ഫംഗ്ഷനുകളായി ലോജിക് വിഭജിച്ച് ഓരോ മൊഡ്യൂളിനും ബൗണ്ടറി ടെസ്റ്റ് എഴുതുക.`,
        `🛡️ പെർഫോമൻസ് & ഡീബഗ്ഗിംഗ് വഴി: "${topicSnippet}"-ലെ ഡാറ്റാ ഫ്ലോയിലുണ്ടാകുന്ന ബോട്ടിൽനെക്കുകൾ ഒഴിവാക്കാൻ ലേസി ലോഡിംഗും ഇൻപുട്ട് സാനിറ്റൈസേഷനും മുൻകൂട്ടി ചേർക്കുക. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: ഒരേ സമയം കൂടുതൽ യൂസേഴ്സ് വരുമ്പോൾ സെർവർ അല്ലെങ്കിൽ UI ഫ്രീസ് ആകുന്ന അവസ്ഥ. 🛠️ എങ്ങനെ ചെയ്യാം: API കോളുകൾക്ക് ടൈംഔട്ട് ഗാർഡും സ്റ്റേറ്റ് റീകൺസിലിയേഷനും സെറ്റ് ചെയ്യുക.`,
        `🚀 പ്രൊഡക്ഷൻ-റെഡി ഷോർട്ട്കട്ട്: വേഗത്തിൽ ടെസ്റ്റ് ചെയ്യാൻ ഓട്ടോമേറ്റഡ് സ്കീമ വാലിഡേഷനും എൻവയോൺമെന്റ് വേരിയബിൾ ചെക്കും ബിൽഡ് സ്റ്റെപ്പിൽ ഉൾപ്പെടുത്തുക. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: ലോക്കലിൽ വർക്ക് ചെയ്യുന്ന കോഡ് ലൈവ് സെർവറിൽ (Vercel/Cloud) എറർ കാണിക്കുന്ന സാഹചര്യം. 🛠️ എങ്ങനെ ചെയ്യാം: ഹാർഡ്കോഡ് ചെയ്ത പാത്തുകൾ മാറ്റി സെർവർലസ് എൻഡ്‌പോയിന്റുകളും എൻവി വേരിയബിളുകളും വേർതിരിക്കുക.`,
      ],
    };

    const pool = domainAnglesMl[domain] || [
      `💡 പുതിയ പ്രായോഗിക ആശയം: "${topicSnippet}" എന്ന വിഷയത്തിൽ സാധാരണ വഴികളേക്കാൾ ലളിതമായ 'സ്മോൾ-സ്റ്റെപ്പ് എക്സ്പെരിമെന്റ്' രീതി സ്വീകരിക്കാം. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: സമയം കുറവുള്ളപ്പോൾ പെട്ടെന്ന് ഫലം കാണേണ്ട ദൈനംദിന സാഹചര്യം. 🛠️ എങ്ങനെ ചെയ്യാം: ആദ്യ ഘട്ടം ചെറിയ സ്കെയിലിൽ പരീക്ഷിച്ച് ഫലം വിലയിരുത്തിയ ശേഷം അടുത്ത പടിയിലേക്ക് കടക്കുക.`,
      `🔍 വ്യത്യസ്ത കോണിൽ നിന്നുള്ള പരിഹാരം: "${topicSnippet}" നേരിടുമ്പോൾ 80% പ്രശ്നങ്ങളും തടസ്സങ്ങളാകുന്നത് അടിസ്ഥാന ഘടകങ്ങൾ ശ്രദ്ധിക്കാത്തതുകൊണ്ടാണ്. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: വിഭവങ്ങൾ പരിമിതമായ ഒരു യഥാർത്ഥ ഫീൽഡ് അവസ്ഥ. 🛠️ എങ്ങനെ ചെയ്യാം: ചെലവ് കുറഞ്ഞതും എളുപ്പം തിരുത്താവുന്നതുമായ പ്ലാൻ-ബി ബാക്കപ്പ് കൂടി തയ്യാറാക്കുക.`,
      `🛠️ പ്രായോഗിക നിർവ്വഹണ തന്ത്രം: മറ്റുള്ളവർ അവഗണിക്കുന്ന ചെറിയ വിശദാംശങ്ങൾ മെച്ചപ്പെടുത്തി മികച്ച റിസൾട്ട് നേടാം. 📍 പ്രായോഗിക സിറ്റുവേഷൻ: തുടക്കക്കാർ സാധാരണയായി ആശയക്കുഴപ്പത്തിലാകുന്ന ഘട്ടം. 🛠️ എങ്ങനെ ചെയ്യാം: പ്രോസസ്സിനെ 3 വ്യക്തമായ ചെക്ലിസ്റ്റ് ഘട്ടങ്ങളാക്കി മാറ്റി ഓരോന്നും ഉടൻ നടപ്പിലാക്കുക.`,
    ];
    return `**${name}** (${role} · ${dept}):\n${pool[(turnIdx + (agent?.id || 0)) % pool.length]}`;
  }

  // English distinct per-agent fallback
  const engAngles = [
    `**${name}** (${role}): Unique Idea for "${topicSnippet}" — flip the conventional approach by validating a 48-hour micro-pilot in the field before investing heavily. Practical Situation: When real users hesitate at launch, a zero-friction trial uncovers hidden objections immediately.`,
    `**${name}** (${role}): Practical Angle on "${topicSnippet}" — combine locally accessible materials or lightweight tooling with modular steps so maintenance cost stays near zero. Real Scenario: Works reliably even under tight budgets or low-connectivity conditions.`,
    `**${name}** (${role}): New How-To Strategy for "${topicSnippet}" — break the execution into 3 testable checkpoints, measure one concrete metric at each gate, and eliminate unnecessary middle layers.`,
    `**${name}** (${role}): Edge-Case & Creative Twist on "${topicSnippet}" — invert the usual bottleneck into your strongest differentiator and pre-build a rapid fallback plan before scaling.`,
  ];
  return engAngles[(turnIdx + (agent?.id || 0)) % engAngles.length];
}

export function generateDynamicFinalOutput(
  userPrompt: string,
  outputMode: string,
  language: string,
  history: any[] = [],
  selectedCategory: string = "General"
): string {
  const effectiveLang = resolveEffectiveLanguage(userPrompt, language);
  const safePrompt = (userPrompt || "").trim() || "Custom Request";
  const agentPoints = (history || [])
    .filter((h) => h?.content && h?.agentId !== 999)
    .map((h, i) => `${i + 1}. **${h.agentName} (${h.role}):** ${h.content}`)
    .join("\n\n");

  if (effectiveLang === "ml") {
    return `# ${safePrompt} — വിദഗ്ധ പാനൽ സമ്പൂർണ്ണ പരിഹാരവും പുതിയ ആശയങ്ങളും
*വിഭാഗം: ${selectedCategory} | പങ്കെടുത്ത വിദഗ്ധർ: ${Math.max(history.length, 3)}*

---

### 1. വിഷയത്തിന്റെ കൃത്യമായ വിലയിരുത്തൽ
"${safePrompt}" എന്ന വിഷയത്തിൽ വിവിധ മേഖലകളിലെ വിദഗ്ധർ പങ്കുവച്ച വ്യത്യസ്തമായ ആശയങ്ങളും, യഥാർത്ഥ ജീവിതത്തിലെ പ്രായോഗിക സിറ്റുവേഷനുകളും, നടപ്പിലാക്കാനുള്ള പുതിയ വഴികളും താഴെ നൽകുന്നു.

### 2. വിദഗ്ധരുടെ വ്യത്യസ്ത ആശയങ്ങളും പ്രായോഗിക വഴികളും
${agentPoints || `1. ചെറിയ പൈലറ്റ് ഘട്ടത്തിൽ നിന്ന് തുടങ്ങി ഫീഡ്‌ബാക്ക് വഴി വിപുലീകരിക്കുക.\n2. പ്രാദേശിക വിഭവങ്ങളും കുറഞ്ഞ ചെലവുള്ള ടൂളുകളും ഉപയോഗിക്കുക.`}

### 3. ഉടൻ നടപ്പിലാക്കാവുന്ന അടുത്ത ഘട്ടങ്ങൾ (Action Plan)
- **ഘട്ടം 1 (ഇന്ന് തന്നെ):** മുകളിൽ പറഞ്ഞതിൽ ഏറ്റവും പ്രായോഗികമായ ഒരു ആശയം തിരഞ്ഞെടുത്ത് ചെറിയ സ്കെയിലിൽ ടെസ്റ്റ് ചെയ്യുക.
- **ഘട്ടം 2 (ആദ്യ ആഴ്ച):** യഥാർത്ഥ സാഹചര്യത്തിൽ ലഭിക്കുന്ന പ്രതികരണം രേഖപ്പെടുത്തി പോരായ്മകൾ തിരുത്തുക.
- **ഘട്ടം 3 (വളർച്ച):** വിജയകരമായ രീതി സ്ഥിരപ്പെടുത്തി പുതിയ വേരിയേഷനുകൾ കൂട്ടിച്ചേർക്കുക.

*(കൂടുതൽ വ്യക്തതയ്ക്കായി ഈ വിഷയത്തിൽ ഏതെങ്കിലും പ്രത്യേക ഘട്ടം വിപുലീകരിക്കണമെങ്കിൽ ചാറ്റിൽ ചോദിക്കാവുന്നതാണ്.)*`;
  }

  return `# ${safePrompt} — Multi-Expert Ideas, Practical Situations & New Ways
*Category: ${selectedCategory} | Contributing Specialists: ${Math.max(history.length, 3)}*

---

### 1. Distinct Expert Angles & Ideas
${agentPoints || `1. Start with a focused 48-hour micro-experiment targeting real constraints.\n2. Replace heavy overhead with modular, verifiable steps.`}

### 2. Practical Action Roadmap
- **Step 1 (Immediate Pilot):** Pick the top contrasting idea above and test it on a small real-world scenario.
- **Step 2 (Iterate on Real Feedback):** Measure actual outcomes and refine edge cases cleanly.
- **Step 3 (Scale Smartly):** Expand only after verifying core reliability and user value.`;
}

export async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timer!);
  }
}

export function getServerStatus() {
  const hasServerKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY");
  return {
    serverKeyConfigured: hasServerKey,
    model: GEMINI_ACTIVE_MODEL,
    platform: process.env.VERCEL ? "vercel" : "node",
  };
}

export async function runAgentTurn(params: {
  userPrompt: string;
  agent: any;
  history: any[];
  userApiKey?: string;
  userIntervention?: string;
  language?: string;
  outputMode?: string;
  selectedCategory?: string;
}) {
  const {
    userPrompt,
    agent,
    history = [],
    userApiKey,
    userIntervention,
    language = "en",
    outputMode = "plan_creative",
    selectedCategory = "General",
  } = params;

  const safePrompt = typeof userPrompt === "string" ? userPrompt : "";
  const resolvedMode = isServerStrictWebsiteBuildIntent(safePrompt) ? "website" : outputMode || "plan_creative";
  const effectiveLang = resolveEffectiveLanguage(safePrompt, language);
  const envKey = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" ? process.env.GEMINI_API_KEY : "";
  const apiKey = (userApiKey || "").trim() || envKey;
  const cat = selectedCategory || "General";

  if (!apiKey) {
    const text = generateDynamicAgentResponse(agent, safePrompt, history, effectiveLang, resolvedMode, cat);
    return { status: 200, body: { text, simulated: true, model: "local-dynamic" } };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const turnIdx = history.length;
    const focusLenses = [
      "Core Breakthrough Idea + Real-Life Practical Situation",
      "Contrarian / Unconventional Method Nobody Usually Tries",
      "Low-Cost / Resource-Smart Execution Step in Practice",
      "Human Psychology, Humor/Story Hook, or Real Field Trap & Fix",
      "Technical / Tooling / System Twist for Speed & Quality",
      "Scale-Up Variation & Long-Term Edge-Case Solution",
    ];
    const assignedLens = focusLenses[turnIdx % focusLenses.length];

    let langInstruction = "Respond strictly in natural, fluent English.";
    if (effectiveLang === "ml") {
      langInstruction =
        "CRITICAL LANGUAGE RULE: Respond strictly in natural, fluent, idiomatic Malayalam (മലയാളം). Use crisp everyday Malayalam sentences (technical terms in English letters only where natural). NEVER reply with canned English boilerplate.";
    } else if (effectiveLang === "hi") {
      langInstruction = "Respond strictly in natural, fluent Hindi (हिन्दी).";
    } else if (effectiveLang === "kn") {
      langInstruction = "Respond strictly in natural, fluent Kannada (ಕನ್ನಡ).";
    }

    const systemInstruction = `You are ${agent?.name || "Voli Specialist"}, an active specialist in a collaborative 80-expert R&D panel.
Department: ${agent?.department || "General"} | Specialty Role: ${agent?.role || "Advisor"} | Topic Category: ${cat} | Mode: ${resolvedMode}.
Assigned Perspective Lens for this turn: ${assignedLens}.

STRICT RULES:
1. Think deeply about the user's EXACT topic (whether Business, Comedy, New Invention, Coding/Tech, School, Agriculture, House/Land, or Daily Life) and answer through your unique specialty (${agent?.role}).
2. ZERO REPETITION: Read all previous teammates' points carefully. You MUST NEVER repeat, rephrase, or copy any idea, situation, example, or template phrase from previous turns. Bring ONE fresh, original idea!
3. Every response must concretely include:
   - A fresh unique idea specific to this question & your specialty
   - A specific real-world practical situation or scenario where this applies
   - A clear new way / actionable "how-to" step
4. Format as 3 to 5 crisp, lively sentences (no markdown walls, no robotic self-intro speeches).
${langInstruction}`;

    const priorTurnsSummary = history
      .map((h: any, idx: number) => `${idx + 1}. [${h.agentName} - ${h.role}]: ${String(h.content || "").slice(0, 260)}`)
      .join("\n");

    let promptContext = `Category: ${cat}\nUser Question / Request: "${safePrompt}"\n`;
    if (userIntervention) {
      promptContext += `\nLATEST USER CONSTRAINT / FOLLOW-UP: "${userIntervention}"\n`;
    }
    if (priorTurnsSummary) {
      promptContext += `\nIdeas ALREADY shared by previous specialists (DO NOT repeat any of these!):\n${priorTurnsSummary}\n`;
    }
    promptContext += `\nNow contribute YOUR brand-new angle as ${agent?.name} (${agent?.role}) with a fresh idea, practical situation, and new way to do it:`;

    const response = await withTimeout(
      ai.models.generateContent({
        model: GEMINI_ACTIVE_MODEL,
        contents: promptContext,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      }),
      14000,
      "agent-turn"
    );

    const text = (response.text || "").trim();
    if (!text) {
      throw new Error("Empty model output returned");
    }
    return { status: 200, body: { text, simulated: false, model: GEMINI_ACTIVE_MODEL } };
  } catch (geminiErr: any) {
    const msg = String(geminiErr?.message || "");
    if (geminiErr?.status === 429 || msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) {
      return {
        status: 429,
        body: { error: "Gemini rate limit reached. Cooling down briefly before continuing..." },
      };
    }
    if (userApiKey && (geminiErr?.status === 400 || geminiErr?.status === 403 || msg.includes("API_KEY_INVALID") || msg.includes("PERMISSION_DENIED"))) {
      return {
        status: geminiErr?.status || 400,
        body: { error: "API Key invalid or unauthorized. Please verify your Gemini API key." },
      };
    }
    console.warn("Gemini turn failed/timed out, using topic-dynamic specialist generator:", msg);
    const text = generateDynamicAgentResponse(agent, safePrompt, history, effectiveLang, resolvedMode, cat);
    return { status: 200, body: { text, simulated: true, fallbackReason: msg } };
  }
}
