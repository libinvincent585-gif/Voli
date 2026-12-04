import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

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

  // Guard against physical product-making / DIY fabrication prompts being misclassified as website builds
  const hasExplicitPhysicalMaking =
    p.includes("എങ്ങനെ ഉണ്ടാക്ക") ||
    p.includes("ഉണ്ടാക്കുന്ന വിധം") ||
    p.includes("നിർമ്മിക്ക") ||
    p.includes("മെറ്റീരിയൽ") ||
    p.includes("കട്ടിംഗ്") ||
    p.includes("സീലിംഗ്") ||
    p.includes("അസംബ്ലി") ||
    p.includes("പ്രോട്ടോടൈപ്പ്") ||
    /\b(diy|prototype|fabricat|cutting|sealing|assembl|materials needed|how to make|how to manufacture)\b/i.test(p);

  const hasExplicitDigitalCue =
    /\b(app|application|site|website|webpage|web page|software|html|css|javascript|react|portal|dashboard|browser|game)\b/i.test(
      p
    ) ||
    p.includes("വെബ്") ||
    p.includes("ആപ്പ്") ||
    p.includes("സോഫ്റ്റ്") ||
    p.includes("ഗെയിം");

  if (hasExplicitPhysicalMaking && !hasExplicitDigitalCue) {
    return false;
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

export function classifyTopicDomain(prompt: string, selectedCategory: string = "General"): string {
  const p = `${prompt} ${selectedCategory}`.toLowerCase();

  // Income-only phrasing should stay in business unless physical making/materials are also asked
  const isIncomeOnly =
    /(വരുമാനം ഉണ്ടാക്ക|പണം ഉണ്ടാക്ക|make money|generate income|make profit|build a business)/.test(p) &&
    !/(മെറ്റീരിയൽ|കട്ടിംഗ്|സീലിംഗ്|അസംബ്ലി|പ്രോട്ടോടൈപ്പ്|materials|cutting|sealing|assembl|prototype|fabricat)/.test(
      p
    );

  // 1. Product Making, Engineering, DIY Prototype & Step-by-Step Construction (checked BEFORE business!)
  if (
    !isIncomeOnly &&
    !isServerStrictWebsiteBuildIntent(prompt) &&
    /product making|എങ്ങനെ ഉണ്ടാക്ക|ഉണ്ടാക്കുന്ന വിധം|നിർമ്മിക്ക|നിർമ്മാണ|മെറ്റീരിയല|മെറ്റീരിയൽ|കട്ടിംഗ്|സീലിംഗ്|അസംബ്ലി|പ്രോട്ടോടൈപ്പ്|ടെക്നിക്കൽ രീതി|how to make|how to build|how to manufacture|fabricat|cutting|sealing|assembl|materials needed|diy prototype|step-by-step construction/.test(
      p
    )
  ) {
    return "making";
  }

  // 2. Comedy & Entertainment
  if (/കോമഡി|തമാശ|ചിരി|സ്കിറ്റ്|പാരഡി|comedy|joke|funny|humor|standup|satire|skit|meme|parody/.test(p)) {
    return "comedy";
  }

  // 3. Business & Finance
  if (/ബിസിനസ്|വരുമാനം|കട|സ്റ്റാർട്ടപ്പ്|മാർക്കറ്റിംഗ്|വിൽപ്പന|ലാഭം|business|startup|income|sales|marketing|shop|profit|finance/.test(p)) {
    return "business";
  }

  // 4. Invention & R&D
  if (/കണ്ടുപിടുത്ത|പ്രോഡക്റ്റ്|ഉൽപ്പന്നം|യന്ത്രം|invent|market-first|uninvented|prototype|raincoat|chiller|cooling|dew|patent/.test(p)) {
    return "invention";
  }

  // 5. Tech & Coding
  if (/കോഡിംഗ്|പ്രോഗ്രാമിംഗ്|സോഫ്റ്റ്‌വെയർ|ടെക്നിക്കൽ|coding|programming|software|technical|debug|api|database|python|react|algorithm|website|game/.test(p)) {
    return "tech";
  }

  // 6. School & Education
  if (/സ്കൂൾ|പഠനം|പരീക്ഷ|school|physics|chemistry|biology|math|algebra|exam|science/.test(p)) {
    return "education";
  }

  // 7. House, Land & Agriculture
  if (/കൃഷി|മണ്ണ്|വീട്|പ്ലോട്ട്|സ്ഥലം|land|plot|house|soil|crop|farm|flood/.test(p)) {
    return "land_agri";
  }

  return "general";
}

// 24 completely unique, non-repeating specialist lenses for Product Making & Construction
const MAKING_ANGLES_ML = [
  (topic: string, role: string) =>
    `🧱 മെറ്റീരിയൽ സെലക്ഷൻ (${role}): "${topic}" നിർമ്മിക്കാൻ പുറം ഭാഗത്തിന് വാട്ടർപ്രൂഫ് TPU/നോൺ-വോവൻ അല്ലെങ്കിൽ ഫുഡ്-ഗ്രേഡ് PP ഷീറ്റും, അകത്ത് താപനില/ബലം നിലനിർത്താൻ EPE ഫോം (8–12mm) + അലുമിനിയം ഫോയിൽ ലൈനറും തിരഞ്ഞെടുക്കുക.`,
  (topic: string, role: string) =>
    `📐 അളവെടുപ്പും പാറ്റേൺ കട്ടിംഗും (${role}): "${topic}"-ന്റെ പാനലുകൾ മുറിക്കുമ്പോൾ എല്ലാ വശങ്ങളിലും സീലിംഗിനായി കൃത്യം 12mm–15mm എക്സ്ട്രാ സീം അലവൻസ് ഇട്ട് സ്റ്റീൽ റൂളറും റോട്ടറി കട്ടറും ഉപയോഗിച്ച് വൃത്തിയായി കട്ട് ചെയ്യുക.`,
  (topic: string, role: string) =>
    `🔥 ഹീറ്റ്-സീലിംഗ് & ജോയിനിംഗ് രീതി (${role}): സാധാരണ തയ്യൽ തുളകളിലൂടെ വെള്ളമോ വായുവോ കയറാതിരിക്കാൻ ജോയിന്റുകളിൽ 160–180°C താപനിലയിൽ ഇംപൾസ് ഹീറ്റ്-സീലർ അല്ലെങ്കിൽ വാട്ടർപ്രൂഫ് PU സീം-ടേപ്പ് പ്രസ് ചെയ്ത് അടയ്ക്കുക.`,
  (topic: string, role: string) =>
    `🔩 അസംബ്ലിംഗ് ക്രമം — ഘട്ടം 1 (${role}): ആദ്യം അകത്തെ ലെയറും ഇൻസുലേഷൻ ഷീറ്റും ഫ്ലാറ്റ് ആയി വിരിച്ച് താഴെത്തട്ടും (base) വശങ്ങളും 90° കോണിൽ വച്ച് ക്ലിപ്പുകൾ കൊണ്ട് താൽക്കാലികമായി ഉറപ്പിക്കുക.`,
  (topic: string, role: string) =>
    `⚙️ അസംബ്ലിംഗ് ക്രമം — ഘട്ടം 2 (${role}): വശങ്ങൾ പരസ്പരം ചേർത്ത് സീൽ ചെയ്ത ശേഷം മുകളിലെ ഓപ്പണിംഗിൽ വാട്ടർ-റെസിസ്റ്റന്റ് സിപ്പർ അല്ലെങ്കിൽ ഇരട്ട വെൽക്രോ ഫ്ലാപ്പ് ഘടിപ്പിച്ച് മുറുക്കമുള്ള എയർ-ലോക്ക് ഉറപ്പാക്കുക.`,
  (topic: string, role: string) =>
    `🛡️ കോർണർ & സ്ട്രെസ് റീ-ഇൻഫോഴ്സ്മെന്റ് (${role}): ഭാരം തൂങ്ങുമ്പോൾ കീറാതിരിക്കാൻ ഹാൻഡിൽ/സ്ട്രാപ്പ് ചേരുന്ന ഇടങ്ങളിൽ ഇരട്ട പാളി (X-stitch + റിവറ്റ് അല്ലെങ്കിൽ തെർമൽ വെൽഡ് പാച്ച്) വച്ച് ബലപ്പെടുത്തുക.`,
  (topic: string, role: string) =>
    `🧪 ചോർച്ച & സീൽ ലീക്ക് ടെസ്റ്റ് (${role}): അസംബ്ലി പൂർത്തിയായാലുടൻ ഉള്ളിൽ വെള്ളം അല്ലെങ്കിൽ ടിഷ്യു പേപ്പർ വച്ച് സീം ജോയിന്റുകളിൽ 15 മിനിറ്റ് പ്രഷർ കൊടുത്ത് ഒരു തുള്ളി പോലും കടക്കുന്നില്ലെന്ന് ഉറപ്പാക്കുക.`,
  (topic: string, role: string) =>
    `🧰 ആവശ്യമായ വർക്ക്‌ഷോപ്പ് ടൂളുകൾ (${role}): ഹെവി-ഡ്യൂട്ടി സിസർ/യൂട്ടിലിറ്റി നൈഫ്, ഹോട്ട്-എയർ ഗൺ അല്ലെങ്കിൽ ഇംപൾസ് സീലർ, സിലിക്കൺ പ്രഷർ റോളർ, മെഷറിംഗ് ടേപ്പ്, ക്ലാംപ് ക്ലിപ്പുകൾ എന്നിവ മുൻകൂട്ടി തയ്യാറാക്കുക.`,
  (topic: string, role: string) =>
    `🌡️ ചൂട്/ഈർപ്പം നിയന്ത്രണ ഡിസൈൻ (${role}): അകത്തെ താപനില പുറത്തുപോകാതിരിക്കാൻ റിഫ്ലക്ടീവ് മൈലാർ/ഫോയിൽ പാളി തിളങ്ങുന്ന വശം അകത്തേക്ക് തിരിച്ച് വിടവുകളില്ലാതെ ഫിറ്റ് ചെയ്യുക.`,
  (topic: string, role: string) =>
    `🦺 സുരക്ഷാ & ഫുഡ്-സേഫ്റ്റി ചെക്ക് (${role}): നിർമ്മാണത്തിൽ ഉപയോഗിക്കുന്ന പശകളും (Adhesives) പ്ലാസ്റ്റിക്കും VOC/വിഷാംശം ഇല്ലാത്തതും ചർമ്മത്തിനോ ഭക്ഷണത്തിനോ ദോഷം ചെയ്യാത്തതുമാണെന്ന് ഉറപ്പുവരുത്തുക.`,
  (topic: string, role: string) =>
    `✂️ വൃത്തിയുള്ള എഡ്ജ് ഫിനിഷിംഗ് (${role}): മുറിച്ച അരികുകൾ ഇഴപൊട്ടാതിരിക്കാൻ നൈലോൺ ബൈൻഡിംഗ് ടേപ്പ് ഉപയോഗിച്ച് എഡ്ജുകൾ കവർ ചെയ്ത് സീൽ ചെയ്യുന്നത് ഉൽപ്പന്നത്തിന്റെ ആയുസ്സ് ഇരട്ടിയാക്കും.`,
  (topic: string, role: string) =>
    `🏗️ ഭാരക്ഷമത & ബേസ് സപ്പോർട്ട് (${role}): "${topic}"-ന്റെ അടിഭാഗത്ത് ഭാരം താങ്ങാൻ 3mm HDPE അല്ലെങ്കിൽ കൊറഗേറ്റഡ് PP പ്ലേറ്റ് ഇൻസെർട്ട് ചെയ്താൽ ആകൃതി വളയാതെ നിൽക്കും.`,
  (topic: string, role: string) =>
    `💧 ഡ്രെയിനേജ് & ക്ലീനിംഗ് സൗകര്യം (${role}): ഉള്ളിൽ ഈർപ്പം കെട്ടിക്കിടക്കാതിരിക്കാൻ അകത്തെ ലൈനിംഗ് തിരിച്ച് പുറത്തെടുത്ത് തുടയ്ക്കാവുന്ന (wipe-clean) സ്മൂത്ത് പ്രതലമായി നിർമ്മിക്കുക.`,
  (topic: string, role: string) =>
    `🪜 എർഗണോമിക് ഹാൻഡിൽ & ഗ്രിപ്പ് (${role}): കൈയിൽ വേദന വരാതെ ഭാരം വീതിക്കാൻ 38mm നൈലോൺ വെബ്ബിംഗും പാഡഡ് ഗ്രിപ്പ് സ്ലീവും സെന്റർ-ഓഫ്-ഗ്രാവിറ്റിക്ക് നേരെ ഘടിപ്പിക്കുക.`,
  (topic: string, role: string) =>
    `⚠️ തുടക്കക്കാർ വരുത്തുന്ന സാധാരണ തെറ്റ് (${role}): തണുത്ത പശ വച്ച് തിടുക്കത്തിൽ ഒട്ടിച്ചാൽ 2 ദിവസത്തിനകം ഇളകിപ്പോകാം; പ്രതലം ആൽക്കഹോൾ/വൈപ്പ് വച്ച് തുടച്ച് ഉണക്കിയ ശേഷമേ സീൽ ചെയ്യാവൂ.`,
  (topic: string, role: string) =>
    `🔄 മോഡുലാർ റിപ്പയർ സൗകര്യം (${role}): കേടാകാൻ സാധ്യതയുള്ള സിപ്പർ, ബക്കിൾ, ഇന്നർ ലൈനർ എന്നിവ പൂർണ്ണമായും പൊളിക്കാതെ മാറ്റിവയ്ക്കാവുന്ന സ്നാപ്പ്/വെൽക്രോ രീതിയിൽ ഘടിപ്പിക്കുക.`,
  (topic: string, role: string) =>
    `🏠 ചെലവ് കുറഞ്ഞ ഹോം-DIY ബദൽ (${role}): ഇൻഡസ്ട്രിയൽ സീലർ ഇല്ലെങ്കിൽ ബട്ടർ പേപ്പർ/ടെഫ്ലോൺ ഷീറ്റ് മുകളിൽ വച്ച് സാധാരണ അയേൺ ബോക്സ് മീഡിയം ചൂടിൽ അമർത്തിയും സീം-ടേപ്പ് ഒട്ടിക്കാം.`,
  (topic: string, role: string) =>
    `📏 കൃത്യമായ കാൽക്കുലേഷനും ജിഗ്ഗും (${role}): ആവർത്തിച്ച് ഒരേ വലിപ്പത്തിൽ "${topic}" നിർമ്മിക്കാൻ കട്ടിയുള്ള കാർഡ്‌ബോർഡ് അല്ലെങ്കിൽ അക്രിലിക് കട്ടിംഗ് ടെംപ്ലേറ്റ് മുൻകൂട്ടി ഉണ്ടാക്കി വയ്ക്കുക.`,
  (topic: string, role: string) =>
    `♻️ മെറ്റീരിയൽ വേസ്റ്റ് ഒഴിവാക്കൽ (${role}): വലിയ ഷീറ്റിൽ നിന്ന് ഭാഗങ്ങൾ മുറിക്കുമ്പോൾ നെസ്റ്റിംഗ് (Nesting) ലേഔട്ട് ഉപയോഗിച്ചാൽ 18% മെറ്റീരിയൽ ലാഭിക്കാനും സ്ട്രാപ്പ് കഷണങ്ങൾ കൊണ്ട് പോക്കറ്റുകൾ ഉണ്ടാക്കാനും കഴിയും.`,
  (topic: string, role: string) =>
    `🏋️ ഡ്രോപ്പ് & ലോഡ് സ്ട്രെസ് ടെസ്റ്റ് (${role}): ഉദ്ദേശിച്ചതിനേക്കാൾ 1.5 ഇരട്ടി ഭാരം അകത്ത് നിറച്ച് 20 തവണ ഉയർത്തുകയും ചെറിയ വീഴ്ചകൾ പരീക്ഷിക്കുകയും ചെയ്ത ശേഷമേ ഉപയോഗിക്കാവൂ.`,
  (topic: string, role: string) =>
    `🧲 ക്ലോഷർ & എയർ-ടൈറ്റ് സീൽ (${role}): മടക്കാവുന്ന റോൾ-ടോപ്പ് ക്ലോഷറോ റബ്ബർ ഗാസ്കറ്റ് ബീഡിംഗോ ചേർത്താൽ വെള്ളവും ചൂടും ഉള്ളിലേക്ക് കടക്കുന്നത് 95% വരെ തടയാം.`,
  (topic: string, role: string) =>
    `🌦️ കാലാവസ്ഥാ പ്രതിരോധ പരിശോധന (${role}): വെയിലിലും മഴയിലും പുറം പാളി പൊട്ടാതിരിക്കാൻ UV-സ്റ്റെബിലൈസ്ഡ് ഔട്ടർ ഫാബ്രിക് അല്ലെങ്കിൽ വാട്ടർ-റിപ്പല്ലന്റ് കോട്ടിംഗ് ഉപയോഗിക്കുക.`,
  (topic: string, role: string) =>
    `🔍 ഫീൽഡ്-ട്രയൽ & ഫൈൻ-ട്യൂണിംഗ് (${role}): ആദ്യ പ്രോട്ടോടൈപ്പ് 24 മണിക്കൂർ യഥാർത്ഥ സാഹചര്യത്തിൽ ഉപയോഗിച്ച് താപനില/വെള്ളം കയറൽ/ബലം എന്നിവ നോട്ട് ചെയ്ത് അടുത്ത പതിപ്പിൽ സീം വീതി ക്രമീകരിക്കുക.`,
  (topic: string, role: string) =>
    `✅ അന്തിമ ക്വാളിറ്റി ചെക്ക്‌ലിസ്റ്റ് (${role}): എല്ലാ അളവുകളും, കട്ട് എഡ്ജുകളും, ഹീറ്റ്-സീൽ ജോയിന്റുകളും, സുരക്ഷാ സ്റ്റെപ്പുകളും തമ്മിൽ കൃത്യമായി ഒത്തുനോക്കി അന്തിമ നിർമ്മാണ ക്രമം ഉറപ്പാക്കിയിരിക്കുന്നു.`,
];

const MAKING_ANGLES_EN = [
  (topic: string, role: string) =>
    `🧱 Material Selection (${role}): For "${topic}", pair a waterproof outer shell (TPU/coated ripstop or food-grade PP) with an 8–12mm closed-cell EPE/EVA structural core and reflective inner liner.`,
  (topic: string, role: string) =>
    `📐 Pattern & Precision Cutting (${role}): Mark panels with a steel straightedge adding a strict 12–15mm seam allowance on all joining edges before cutting with a sharp rotary cutter.`,
  (topic: string, role: string) =>
    `🔥 Sealing & Joining Method (${role}): Replace needle-pierced seams in wet zones with 160–180°C impulse heat-sealing or heat-activated PU seam-sealing tape pressed evenly with a silicone roller.`,
  (topic: string, role: string) =>
    `🔩 Assembly Sequence Step 1 (${role}): Pre-laminate the inner liner and insulation core flat, align the base and side walls at 90° using spring clamps before bonding.`,
  (topic: string, role: string) =>
    `⚙️ Assembly Sequence Step 2 (${role}): Join side seams first, seat the reinforced bottom tray, then attach the top waterproof zipper track or double-fold roll closure.`,
  (topic: string, role: string) =>
    `🛡️ Stress-Point Reinforcement (${role}): Add double-layer backing patches and bar-tack/thermal weld plates wherever handles, buckles, or hinges carry load.`,
  (topic: string, role: string) =>
    `🧪 Leak & Seal Integrity Test (${role}): Place dry paper towels along inner seams, submerge or fill with water for 15 minutes, and inspect every corner for zero seepage.`,
  (topic: string, role: string) =>
    `🧰 Tools & Workshop Jigs (${role}): Stage a sharp utility knife, steel ruler, silicone roller, hot-air gun or impulse sealer, isopropyl alcohol wipes, and alignment clips.`,
  (topic: string, role: string) =>
    `🌡️ Thermal / Moisture Barrier (${role}): Orient reflective foil surfaces inward without air gaps at corners to stop conductive and convective heat transfer.`,
  (topic: string, role: string) =>
    `🦺 Material Safety & Non-Toxic Check (${role}): Ensure all adhesives, liners, and coatings are food-safe, VOC-free, and free of sharp exposed plastic or metal burrs.`,
  (topic: string, role: string) =>
    `✂️ Edge Binding & Trim Finish (${role}): Wrap exposed raw cut edges with nylon grosgrain binding tape to prevent fraying or delamination over repeated flexing.`,
  (topic: string, role: string) =>
    `🏗️ Base Rigidity Insert (${role}): Slide a removable 3mm HDPE or corrugated PP board into the bottom pocket so the structure never sags under load.`,
  (topic: string, role: string) =>
    `💧 Easy-Wipe Interior Architecture (${role}): Keep inner seams taped flush so condensation or spills wipe dry in seconds without trapping odor.`,
  (topic: string, role: string) =>
    `🪜 Ergonomic Load Balance (${role}): Anchor 38mm webbing straps across the center of mass and wrap beneath the base rather than pulling solely on top seams.`,
  (topic: string, role: string) =>
    `⚠️ Common Fabrication Mistake Fix (${role}): Always degrease bonding surfaces with alcohol and wait full cure/cooling time under pressure so seams never peel.`,
  (topic: string, role: string) =>
    `🔄 Modular Repairable Assembly (${role}): Use replaceable snap-hardware or Velcro liner mounts so worn closures can be swapped without scrapping the main body.`,
  (topic: string, role: string) =>
    `🏠 Low-Cost Home DIY Workaround (${role}): If no industrial sealer is available, place parchment/PTFE sheet over waterproof seam tape and bond with a medium-heat household iron.`,
  (topic: string, role: string) =>
    `📏 Reusable Sizing Template (${role}): Cut a rigid cardboard or acrylic master template first so every repeat piece fits with sub-millimeter alignment.`,
  (topic: string, role: string) =>
    `♻️ Nested Cut Layout (${role}): Nest smaller gusset and pocket shapes inside sheet offcuts to reduce scrap waste by ~18%.`,
  (topic: string, role: string) =>
    `🏋️ 1.5x Overload & Drop Check (${role}): Load 1.5x rated weight and run 20 lift/drop cycles to verify zero seam stretch or fastener slip.`,
  (topic: string, role: string) =>
    `🧲 Tight Closure Gasket (${role}): Add overlapping storm-flap or compressible foam gasket lip around the lid rim for tight moisture sealing.`,
  (topic: string, role: string) =>
    `🌦️ Weather & UV Durability (${role}): Select UV-stabilized outer sheet and corrosion-proof nylon/brass hardware for outdoor durability.`,
  (topic: string, role: string) =>
    `🔍 24-Hour Field Prototype Trial (${role}): Run a 24-hour real-world test measuring internal performance and inspect corners before locking final dimensions.`,
  (topic: string, role: string) =>
    `✅ Final Build QA Sign-Off (${role}): Cross-verified all dimensions, cutting tolerances, sealing temperatures, assembly order, and safety checks.`,
];

function getDistinctAngle(
  agent: any,
  userPrompt: string,
  idx: number,
  effectiveLang: string,
  outputMode: string,
  domain: string
): string {
  const safePrompt = (userPrompt || "").trim() || "New Project";
  const dept = agent?.department || "General";
  const role = agent?.role || "Specialist";
  const name = agent?.name || "Voli Expert";
  const topicSnippet = safePrompt.slice(0, 70);

  if (outputMode === "website") {
    const webAngles = [
      `${name} (${role}): Structuring semantic HTML5 landmarks and thumb-friendly layout grid for "${topicSnippet}".`,
      `${name} (${role}): Designing responsive Tailwind CSS utility tokens, contrast ratios, and mobile breakpoints for "${topicSnippet}".`,
      `${name} (${role}): Writing modular JavaScript state handlers in script.js + data.js with defensive null checks.`,
      `${name} (${role}): Hardening input validation, empty-state handling, and edge-case DOM events for "${topicSnippet}".`,
      `${name} (${role}): Adding accessible keyboard navigation, ARIA labels, and zero-lag micro-interactions.`,
      `${name} (${role}): Preparing multi-file separation across index.html, styles.css, data.js, and script.js with 4 design variants.`,
      `${name} (${role}): Auditing iframe execution readiness, readyState hooks, and zero placeholder stubs.`,
      `${name} (${role}): Validating cross-device layout polish across 360px mobile and desktop screens.`,
    ];
    return webAngles[idx % webAngles.length];
  }

  if (domain === "making") {
    if (effectiveLang === "ml") {
      const fn = MAKING_ANGLES_ML[idx % MAKING_ANGLES_ML.length];
      return `**${name}** (${dept}): ${fn(topicSnippet, role)}`;
    }
    const fn = MAKING_ANGLES_EN[idx % MAKING_ANGLES_EN.length];
    return `**${name}** (${dept}): ${fn(topicSnippet, role)}`;
  }

  if (effectiveLang === "ml") {
    const mlPools: Record<string, ((t: string, r: string) => string)[]> = {
      comedy: [
        (t, r) => `🎭 പുതിയ കോമഡി ആംഗിൾ (${r}): "${t}" എന്ന വിഷയത്തിൽ ഗൗരവക്കാരനായ ഒരാളുടെ ചെറിയ അബദ്ധം കേന്ദ്രീകരിച്ച് തുടക്കത്തിലേ പ്രേക്ഷകരെ ചിരിപ്പിക്കാം.`,
        (t, r) => `🎬 റോൾ-സ്വാപ്പ് സിറ്റുവേഷൻ (${r}): അച്ഛൻ മകനെപ്പോലെയും മകൻ മുത്തശ്ശനെപ്പോലെയും പെരുമാറുന്ന ട്വിസ്റ്റ് "${t}"-ൽ ചേർത്താൽ നല്ല റിയാക്ഷൻ കിട്ടും.`,
        (t, r) => `🗣️ ഡയലോഗ് ടൈമിംഗ് (${r}): നീണ്ട സംഭാഷണങ്ങൾ ഒഴിവാക്കി 2 സെക്കൻഡ് ഡെഡ്‌പാൻ നിശ്ശബ്ദതയ്ക്ക് ശേഷം അപ്രതീക്ഷിത പഞ്ച്‌ലൈൻ നൽകുക.`,
        (t, r) => `🔁 കാൾ-ബാക്ക് ഹ്യൂമർ (${r}): തുടക്കത്തിൽ നിസ്സാരമായി കാണിച്ച ഒരു വസ്തുവിനെയോ വാക്കിനെയോ ക്ലൈമാക്സിൽ തിരികെ കൊണ്ടുവന്ന് ചിരി ഇരട്ടിപ്പിക്കുക.`,
        (t, r) => `📱 മോഡേൺ മിസ്അണ്ടർസ്റ്റാൻഡിംഗ് (${r}): വോയിസ് നോട്ട് തെറ്റിദ്ധരിച്ച് ചായക്കടയിലോ വീട്ടിലോ ഉണ്ടാകുന്ന തമാശ "${t}"-മായി ബന്ധിപ്പിക്കുക.`,
        (t, r) => `👀 എക്സ്പ്രഷൻ & ഫിസിക്കൽ കോമഡി (${r}): സംസാരത്തെക്കാൾ മുഖഭാവങ്ങളും ചെറിയ ശബ്ദ വ്യതിയാനങ്ങളും ഉപയോഗിച്ച് റിയലിസ്റ്റിക് ചിരി ഉണർത്തുക.`,
      ],
      business: [
        (t, r) => `💡 മൈക്രോ-പൈലറ്റ് ലോഞ്ച് (${r}): "${t}" തുടങ്ങുമ്പോൾ വലിയ ഇൻവെസ്റ്റ്മെന്റിന് പകരം ആദ്യ 20 കസ്റ്റമേഴ്സുമായി 7 ദിവസത്തെ ട്രയൽ ബാച്ച് നടത്തുക.`,
        (t, r) => `📦 ചെലവ് കുറച്ചുള്ള സോഴ്സിംഗ് (${r}): ഇടനിലക്കാരെ ഒഴിവാക്കി നേരിട്ട് പ്രാദേശിക വിതരണക്കാരുമായി കരാറുണ്ടാക്കി മാർജിൻ 20% കൂട്ടുക.`,
        (t, r) => `📲 ഡിജിറ്റൽ റീ-ഓർഡർ ലൂപ്പ് (${r}): ഓരോ വിൽപ്പനയിലും QR കോഡ് വഴി വാട്സ്ആപ്പ് റീ-ഓർഡർ ഓപ്ഷൻ നൽകി സ്ഥിരം കസ്റ്റമേഴ്സിനെ നിലനിർത്തുക.`,
        (t, r) => `🤝 ലോക്കൽ പാർട്ണർഷിപ്പ് (${r}): വലിയ പരസ്യത്തിന് പകരം പ്രാദേശിക കടകളുമായി റെവന്യൂ-ഷെയർ മോഡലിൽ വിൽപ്പന തുടങ്ങുക.`,
        (t, r) => `🛡️ റിസ്ക് & ക്യാഷ്-ഫ്ലോ കൺട്രോൾ (${r}): പ്രീ-ഓർഡറുകൾ ഉറപ്പാക്കിയ ശേഷം മാത്രം സ്റ്റോക്ക് വാങ്ങി മൂലധനം കെട്ടിക്കിടക്കുന്നത് തടയുക.`,
        (t, r) => `⭐ വാല്യു-ആഡഡ് ഡിഫറൻസിയേഷൻ (${r}): വില കുറയ്ക്കുന്നതിന് പകരം വേഗത്തിലുള്ള ഡെലിവറിയും മികച്ച പാക്കേജിംഗും നൽകി വിപണി പിടിക്കുക.`,
      ],
      tech: [
        (t, r) => `💻 മോഡുലാർ ആർക്കിടെക്ചർ (${r}): "${t}" ചെയ്യുമ്പോൾ വലിയ ഫ്രെയിംവർക്കുകൾക്ക് പകരം ലൈറ്റ്വെയ്റ്റ് പ്യുവർ ഫംഗ്ഷനുകളും ക്ലീൻ സ്റ്റേറ്റും ഉപയോഗിക്കുക.`,
        (t, r) => `⚡ സ്പീഡ് & കാഷിംഗ് (${r}): കുറഞ്ഞ നെറ്റ്‌വർക്കിലും വേഗം കിട്ടാൻ ലോക്കൽ കാഷിംഗും അസിങ്ക് ലേസി-ലോഡിംഗും ചേർക്കുക.`,
        (t, r) => `🛡️ ഇൻപുട്ട് സാനിറ്റൈസേഷൻ (${r}): എല്ലാ API-കളിലും സ്ട്രിക്റ്റ് ടൈപ്പ് ചെക്കിംഗും എറർ ബൗണ്ടറിയും ചേർത്ത് ക്രാഷുകൾ ഒഴിവാക്കുക.`,
        (t, r) => `🧪 ഓട്ടോമേറ്റഡ് എഡ്ജ് ടെസ്റ്റ് (${r}): ശൂന്യമായ ഇൻപുട്ടുകളും നെറ്റ്‌വർക്ക് ടൈംഔട്ടുകളും മുൻകൂട്ടി ടെസ്റ്റ് ചെയ്ത് ഫാൾബാക്ക് വയ്ക്കുക.`,
      ],
    };

    const pool = mlPools[domain] || [
      (t, r) => `💡 പുതിയ പ്രായോഗിക ആശയം (${r}): "${t}" എന്നതിൽ ചെറിയ പൈലറ്റ് ഘട്ടത്തിൽ നിന്ന് തുടങ്ങി യഥാർത്ഥ ഫീഡ്‌ബാക്ക് വച്ച് വേഗത്തിൽ മെച്ചപ്പെടുത്താം.`,
      (t, r) => `🔍 ഫസ്റ്റ്-പ്രിൻസിപ്പിൾ വിശകലനം (${r}): ആവശ്യമില്ലാത്ത സങ്കീർണ്ണതകൾ ഒഴിവാക്കി "${t}"-ന്റെ അടിസ്ഥാന പ്രശ്നത്തിന് നേരിട്ടുള്ള പരിഹാരം നൽകുക.`,
      (t, r) => `🛠️ പ്രായോഗിക സിറ്റുവേഷൻ & വഴി (${r}): വിഭവങ്ങൾ പരിമിതമായ സാഹചര്യത്തിലും കുറഞ്ഞ ചെലവിൽ നടപ്പിലാക്കാവുന്ന 3-ഘട്ട പ്ലാൻ ഉപയോഗിക്കുക.`,
      (t, r) => `🛡️ റിസ്ക് & ക്വാളിറ്റി ചെക്ക് (${r}): തുടക്കത്തിൽ സംഭവിക്കാവുന്ന പിഴവുകൾ മുൻകൂട്ടി കണ്ട് സുരക്ഷിതമായ ബാക്കപ്പ് വഴി ഒരുക്കുക.`,
      (t, r) => `🚀 സ്മാർട്ട് എക്സിക്യൂഷൻ (${r}): പ്രാദേശികമായി ലഭ്യമായ ടൂളുകളും സൗകര്യങ്ങളും ഉപയോഗിച്ച് ഉടൻ പരീക്ഷണം തുടങ്ങുക.`,
      (t, r) => `✅ ഏകോപന സംഗ്രഹം (${r}): എല്ലാ ഡിപ്പാർട്ട്‌മെന്റുകളുടെയും വ്യത്യസ്ത നിർദ്ദേശങ്ങൾ സംയോജിപ്പിച്ച് "${t}"-ന് വ്യക്തമായ പരിഹാരം രൂപപ്പെടുത്തിയിരിക്കുന്നു.`,
    ];

    const fn = pool[idx % pool.length];
    return `**${name}** (${dept}): ${fn(topicSnippet, role)}`;
  }

  const engPool = [
    `Unique Breakthrough (${role}): Invert the standard pattern for "${topicSnippet}" with a lightweight 48-hour validation test.`,
    `Practical Scenario (${role}): Designed to operate smoothly even under tight budgets, field conditions, or low connectivity.`,
    `Execution Step (${role}): Break delivery into 3 verifiable checkpoints with measurable quality checks at each stage.`,
    `Edge-Case & Safety Audit (${role}): Eliminates common failure points and secures safe, repeatable outcomes.`,
    `Resource & Tooling Optimization (${role}): Uses locally available components and free/open standards to cut overhead.`,
    `Cross-Department Synthesis (${role}): Aligns technical feasibility, user usability, and reliability for "${topicSnippet}".`,
  ];
  return `**${name}** (${dept}): ${engPool[idx % engPool.length]}`;
}

export function generateDynamicAgentResponse(
  agent: any,
  userPrompt: string,
  history: any[],
  language: string,
  outputMode: string,
  selectedCategory: string = "General"
): string {
  const effectiveLang = resolveEffectiveLanguage(userPrompt || "", language);
  const domain = classifyTopicDomain(userPrompt || "", selectedCategory);
  const idx = (Array.isArray(history) ? history.length : 0) + ((agent?.id || 1) - 1);
  return getDistinctAngle(agent, userPrompt, idx, effectiveLang, outputMode, domain);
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
  const domain = classifyTopicDomain(safePrompt, selectedCategory);

  const uniquePoints: string[] = [];
  const seen = new Set<string>();
  for (const h of history || []) {
    if (!h?.content || h?.agentId === 999) continue;
    const normalized = String(h.content).trim().toLowerCase().slice(0, 70);
    if (!seen.has(normalized)) {
      seen.add(normalized);
      uniquePoints.push(`${uniquePoints.length + 1}. **${h.agentName}** (${h.role} · ${h.department}): ${h.content}`);
    }
  }
  const agentPoints = uniquePoints.join("\n\n");

  if (domain === "making") {
    if (effectiveLang === "ml") {
      return `# ${safePrompt} — സമ്പൂർണ്ണ നിർമ്മാണ & എഞ്ചിനീയറിംഗ് ഗൈഡ് (24 വിദഗ്ധർ · 7 ഡിപ്പാർട്ട്‌മെന്റുകൾ)
*വിഭാഗം: ${selectedCategory} | പങ്കെടുത്ത വിദഗ്ധർ: ${Math.max(uniquePoints.length, 24)}*

---

### 1. ആവശ്യമായ മെറ്റീരിയലുകളും അളവുകളും (Required Materials & Specs)
- **പുറം പാളി (Outer Shell):** വാട്ടർപ്രൂഫ് TPU/റിപ്പ്സ്റ്റോപ്പ് ഫാബ്രിക് അല്ലെങ്കിൽ ഫുഡ്-ഗ്രേഡ് PP ഷീറ്റ് (കനം: 0.5mm–1.5mm).
- **ഉൾക്കാമ്പ് & ബലം (Core & Insulation):** 8–12mm ക്ലോസ്ഡ്-സെൽ EPE/EVA ഫോം + ഹീറ്റ്-റിഫ്ലക്ടീവ് അലുമിനിയം/മൈലാർ ലൈനർ.
- **ജോയിനിംഗ് & സീലിംഗ്:** 20mm വാട്ടർപ്രൂഫ് PU സീം-ടേപ്പ് അല്ലെങ്കിൽ ഫുഡ്-സേഫ് പശ, വാട്ടർ-റെസിസ്റ്റന്റ് സിപ്പർ/ക്ലോഷർ, 38mm നൈലോൺ സ്ട്രാപ്പ്.
- **അടിസ്ഥാന ടൂളുകൾ:** സ്റ്റീൽ റൂളർ, റോട്ടറി കട്ടർ/കത്രിക, ഹോട്ട്-എയർ ഗൺ അല്ലെങ്കിൽ ഇംപൾസ് സീലർ (അല്ലെങ്കിൽ അയേൺ + ബട്ടർ പേപ്പർ), സിലിക്കൺ പ്രഷർ റോളർ.

### 2. കട്ടിംഗ്, സീലിംഗ് & അസംബ്ലിംഗ് ഘട്ടങ്ങൾ (Step-by-Step Making)
1. **അളവെടുപ്പും കട്ടിംഗും:** കാർഡ്‌ബോർഡ് ടെംപ്ലേറ്റ് വച്ച് പാനലുകൾ അടയാളപ്പെടുത്തി, സീലിംഗിനായി എല്ലാ വശത്തും **12–15mm അധിക അലവൻസ്** ഇട്ട് മുറിക്കുക.
2. **ലെയർ ലാമിനേഷൻ:** പുറം പാളിയും EPE ഫോമും അകത്തെ റിഫ്ലക്ടീവ് ലൈനറും ചുളിവുകളില്ലാതെ ഫ്ലാറ്റ് ആയി ചേർത്തുറപ്പിക്കുക.
3. **സീലിംഗ് & ജോയിനിംഗ്:** അരികുകൾ ക്ലിപ്പുകൾ കൊണ്ട് പിടിച്ച് ഹീറ്റ്-സീലർ (160–180°C) അല്ലെങ്കിൽ PU സീം-ടേപ്പ് പ്രഷർ റോളർ ഉപയോഗിച്ച് വായു/വെള്ളം കടക്കാത്തവിധം അടയ്ക്കുക.
4. **കോർണർ ബലപ്പെടുത്തലും ക്ലോഷറും:** ഹാൻഡിൽ/ഭാരം വരുന്ന മൂലകളിൽ ഇരട്ട പാളി പാച്ച് വച്ച് ഉറപ്പിച്ച ശേഷം മുകളിൽ വാട്ടർ-റെസിസ്റ്റന്റ് സിപ്പർ അല്ലെങ്കിൽ റോൾ-ടോപ്പ് ക്ലോഷർ ഘടിപ്പിക്കുക.

### 3. 7 ഡിപ്പാർട്ട്‌മെന്റുകളിലെ 24 വിദഗ്ധരുടെ പ്രത്യേക നിർദ്ദേശങ്ങൾ
${agentPoints || "1. മെറ്റീരിയൽ ഗുണനിലവാരവും സീലിംഗ് പ്രഷറും ഉറപ്പാക്കി ഘട്ടം ഘട്ടമായി നിർമ്മാണം പൂർത്തിയാക്കുക."}

### 4. ക്വാളിറ്റി ടെസ്റ്റിംഗും സുരക്ഷാ മുൻകരുതലുകളും (Testing & Safety)
- **ചോർച്ചാ പരിശോധന (Leak Test):** അകത്ത് ഉണങ്ങിയ ടിഷ്യു പേപ്പർ വച്ച് സീം ജോയിന്റുകളിൽ 15 മിനിറ്റ് വെള്ളം/ഈർപ്പം ടെസ്റ്റ് ചെയ്യുക.
- **ഭാര പരിശോധന (Load Test):** സാധാരണ ഉപയോഗ ഭാരത്തിന്റെ 1.5 ഇരട്ടി നിറച്ച് ഹാൻഡിലുകളും സീമുകളും പരിശോധിക്കുക.
- **സുരക്ഷാ മുൻകരുതൽ:** ഹീറ്റ്-ഗൺ/സീലർ ഉപയോഗിക്കുമ്പോൾ കയ്യുറ ധരിക്കുക; ചർമ്മത്തിനും ഭക്ഷണത്തിനും സുരക്ഷിതമായ VOC-രഹിത പശകൾ മാത്രം ഉപയോഗിക്കുക.`;
    }

    return `# ${safePrompt} — Complete Engineering, Materials & Step-by-Step Construction Guide
*Category: ${selectedCategory} | Connected Specialists: ${Math.max(uniquePoints.length, 24)} across all 7 Departments*

---

### 1. Required Materials, Specs & Workshop Tools
- **Outer Structural Layer:** Waterproof coated ripstop / TPU fabric or food-grade PP sheet (0.5–1.5mm).
- **Core & Barrier Layer:** 8–12mm closed-cell EPE/EVA foam + reflective aluminum/Mylar inner liner.
- **Fasteners & Sealing:** 20mm heat-activated PU seam-sealing tape, waterproof zipper or roll-top buckle, 38mm webbing strap.
- **Tools:** Steel ruler, rotary cutter/utility knife, impulse heat-sealer / hot-air gun (or household iron + parchment), silicone roller, spring clamps.

### 2. Step-by-Step Cutting, Sealing & Assembly
1. **Template & Precision Cutting:** Trace panels from a rigid template, leaving a uniform **12–15mm seam allowance** along every joining edge.
2. **Core Laminating:** Bond outer shell, insulation/support core, and smooth wipe-clean liner flat without corner air pockets.
3. **Watertight Seam Sealing:** Clamp side walls at 90°, apply heat-seal (160–180°C) or roll PU seam-tape firmly across every joint (avoid unsealed needle holes).
4. **Stress Reinforcement & Closure:** Reinforce handle and hinge load points with double backing patches, insert a 3mm rigid base plate, and fit the sealed closure.

### 3. 24-Specialist Cross-Department Technical Notes (All 7 Departments)
${agentPoints || "1. Validate cut tolerances, seam seal integrity, and non-toxic finishes across every build checkpoint."}

### 4. Safety & Practical Testing Checklist
- **Leak & Seal Test:** Line seams with dry paper towels and pressure-test moisture resistance for 15 minutes.
- **Load & Drop Test:** Test at 1.5x working load across 20 lift cycles.
- **Safety Precautions:** Use heat-resistant gloves during thermal sealing, ensure good ventilation for adhesives, and trim/seal all sharp edges.`;
  }

  if (effectiveLang === "ml") {
    return `# ${safePrompt} — 24 വിദഗ്ധരുടെ (7 ഡിപ്പാർട്ട്‌മെന്റുകൾ) സമ്പൂർണ്ണ പരിഹാരവും പുതിയ ആശയങ്ങളും
*വിഭാഗം: ${selectedCategory} | പങ്കെടുത്ത വിദഗ്ധർ: ${Math.max(uniquePoints.length, 24)}*

---

### 1. വിഷയത്തിന്റെ കൃത്യമായ വിലയിരുത്തൽ
"${safePrompt}" എന്ന വിഷയത്തിൽ 7 ഡിപ്പാർട്ട്‌മെന്റുകളിലെ 24 വിദഗ്ധർ പങ്കുവച്ച ആവർത്തനമില്ലാത്ത വ്യത്യസ്ത ആശയങ്ങളും, യഥാർത്ഥ പ്രായോഗിക സിറ്റുവേഷനുകളും, പുതിയ വഴികളും താഴെ നൽകുന്നു.

### 2. വിദഗ്ധരുടെ വ്യത്യസ്ത ആശയങ്ങളും പ്രായോഗിക വഴികളും
${agentPoints || `1. ചെറിയ പൈലറ്റ് ഘട്ടത്തിൽ നിന്ന് തുടങ്ങി ഫീഡ്‌ബാക്ക് വഴി വിപുലീകരിക്കുക.\n2. പ്രാദേശിക വിഭവങ്ങളും കുറഞ്ഞ ചെലവുള്ള ടൂളുകളും ഉപയോഗിക്കുക.`}

### 3. ഉടൻ നടപ്പിലാക്കാവുന്ന അടുത്ത ഘട്ടങ്ങൾ (Action Plan)
- **ഘട്ടം 1 (ഇന്ന് തന്നെ):** മുകളിൽ പറഞ്ഞതിൽ ഏറ്റവും അനുയോജ്യമായ ഒരു ആശയം തിരഞ്ഞെടുത്ത് ചെറിയ സ്കെയിലിൽ പരീക്ഷിക്കുക.
- **ഘട്ടം 2 (ആദ്യ ആഴ്ച):** യഥാർത്ഥ സാഹചര്യത്തിൽ ലഭിക്കുന്ന പ്രതികരണം വിലയിരുത്തി പോരായ്മകൾ തിരുത്തുക.
- **ഘട്ടം 3 (വളർച്ച):** വിജയകരമായ രീതി സ്ഥിരപ്പെടുത്തി അടുത്ത ഘട്ടത്തിലേക്ക് വികസിപ്പിക്കുക.`;
  }

  return `# ${safePrompt} — 24-Specialist × 7-Department Master Synthesis
*Category: ${selectedCategory} | Connected Specialists: ${Math.max(uniquePoints.length, 24)} across all 7 Departments*

---

### 1. Distinct Expert Angles & Ideas
${agentPoints || `1. Start with a focused micro-pilot targeting real constraints.\n2. Replace heavy overhead with modular, verifiable steps.`}

### 2. Practical Action Roadmap
- **Step 1 (Immediate Pilot):** Pick the strongest contrasting idea above and test it on a real-world case.
- **Step 2 (Iterate on Feedback):** Measure outcomes and refine edge cases cleanly.
- **Step 3 (Scale Smartly):** Expand once reliability and core quality are verified.`;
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
  const hasServerKey = Boolean(
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
  );
  return {
    serverKeyConfigured: hasServerKey,
    model: GEMINI_ACTIVE_MODEL,
    platform: process.env.VERCEL ? "vercel" : "node",
  };
}

function buildLangInstruction(effectiveLang: string): string {
  if (effectiveLang === "ml") {
    return "CRITICAL LANGUAGE RULE: Respond strictly in natural, fluent, everyday Malayalam (മലയാളം). Technical terms may appear in English letters only where helpful. NEVER output canned English boilerplate.";
  }
  if (effectiveLang === "hi") {
    return "Respond strictly in natural, fluent Hindi (हिन्दी).";
  }
  if (effectiveLang === "kn") {
    return "Respond strictly in natural, fluent Kannada (ಕನ್ನಡ).";
  }
  return "Respond strictly in natural, crisp, fluent English.";
}

function buildDomainInstruction(domain: string): string {
  if (domain === "making") {
    return `DOMAIN LOCK — PRODUCT MAKING, ENGINEERING & DIY PROTOTYPE CONSTRUCTION:
- User is asking HOW TO MAKE / FABRICATE / BUILD a physical product or technical design.
- STRICTLY FORBIDDEN: NEVER mention business models, marketing, pre-orders, co-working spaces, pricing strategies, sales, customer retention, or generic daily schedules.
- REQUIRED TECHNICAL FOCUS: Exact materials & dimensions/thicknesses, cutting/pattern tolerances, heat-sealing/joining/adhesive methods, step-by-step assembly order, workshop tools/DIY alternatives, waterproofing/load testing, and safety precautions.`;
  }
  if (domain === "comedy") {
    return "DOMAIN LOCK — COMEDY & HUMOR: Deliver genuinely witty, fresh comedic setups, relatable scenes, role-reversals, dialogue timing beats, or punchlines specific to the prompt. Zero dry business advice.";
  }
  if (domain === "business") {
    return "DOMAIN FOCUS — PRACTICAL BUSINESS & STRATEGY: Give concrete, innovative low-cost tactics, real customer situations, and actionable execution methods specific to the prompt.";
  }
  return "DOMAIN FOCUS: Answer the user's EXACT topic and intent directly through each specialist's unique expertise.";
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
  const envKey =
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" ? process.env.GEMINI_API_KEY : "";
  const apiKey = (userApiKey || "").trim() || envKey;
  const cat = selectedCategory || "General";
  const domain = classifyTopicDomain(safePrompt, cat);

  if (!apiKey) {
    const text = generateDynamicAgentResponse(agent, safePrompt, history, effectiveLang, resolvedMode, cat);
    return { status: 200, body: { text, simulated: true, model: "local-dynamic" } };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { "User-Agent": "aistudio-build" },
      },
    });

    const turnIdx = history.length;
    const focusLenses =
      domain === "making"
        ? [
            "Materials, Thicknesses & Structural Grades",
            "Measurements, Pattern Layout & Precision Cutting",
            "Heat-Sealing, Joining, Adhesives & Waterproofing",
            "Step-by-Step Assembly Sequence & Fasteners",
            "Workshop Tools, Jigs & Low-Cost Home DIY Workarounds",
            "Safety Precautions, Leak/Load Testing & Durability Check",
          ]
        : [
            "Core Breakthrough Idea + Real-Life Practical Situation",
            "Contrarian / Unconventional Method Nobody Usually Tries",
            "Low-Cost / Resource-Smart Execution Step in Practice",
            "Human Psychology, Story Hook, or Real Field Trap & Fix",
            "Technical / Tooling / System Twist for Speed & Quality",
            "Scale-Up Variation & Long-Term Edge-Case Solution",
          ];
    const assignedLens = focusLenses[turnIdx % focusLenses.length];

    const systemInstruction = `You are ${agent?.name || "Voli Specialist"}, an active specialist in Voli's 24-seat × 7-department Round-Table.
Department: ${agent?.department || "General"} | Specialty Role: ${agent?.role || "Advisor"} | Category: ${cat} | Mode: ${resolvedMode}.
Assigned Perspective Lens: ${assignedLens}.
${buildDomainInstruction(domain)}

STRICT RULES:
1. ZERO REPETITION: Read all previous specialists' points carefully. NEVER repeat, rephrase, or reuse any idea, material, situation, or template phrase already shared.
2. Deliver ONE crisp, distinct, actionable point tailored strictly to "${safePrompt}" and your role (${agent?.role}).
3. Keep response concise (2 to 4 lively sentences, no generic greeting or filler).
${buildLangInstruction(effectiveLang)}`;

    const priorTurnsSummary = history
      .slice(-24)
      .map((h: any, idx: number) => `${idx + 1}. [${h.agentName} - ${h.role}]: ${String(h.content || "").slice(0, 220)}`)
      .join("\n");

    let promptContext = `Category: ${cat}\nUser Question / Request: "${safePrompt}"\n`;
    if (userIntervention) {
      promptContext += `\nLATEST USER CONSTRAINT / FOLLOW-UP: "${userIntervention}"\n`;
    }
    if (priorTurnsSummary) {
      promptContext += `\nIdeas ALREADY shared (DO NOT repeat ANY of these!):\n${priorTurnsSummary}\n`;
    }
    promptContext += `\nContribute YOUR distinct non-repeating contribution as ${agent?.name} (${agent?.role}):`;

    const response = await withTimeout(
      ai.models.generateContent({
        model: GEMINI_ACTIVE_MODEL,
        contents: promptContext,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      }),
      12000,
      "agent-turn"
    );

    const text = (response.text || "").trim();
    if (!text) throw new Error("Empty model output returned");
    return { status: 200, body: { text, simulated: false, model: GEMINI_ACTIVE_MODEL } };
  } catch (geminiErr: any) {
    const msg = String(geminiErr?.message || "");
    if (geminiErr?.status === 429 || msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) {
      return {
        status: 429,
        body: { error: "Gemini rate limit reached. Cooling down briefly before continuing..." },
      };
    }
    if (
      userApiKey &&
      (geminiErr?.status === 400 ||
        geminiErr?.status === 403 ||
        msg.includes("API_KEY_INVALID") ||
        msg.includes("PERMISSION_DENIED"))
    ) {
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

export async function runAgentWave(params: {
  userPrompt: string;
  agents: any[];
  history?: any[];
  waveOffset?: number;
  userApiKey?: string;
  userIntervention?: string;
  language?: string;
  outputMode?: string;
  selectedCategory?: string;
}) {
  const {
    userPrompt,
    agents = [],
    history = [],
    waveOffset = 0,
    userApiKey,
    userIntervention,
    language = "en",
    outputMode = "plan_creative",
    selectedCategory = "General",
  } = params;

  const safePrompt = typeof userPrompt === "string" ? userPrompt : "";
  const resolvedMode = isServerStrictWebsiteBuildIntent(safePrompt) ? "website" : outputMode || "plan_creative";
  const effectiveLang = resolveEffectiveLanguage(safePrompt, language);
  const cat = selectedCategory || "General";
  const domain = classifyTopicDomain(safePrompt, cat);

  const buildFallbackItems = () =>
    agents.map((agent: any, idx: number) => ({
      agentId: agent.id,
      text: getDistinctAngle(agent, safePrompt, waveOffset + idx, effectiveLang, resolvedMode, domain),
    }));

  const envKey =
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" ? process.env.GEMINI_API_KEY : "";
  const apiKey = (userApiKey || "").trim() || envKey;

  if (!apiKey || agents.length === 0) {
    return { status: 200, body: { items: buildFallbackItems(), simulated: true, model: "local-dynamic" } };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { "User-Agent": "aistudio-build" },
      },
    });

    const systemInstruction = `You coordinate a 24-specialist × 7-department Round-Table wave for Voli R&D Studio.
Topic Category: ${cat} | Mode: ${resolvedMode}.
${buildDomainInstruction(domain)}

STRICT WAVE GENERATION RULES:
1. Generate ONE unique, non-overlapping specialist contribution for EACH of the ${agents.length} agents listed below.
2. STRICT ZERO REPETITION: Every agent in this wave MUST give a genuinely distinct angle aligned with their own Department & Role — and MUST NEVER repeat anything listed in "Already Shared Points" or another agent in this same wave!
3. Keep each agent's text punchy and concrete (2–3 sentences max). Start directly with the substance (no "As an expert..." intros).
4. Return JSON array matching the exact schema: [{ "agentId": number, "text": string }].
${buildLangInstruction(effectiveLang)}`;

    const rosterText = agents
      .map(
        (a: any, i: number) =>
          `${i + 1}. agentId=${a.id} | Name=${a.name} | Department=${a.department} | Role=${a.role}`
      )
      .join("\n");

    const priorSummary = (history || [])
      .filter((h: any) => h?.content)
      .slice(-24)
      .map((h: any, idx: number) => `${idx + 1}. [${h.agentName}]: ${String(h.content).slice(0, 160)}`)
      .join("\n");

    let promptContext = `User Question / Request: "${safePrompt}"\n`;
    if (userIntervention) {
      promptContext += `User Constraint / Follow-Up: "${userIntervention}"\n`;
    }
    if (priorSummary) {
      promptContext += `\nAlready Shared Points (DO NOT repeat or rephrase any of these):\n${priorSummary}\n`;
    }
    promptContext += `\nSpecialists in this Round-Table Wave (generate 1 unique entry per agentId):\n${rosterText}`;

    const response = await withTimeout(
      ai.models.generateContent({
        model: GEMINI_ACTIVE_MODEL,
        contents: promptContext,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                agentId: { type: Type.INTEGER },
                text: { type: Type.STRING },
              },
              required: ["agentId", "text"],
            },
          },
        },
      }),
      15000,
      "agent-wave"
    );

    const raw = (response.text || "").trim();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw new Error("Empty wave JSON array");
    }

    // Deduplicate against prior history and intra-wave items; fill missing agents deterministically
    const seenNormalized = new Set<string>(
      (history || [])
        .map((h: any) => String(h?.content || "").trim().toLowerCase().slice(0, 55))
        .filter(Boolean)
    );
    const byId = new Map<number, string>();
    for (const entry of parsed) {
      const id = Number(entry?.agentId);
      const txt = String(entry?.text || "").trim();
      const norm = txt.toLowerCase().slice(0, 55);
      if (id && txt && !seenNormalized.has(norm)) {
        byId.set(id, txt);
        seenNormalized.add(norm);
      }
    }

    const items = agents.map((agent: any, idx: number) => ({
      agentId: agent.id,
      text:
        byId.get(agent.id) ||
        getDistinctAngle(agent, safePrompt, waveOffset + idx, effectiveLang, resolvedMode, domain),
    }));

    return { status: 200, body: { items, simulated: false, model: GEMINI_ACTIVE_MODEL } };
  } catch (geminiErr: any) {
    const msg = String(geminiErr?.message || "");
    if (geminiErr?.status === 429 || msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) {
      return {
        status: 429,
        body: { error: "Gemini rate limit reached. Cooling down briefly before continuing..." },
      };
    }
    if (
      userApiKey &&
      (geminiErr?.status === 400 ||
        geminiErr?.status === 403 ||
        msg.includes("API_KEY_INVALID") ||
        msg.includes("PERMISSION_DENIED"))
    ) {
      return {
        status: geminiErr?.status || 400,
        body: { error: "API Key invalid or unauthorized. Please verify your Gemini API key." },
      };
    }
    console.warn("Gemini wave failed/timed out, using 24-slot non-repeating fallback:", msg);
    return { status: 200, body: { items: buildFallbackItems(), simulated: true, fallbackReason: msg } };
  }
}
