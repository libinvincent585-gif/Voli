export type LearnerLangCode = 'ml' | 'en' | 'hi' | 'ta' | 'kn' | 'ar' | 'ja' | 'es' | 'fr';

export interface LanguageMeta {
  code: LearnerLangCode;
  name: string;
  nativeName: string;
  speechCode: string;
}

export const SUPPORTED_CLASS_LANGUAGES: LanguageMeta[] = [
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', speechCode: 'ml-IN' },
  { code: 'en', name: 'English', nativeName: 'English (ഇംഗ്ലീഷ്)', speechCode: 'en-US' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी (ഹിന്ദി)', speechCode: 'hi-IN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', speechCode: 'ta-IN' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', speechCode: 'kn-IN' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', speechCode: 'ar-SA' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', speechCode: 'ja-JP' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', speechCode: 'es-ES' },
  { code: 'fr', name: 'French', nativeName: 'Français', speechCode: 'fr-FR' },
];

export type CurriculumTrackId = 'reading_250' | 'spoken_380' | 'coding_650';

export interface CurriculumLetterTile {
  char: string;
  sound: string;
  word?: string;
}

export interface CurriculumPart {
  id: string;
  trackId: CurriculumTrackId;
  partNumber: number;
  moduleIndex: number;
  moduleName: string;
  title: string;
  targetText: string;
  phonetic: string;
  speechCode: string;
  explanationMl: string;
  explanationEn: string;
  explanationHi: string;
  dialogueSpeakerA?: string;
  dialogueReplyB?: string;
  exampleSentence: string;
  letters?: CurriculumLetterTile[];
  codeSnippet?: string;
}

export interface TrackSummary {
  id: CurriculumTrackId;
  title: string;
  subtitleMl: string;
  totalParts: number;
  modules: string[];
}

export const CURRICULUM_TRACKS: TrackSummary[] = [
  {
    id: 'reading_250',
    title: 'Reading & Phonics (A–Z to Fluent Reading)',
    subtitleMl: 'അക്ഷരങ്ങൾ മുതൽ കൂട്ടി വായിക്കുന്നതും വാക്യങ്ങൾ വായിക്കുന്നതും വരെ (250 ഭാഗങ്ങൾ)',
    totalParts: 250,
    modules: [
      '01. Letters A–Z & Core Sounds (Parts 1–26)',
      '02. Vowel Sounds & Long/Short Pairs (Parts 27–52)',
      '03. Two-Letter Blending / കൂട്ടി വായന (Parts 53–100)',
      '04. Three-Letter Words & Clusters (Parts 101–150)',
      '05. Digraphs, Silent Letters & Big Words (Parts 151–200)',
      '06. Fluent Sentence & Paragraph Reading (Parts 201–250)',
    ],
  },
  {
    id: 'spoken_380',
    title: 'Spoken Conversation & How to Talk to People',
    subtitleMl: 'ആളുകളോട് സംസാരിക്കാനും മറുപടി പറയാനുമുള്ള 380 ലൈവ് ക്ലാസുകൾ',
    totalParts: 380,
    modules: [
      '01. Polite Greetings & First Impressions (Parts 1–40)',
      '02. Home, Family & Everyday Talk (Parts 41–90)',
      '03. Shops, Markets & Restaurants (Parts 91–145)',
      '04. Travel, Bus, Train, Airport & Directions (Parts 146–195)',
      '05. Hospital, Bank & Public Offices (Parts 196–245)',
      '06. School, College & Making Friends (Parts 246–300)',
      '07. Office, Interviews & Phone Calls (Parts 301–350)',
      '08. Confident Opinions & Social Fluency (Parts 351–380)',
    ],
  },
  {
    id: 'coding_650',
    title: 'Small Website → WhatsApp / YouTube Platform',
    subtitleMl: 'ചെറിയ <title> മുതൽ WhatsApp / YouTube പോലുള്ള വലിയ പ്ലാറ്റ്ഫോം വരെ (650 ഭാഗങ്ങൾ)',
    totalParts: 650,
    modules: [
      '01. Step-1 HTML Tags & Page Foundations (Parts 1–50)',
      '02. CSS Layouts, Flexbox, Grid & Responsive UI (Parts 51–130)',
      '03. JavaScript DOM, Events, State & APIs (Parts 131–220)',
      '04. Component Architecture, Auth UI & Routing (Parts 221–310)',
      '05. Databases, Security, Caching & Backend APIs (Parts 311–410)',
      '06. Build a WhatsApp-Scale Real-Time Chat Platform (Parts 411–530)',
      '07. Build a YouTube-Scale Video Streaming Platform (Parts 531–650)',
    ],
  },
];

// --- TRACK 1: 250 READING & PHONICS PARTS ---
const ENGLISH_ALPHABET: [string, string, string, string][] = [
  ['A', 'ay / അ', 'Apple', 'ആപ്പിൾ'], ['B', 'bee / ബി', 'Ball', 'പന്ത്'], ['C', 'see / സി', 'Cat', 'പൂച്ച'],
  ['D', 'dee / ഡി', 'Dog', 'നായ'], ['E', 'ee / ഇ', 'Egg', 'മുട്ട'], ['F', 'ef / എഫ്', 'Fish', 'മീൻ'],
  ['G', 'jee / ജി', 'Goat', 'ആട്'], ['H', 'aitch / എച്ച്', 'Hat', 'തൊപ്പി'], ['I', 'eye / ഐ', 'Ink', 'മഷി'],
  ['J', 'jay / ജെ', 'Jug', 'ജഗ്ഗ്'], ['K', 'kay / കെ', 'Kite', 'പട്ടം'], ['L', 'el / എൽ', 'Lamp', 'വിളക്ക്'],
  ['M', 'em / എം', 'Moon', 'ചന്ദ്രൻ'], ['N', 'en / എൻ', 'Nest', 'കൂട്'], ['O', 'oh / ഒ', 'Orange', 'ഓറഞ്ച്'],
  ['P', 'pee / പി', 'Pen', 'പേന'], ['Q', 'kyoo / ക്യൂ', 'Queen', 'റാണി'], ['R', 'ahr / ആർ', 'Rain', 'മഴ'],
  ['S', 'es / എസ്', 'Sun', 'സൂര്യൻ'], ['T', 'tee / ടി', 'Tree', 'മരം'], ['U', 'yoo / യു', 'Umbrella', 'കുട'],
  ['V', 'vee / വി', 'Van', 'വാൻ'], ['W', 'double-u', 'Water', 'വെള്ളം'], ['X', 'eks / എക്സ്', 'Box', 'പെട്ടി'],
  ['Y', 'wai / വൈ', 'Yellow', 'മഞ്ഞ'], ['Z', 'zee / സെഡ്', 'Zebra', 'സീബ്ര'],
];

const MALAYALAM_VOWEL_SEEDS: [string, string, string][] = [
  ['അ', 'a', 'അമ്മ (Amma)'], ['ആ', 'aa', 'ആന (Aana)'], ['ഇ', 'i', 'ഇല (Ila)'], ['ഈ', 'ee', 'ഈച്ച (Eecha)'],
  ['ഉ', 'u', 'ഉപ്പ് (Uppu)'], ['ഊ', 'oo', 'ഊഞ്ഞാൽ (Oonjaal)'], ['ഋ', 'ri', 'ഋതു (Rithu)'], ['എ', 'e', 'എലി (Eli)'],
  ['ഏ', 'ae', 'ഏണി (Eni)'], ['ഐ', 'ai', 'ഐസ് (Ice)'], ['ഒ', 'o', 'ഒട്ടകം (Ottakam)'], ['ഓ', 'oh', 'ഓണം (Onam)'],
  ['ഔ', 'au', 'ഔഷധം (Oushadham)'], ['ക', 'ka', 'കലം (Kalam)'], ['ഗ', 'ga', 'ഗുഹ (Guha)'], ['ച', 'cha', 'ചക്രം (Chakram)'],
  ['ജ', 'ja', 'ജലം (Jalam)'], ['ട', 'ta', 'കുടം (Kudam)'], ['ത', 'tha', 'താമര (Thaamara)'], ['ദ', 'da', 'ദീപം (Deepam)'],
  ['ന', 'na', 'നദി (Nadi)'], ['പ', 'pa', 'പഴം (Pazham)'], ['ബ', 'ba', 'ബസ് (Bus)'], ['മ', 'ma', 'മഴ (Mazha)'],
  ['ല', 'la', 'ലോകം (Lokam)'], ['വ', 'va', 'വെള്ളം (Vellam)'],
];

const TWO_LETTER_BLENDS: [string, string, string, string][] = [
  ['a + t = at', 'അറ്റ്', 'at', 'കൂടെ / അടുത്ത് (at home)'],
  ['a + n = an', 'ആൻ / അൻ', 'an', 'ഒരു (an apple)'],
  ['a + m = am', 'ആം', 'am', 'ആണ് (I am)'],
  ['i + n = in', 'ഇൻ', 'in', 'ഉള്ളിൽ (in the bag)'],
  ['i + t = it', 'ഇറ്റ്', 'it', 'അത് (it is)'],
  ['i + s = is', 'ഇസ്', 'is', 'ആകുന്നു (she is)'],
  ['o + n = on', 'ഓൺ', 'on', 'മുകളിൽ (on the table)'],
  ['o + f = of', 'ഓഫ്', 'of', 'ഉടേത് (cup of tea)'],
  ['t + o = to', 'റ്റു', 'to', 'ലേക്ക് (go to school)'],
  ['g + o = go', 'ഗോ', 'go', 'പോകുക (let us go)'],
  ['n + o = no', 'നോ', 'no', 'ഇല്ല (no problem)'],
  ['s + o = so', 'സോ', 'so', 'അതുകൊണ്ട് (so happy)'],
  ['w + e = we', 'വീ', 'we', 'നമ്മൾ (we are)'],
  ['h + e = he', 'ഹീ', 'he', 'അവൻ (he is)'],
  ['m + e = me', 'മീ', 'me', 'എന്നെ / എനിക്ക് (help me)'],
  ['u + p = up', 'അപ്പ്', 'up', 'മുകളിലേക്ക് (stand up)'],
  ['b + y = by', 'ബൈ', 'by', 'വഴി / അടുത്ത് (by bus)'],
  ['m + y = my', 'മൈ', 'my', 'എന്റെ (my home)'],
  ['d + o = do', 'ഡു', 'do', 'ചെയ്യുക (do it now)'],
  ['o + r = or', 'ഓർ', 'or', 'അല്ലെങ്കിൽ (tea or coffee)'],
  ['a + s = as', 'ആസ്', 'as', 'പോലെ (as soon as)'],
  ['b + e = be', 'ബീ', 'be', 'ആയിരിക്കുക (be kind)'],
  ['u + s = us', 'അസ്', 'us', 'നമ്മളെ (join us)'],
  ['o + k = OK', 'ഓക്കേ', 'OK', 'ശരി (everything is OK)'],
];

const THREE_LETTER_WORDS: [string, string, string][] = [
  ['c + a + t = cat', 'ക്യാറ്റ് (പൂച്ച)', 'The cat sits on the mat.'],
  ['b + a + t = bat', 'ബാറ്റ് (വവ്വാൽ / ബാറ്റ്)', 'He holds a cricket bat.'],
  ['m + a + n = man', 'മാൻ (മനുഷ്യൻ)', 'That man is very kind.'],
  ['p + e + n = pen', 'പെൻ (പേന)', 'Please pass me the blue pen.'],
  ['s + u + n = sun', 'സൺ (സൂര്യൻ)', 'The sun rises in the east.'],
  ['c + u + p = cup', 'കപ്പ് (കപ്പ്)', 'A hot cup of morning tea.'],
  ['b + u + s = bus', 'ബസ് (ബസ്)', 'Our bus arrives at eight.'],
  ['r + e + d = red', 'റെഡ് (ചുവപ്പ്)', 'She wears a bright red bag.'],
  ['b + i + g = big', 'ബിഗ് (വലിയ)', 'We saw a big mango tree.'],
  ['h + o + t = hot', 'ഹോട്ട് (ചൂടുള്ള)', 'Be careful, the water is hot.'],
  ['d + a + y = day', 'ഡേ (ദിവസം)', 'Have a wonderful day ahead!'],
  ['b + o + y = boy', 'ബോയ് (ആൺകുട്ടി)', 'The boy reads cleanly every day.'],
  ['t + o + p = top', 'ടോപ്പ് (മുകളിൽ)', 'Keep your notebook on top.'],
  ['m + a + p = map', 'മാപ്പ് (ഭൂപടം)', 'Check the route on the map.'],
  ['n + e + w = new', 'ന്യൂ (പുതിയ)', 'I bought a new English book.'],
  ['y + e + s = yes', 'യെസ് (അതെ)', 'Yes, I can read this now!'],
  ['s + i + t = sit', 'സിറ്റ് (ഇരിക്കുക)', 'Please sit down comfortably.'],
  ['r + u + n = run', 'റൺ (ഓടുക)', 'Children run in the playground.'],
  ['f + u + n = fun', 'ഫൺ (രസം)', 'Learning step by step is fun!'],
  ['j + o + b = job', 'ജോബ് (ജോലി)', 'You did a great job today.'],
];

const FLUENT_CLUSTERS: [string, string, string][] = [
  ['sh + ip = ship', 'ഷിപ്പ് (കപ്പൽ)', 'sh makes "ഷ" sound: ship, shop, fish, wash.'],
  ['ch + air = chair', 'ചെയർ (കസേര)', 'ch makes "ച" sound: chair, child, lunch, watch.'],
  ['th + ink = think', 'തിങ്ക് (ചിന്തിക്കുക)', 'th makes soft "ത" sound: think, thank, three, bath.'],
  ['ph + one = phone', 'ഫോൺ (ഫോൺ)', 'ph sounds like F ("ഫ"): phone, photo, elephant.'],
  ['wh + ere = where', 'വെയർ (എവിടെ)', 'wh asks questions: what, where, when, why.'],
  ['st + ar = star', 'സ്റ്റാർ (നക്ഷത്രം)', 'st blend: star, start, stop, street, fast.'],
  ['br + ead = bread', 'ബ്രെഡ് (റൊട്ടി)', 'br blend: bread, bring, bright, brother.'],
  ['tr + ain = train', 'ട്രെയിൻ (തീവണ്ടി)', 'tr blend: train, tree, try, true, travel.'],
  ['pl + ay = play', 'പ്ലേ (കളിക്കുക)', 'pl blend: play, please, place, plant.'],
  ['kn + ow = know', 'നോ (അറിയുക)', 'Silent K before N: know, knee, knife, knock.'],
  ['wr + ite = write', 'റൈറ്റ് (എഴുതുക)', 'Silent W before R: write, wrong, wrap, wrist.'],
  ['tion = -ഷൻ', 'സ്റ്റേഷൻ / നേഷൻ', 'Words ending in -tion sound like "ഷൻ": station, nation, action.'],
  ['ing = -ഇംഗ്', 'റീഡിംഗ് / കമിംഗ്', 'Action words with -ing: reading, speaking, learning, going.'],
  ['tea + cher = teacher', 'ടീച്ചർ (അധ്യാപകൻ)', 'Break big words into syllables: tea-cher, wa-ter, morn-ing.'],
  ['hos + pi + tal = hospital', 'ഹോസ്പിറ്റൽ (ആശുപത്രി)', '3-part reading: hos-pi-tal, com-pu-ter, to-mor-row.'],
];

// --- TRACK 2: 380 SPOKEN CONVERSATION SCENARIOS ---
const SPOKEN_SCENARIOS: {
  moduleIndex: number;
  moduleName: string;
  situations: [string, string, string, string, string][];
}[] = [
  {
    moduleIndex: 0,
    moduleName: '01. Polite Greetings & First Impressions (Parts 1–40)',
    situations: [
      ['Morning Greeting', 'Good morning! How are you today?', 'ഗുഡ് മോർണിംഗ്! ഇന്ന് സുഖമാണോ?', 'I am doing very well, thank you! How about you?', 'രാവിലെ കാണുമ്പോൾ മര്യാദയോടെ സുഖവിവരം അന്വേഷിക്കാനും മറുപടി പറയാനും.'],
      ['Introducing Your Name', 'Hi, nice to meet you! What is your name?', 'ഹായ്, പരിചയപ്പെട്ടതിൽ സന്തോഷം! പേരെന്താണ്?', 'Nice to meet you too! My name is Arun.', 'പുതിയ ഒരാളോട് സ്വന്തം പേര് വ്യക്തമായി പരിചയപ്പെടുത്താൻ.'],
      ['Saying Where You Are From', 'Where are you from?', 'നിങ്ങൾ എവിടെ നിന്നാണ് വരുന്നത്?', 'I am from Kerala. And where are you from?', 'നമ്മുടെ സ്ഥലം ഇംഗ്ലീഷിൽ പറയാനും തിരിച്ചു ചോദിക്കാനും.'],
      ['Asking Someone to Speak Slowly', 'Sorry, I did not catch that clearly.', 'ക്ഷമിക്കണം, എനിക്ക് വ്യക്തമായില്ല.', 'Could you please speak a little slowly? Thank you.', 'മറ്റൊരാൾ വേഗത്തിൽ സംസാരിക്കുമ്പോൾ പതുക്കെ പറയാൻ അഭ്യർത്ഥിക്കാൻ.'],
      ['Saying Thank You & Welcome', 'Here is your seat. Please take it.', 'ഇതാ നിങ്ങളുടെ സീറ്റ്, ദയവായി ഇരിക്കൂ.', 'Thank you so much! That is very kind of you.', 'സഹായം ലഭിക്കുമ്പോൾ നന്ദി പറയാനും സൗമ്യമായി പ്രതികരിക്കാനും.'],
      ['Polite Excuse Me in a Crowd', 'Excuse me, may I pass through?', 'ക്ഷമിക്കണം, ഞാൻ ഒന്ന് കടന്നുപൊയ്ക്കോട്ടെ?', 'Sure, please go ahead!', 'തിരക്കുള്ള സ്ഥലത്ത് വഴി മാറിത്തരാൻ മര്യാദയോടെ ചോദിക്കാൻ.'],
      ['Saying Goodbye Warmly', 'It was great talking with you. See you soon!', 'സംസാരിച്ചതിൽ സന്തോഷം. വീണ്ടും കാണാം!', 'Take care! Have a safe journey home.', 'സംഭാഷണം അവസാനിപ്പിച്ച് സന്തോഷത്തോടെ യാത്ര പറയാൻ.'],
      ['Apologizing Politely', 'Oops, I am really sorry for the delay.', 'താമസിച്ചതിന് ക്ഷമിക്കണം.', 'No problem at all! Please do not worry.', 'ചെറിയ തെറ്റുകളോ താമസമോ ഉണ്ടാകുമ്പോൾ മാന്യമായി ക്ഷമ ചോദിക്കാൻ.'],
    ],
  },
  {
    moduleIndex: 1,
    moduleName: '02. Home, Family & Everyday Talk (Parts 41–90)',
    situations: [
      ['Talking About Family', 'How many members are in your family?', 'കുടുംബത്തിൽ എത്ര പേരുണ്ട്?', 'There are four of us: my parents, sister, and me.', 'കുടുംബാംഗങ്ങളെ കുറിച്ച് ലളിതമായി സംസാരിക്കാൻ.'],
      ['Breakfast & Meal Time', 'What would you like for breakfast today?', 'ഇന്ന് പ്രഭാതഭക്ഷണത്തിന് എന്ത് വേണം?', 'I would like some dosa and hot tea, please.', 'ഭക്ഷണ സമയത്ത് ഇഷ്ടമുള്ളത് ചോദിക്കാനും പറയാനും.'],
      ['Helping at Home', 'Could you help me carry these groceries?', 'ഈ സാധനങ്ങൾ എടുക്കാൻ സഹായിക്കാമോ?', 'Of course! Let me carry the heavy bag for you.', 'വീട്ടുകാരെയും സുഹൃത്തുക്കളെയും സഹായിക്കുമ്പോൾ ഉപയോഗിക്കുന്ന വാക്യം.'],
      ['Checking If Someone Ate', 'Have you had your lunch yet?', 'ഉച്ചഭക്ഷണം കഴിച്ചോ?', 'Not yet, I am going to eat in ten minutes.', 'ഭക്ഷണം കഴിച്ചോ എന്ന് സ്നേഹത്തോടെ ചോദിക്കാനും മറുപടി നൽകാനും.'],
      ['Asking About Weekend Plans', 'What are your plans for this Sunday?', 'ഈ ഞായറാഴ്ച എന്ത് പരിപാടിയാണ്?', 'I plan to relax at home and visit my relatives.', 'അവധി ദിവസത്തെ പ്ലാനുകൾ സുഹൃത്തുക്കളോട് പങ്കുവെക്കാൻ.'],
    ],
  },
  {
    moduleIndex: 2,
    moduleName: '03. Shops, Markets & Restaurants (Parts 91–145)',
    situations: [
      ['Asking Item Price', 'Excuse me, how much does this cost?', 'ക്ഷമിക്കണം, ഇതിന് എത്ര രൂപയാണ്?', 'It is two hundred rupees. Would you like two pieces?', 'കടയിൽ സാധനങ്ങളുടെ വില ചോദിക്കാൻ ഏറ്റവും പ്രധാനപ്പെട്ട വാക്യം.'],
      ['Checking Freshness & Sizes', 'Do you have this shirt in medium size?', 'ഈ ഷർട്ട് മീഡിയം സൈസിൽ ഉണ്ടോ?', 'Let me check the shelf for you right away.', 'വസ്ത്രങ്ങളോ സാധനങ്ങളോ ശരിയായ സൈസിൽ ചോദിക്കാൻ.'],
      ['Ordering Food at a Restaurant', 'Are you ready to order now?', 'ഭക്ഷണം ഓർഡർ ചെയ്യാൻ തയ്യാറാണോ?', 'Yes, please bring one masala dosa and two coffees.', 'ഹോട്ടലിൽ വെയ്റ്ററോട് വ്യക്തമായി ഭക്ഷണം ഓർഡർ ചെയ്യാൻ.'],
      ['Asking for the Bill & UPI', 'Could I have the bill, please? Do you take UPI?', 'ബിൽ തരാമോ? യു.പി.ഐ പേയ്മെന്റ് ഉണ്ടോ?', 'Sure! Here is the QR code right at the counter.', 'ഭക്ഷണത്തിന് ശേഷം ബില്ലും ഡിജിറ്റൽ പേയ്മെന്റും ചോദിക്കാൻ.'],
      ['Polite Discount / Return Question', 'This bottle cap is slightly damaged.', 'ഈ കുപ്പിയുടെ അടപ്പ് ചെറുതായി പൊട്ടിയിട്ടുണ്ട്.', 'Could I exchange this for a fresh piece, please?', 'കേടായ സാധനം മാറ്റി വാങ്ങാൻ മര്യാദയോടെ സംസാരിക്കാൻ.'],
    ],
  },
  {
    moduleIndex: 3,
    moduleName: '04. Travel, Bus, Train, Airport & Directions (Parts 146–195)',
    situations: [
      ['Asking for Directions', 'Excuse me, how do I reach the railway station?', 'റെയിൽവേ സ്റ്റേഷനിലേക്ക് എങ്ങനെയാണ് പോകുന്നത്?', 'Walk straight for 200 meters and turn left at the signal.', 'പുതിയ നഗരത്തിൽ വഴി ചോദിക്കാനും മനസ്സിലാക്കാനും.'],
      ['Bus Ticket & Stop Check', 'Does this bus go to Ernakulam South?', 'ഈ ബസ് എറണാകുളം സൗത്തിലേക്ക് പോകുമോ?', 'Yes, please get in. Please tell me when my stop comes.', 'ബസ്സിൽ കയറുമ്പോൾ ശരിയായ റൂട്ട് ഉറപ്പാക്കാൻ.'],
      ['Train Platform & Seat Check', 'Excuse me, is this Coach B2, seat 24?', 'ക്ഷമിക്കണം, ഇത് ബി2 കോച്ചിലെ 24-ാം സീറ്റ് ആണോ?', 'Yes, it is right beside the window. Have a nice trip!', 'ട്രെയിനിൽ സീറ്റും കോച്ചും പരിശോധിച്ച് ഇരിക്കാൻ.'],
      ['Airport Check-In Counter', 'May I see your passport and boarding ticket?', 'പാസ്‌പോർട്ടും ടിക്കറ്റും കാണിക്കാമോ?', 'Here they are. Could I get a window seat if available?', 'എയർപോർട്ട് ചെക്ക്-ഇൻ കൗണ്ടറിൽ ആത്മവിശ്വാസത്തോടെ സംസാരിക്കാൻ.'],
      ['Booking & Guiding a Taxi', 'Please drop me near the City Hospital main gate.', 'സിറ്റി ഹോസ്പിറ്റൽ മെയിൻ ഗേറ്റിന് അടുത്ത് ഇറക്കാമോ?', 'Sure, it will take about fifteen minutes in this traffic.', 'ടാക്സിയിലോ ഓട്ടോയിലോ കൃത്യമായ സ്ഥലം പറഞ്ഞുകൊടുക്കാൻ.'],
    ],
  },
  {
    moduleIndex: 4,
    moduleName: '05. Hospital, Bank & Public Offices (Parts 196–245)',
    situations: [
      ['Doctor Appointment & Symptoms', 'What brings you here today? How are you feeling?', 'എന്താണ് അസുഖം? ഇപ്പോൾ എങ്ങനെ ഉണ്ട്?', 'I have had a mild fever and throat pain since yesterday.', 'ഡോക്ടറോട് രോഗലക്ഷണങ്ങൾ വ്യക്തമായി ഇംഗ്ലീഷിൽ വിവരിക്കാൻ.'],
      ['Pharmacy Medicine Instructions', 'How many times a day should I take this tablet?', 'ഈ ഗുളിക ദിവസം എത്ര തവണ കഴിക്കണം?', 'Take one tablet after food in the morning and night.', 'മെഡിക്കൽ ഷോപ്പിൽ മരുന്ന് കഴിക്കേണ്ട വിധം ചോദിച്ചു മനസ്സിലാക്കാൻ.'],
      ['Bank Account & ATM Help', 'How can I help you at the counter today?', 'ബാങ്കിൽ ഇന്ന് എന്ത് സഹായമാണ് വേണ്ടത്?', 'I want to update my mobile number and check my passbook.', 'ബാങ്കിൽ ആവശ്യങ്ങൾ വ്യക്തമായി ഉദ്യോഗസ്ഥരോട് പറയാൻ.'],
      ['Document Verification Office', 'Did you bring your ID proof and application form?', 'ഐഡി പ്രൂഫും അപേക്ഷാ ഫോമും കൊണ്ടുവന്നോ?', 'Yes, I have attached both copies in this folder.', 'ഓഫീസുകളിൽ രേഖകൾ സമർപ്പിക്കുമ്പോൾ സംസാരിക്കാൻ.'],
    ],
  },
  {
    moduleIndex: 5,
    moduleName: '06. School, College & Making Friends (Parts 246–300)',
    situations: [
      ['Asking a Teacher to Clarify', 'Did everyone understand this formula?', 'എല്ലാവർക്കും ഈ ഫോർമുല മനസ്സിലായോ?', 'Excuse me teacher, could you please explain step two once more?', 'ക്ലാസ്സിൽ സംശയം ചോദിക്കാൻ പേടിയില്ലാതെ സംസാരിക്കാൻ.'],
      ['Starting a Friendship', 'Hi! Which course or class are you studying?', 'ഹായ്! ഏത് ക്ലാസ്സിലാണ് പഠിക്കുന്നത്?', 'I am studying computer basics. Would you like to study together?', 'പുതിയ സുഹൃത്തുക്കളോട് സൗഹൃദം തുടങ്ങാൻ.'],
      ['Group Project Teamwork', 'How should we split the science project slides?', 'പ്രോജക്റ്റ് ഭാഗങ്ങൾ എങ്ങനെ വീതിക്കാം?', 'I can prepare the charts and explain the demo live.', 'സ്കൂൾ/കോളേജ് പ്രോജക്റ്റുകളിൽ ടീമായി സംസാരിക്കാൻ.'],
    ],
  },
  {
    moduleIndex: 6,
    moduleName: '07. Office, Interviews & Phone Calls (Parts 301–350)',
    situations: [
      ['Job Interview: Tell Me About Yourself', 'Tell us a little about yourself and your strengths.', 'നിങ്ങളെ കുറിച്ചും കഴിവുകളെ കുറിച്ചും പറയൂ.', 'I am a fast learner, reliable team player, and love solving practical problems.', 'ജോലി ഇന്റർവ്യൂവിൽ ആത്മവിശ്വാസത്തോടെ ഉത്തരം നൽകാൻ.'],
      ['Professional Phone Call Greeting', 'Hello, may I speak with the manager, please?', 'ഹലോ, മാനേജരോട് സംസാരിക്കാമോ?', 'Speaking! How may I assist you today?', 'ഫോൺ കോളുകളിൽ പ്രൊഫഷണലായി സംസാരിക്കാൻ.'],
      ['Requesting Leave Politely', 'I have an urgent family appointment tomorrow.', 'നാളെ വീട്ടിൽ അത്യാവശ്യമുള്ള ഒരു കാര്യമുണ്ട്.', 'Could I please take one day of leave tomorrow? I will finish today’s tasks first.', 'ജോലിസ്ഥലത്ത് മര്യാദയോടെ ലീവ് ചോദിക്കാൻ.'],
    ],
  },
  {
    moduleIndex: 7,
    moduleName: '08. Confident Opinions & Social Fluency (Parts 351–380)',
    situations: [
      ['Politely Disagreeing Without Fighting', 'I think we should rush without testing first.', 'പരിശോധിക്കാതെ വേഗം തുടങ്ങാമെന്ന് തോന്നുന്നു.', 'I see your point, however checking once early will save us time later.', 'തർക്കമില്ലാതെ മാന്യമായി നമ്മുടെ വ്യത്യസ്ത അഭിപ്രായം പറയാൻ.'],
      ['Complimenting Someone Sincerely', 'Thank you for helping everyone organize the event.', 'പരിപാടി നന്നായി നടത്താൻ സഹായിച്ചതിന് നന്ദി.', 'You did an amazing job leading the whole team with calmness!', 'മറ്റുള്ളവരുടെ നല്ല കാര്യങ്ങളെ ഹൃദയം തുറന്ന് അഭിനന്ദിക്കാൻ.'],
      ['Speaking Calmly in a Group', 'What do you think we should do next?', 'അടുത്തതായി എന്ത് ചെയ്യണമെന്നാണ് തോന്നുന്നത്?', 'In my view, step one is listening carefully before deciding.', 'കൂട്ടായ്മകളിൽ വ്യക്തമായും ശാന്തമായും അഭിപ്രായം പ്രകടിപ്പിക്കാൻ.'],
    ],
  },
];

// --- TRACK 3: 650 WEBSITE TO LARGE PLATFORM (WHATSAPP / YOUTUBE) ---
interface CodingModuleSeed {
  moduleIndex: number;
  moduleName: string;
  count: number;
  topics: [string, string, string][];
}

const CODING_MODULE_SEEDS: CodingModuleSeed[] = [
  {
    moduleIndex: 0,
    moduleName: '01. Step-1 HTML Tags & Page Foundations (Parts 1–50)',
    count: 50,
    topics: [
      ['<!DOCTYPE html> & Page Root', 'വെബ്സൈറ്റിന്റെ ഏറ്റവും ആദ്യ വരി — ബ്രൗസറിന് ഇത് HTML5 ആണെന്ന് അറിയിക്കുന്നു.', '<!DOCTYPE html>\n<html lang="en">\n<head><title>Step 1</title></head>\n<body><h1>Hello World!</h1></body>\n</html>'],
      ['<title> Browser Tab Name', 'ബ്രൗസർ ടാബിലും ഗൂഗിൾ സെർച്ചിലും കാണുന്ന വെബ്സൈറ്റിന്റെ പേര്.', '<!DOCTYPE html>\n<html><head><title>My First Site</title></head><body style="font-family:sans-serif;padding:24px;background:#0f172a;color:#fff;"><p>Look at the page title structure!</p></body></html>'],
      ['<h1> to <h6> Headings Hierarchy', 'വലിയ തലക്കെട്ട് (<h1>) മുതൽ ചെറിയ ഉപതലക്കെട്ടുകൾ (<h6>) വരെ.', '<div style="font-family:sans-serif;padding:24px;background:#0f172a;color:#fff;"><h1>Main Title (H1)</h1><h2>Section Title (H2)</h2><h3>Card Heading (H3)</h3></div>'],
      ['<p> Paragraphs & Line Spacing', 'വായിക്കാൻ എളുപ്പമുള്ള ഖണ്ഡികകൾ (<p>) എഴുതാൻ.', '<div style="font-family:sans-serif;padding:24px;background:#0f172a;color:#cbd5e1;"><h1>About Us</h1><p style="line-height:1.7;">Clean spacing makes every website pleasant to read on mobile.</p></div>'],
      ['<a> Anchor Links & Navigation', 'ഒരു പേജിൽ നിന്ന് മറ്റൊരു പേജിലേക്ക് പോകുന്ന ലിങ്കുകൾ.', '<div style="font-family:sans-serif;padding:24px;background:#0f172a;color:#fff;"><a href="#home" style="color:#38bdf8;font-weight:bold;">Go to Home Section →</a></div>'],
      ['<img> Images, Alt Text & Aspect Ratio', 'വെബ്സൈറ്റിൽ ചിത്രങ്ങൾ ചേർക്കുന്നതും അന്ധരായ യൂസർമാർക്ക് alt text നൽകുന്നതും.', '<div style="font-family:sans-serif;padding:24px;background:#0f172a;color:#fff;"><img src="https://image.pollinations.ai/prompt/minimalist%20mountain%20sunrise%208k?width=400&height=220&nologo=true" alt="Mountain sunrise" style="border-radius:14px;max-width:100%;" /></div>'],
      ['<ul> & <ol> Clean Lists', 'ബുള്ളറ്റ് ലിസ്റ്റുകളും നമ്പർ ലിസ്റ്റുകളും നിർമ്മിക്കാൻ.', '<div style="font-family:sans-serif;padding:24px;background:#0f172a;color:#e2e8f0;"><h3>Checklist</h3><ul><li>HTML Structure</li><li>CSS Colors</li><li>JS Interactivity</li></ul></div>'],
      ['<button> Interactive Click Buttons', 'യൂസറിന് തൊട്ട് പ്രവർത്തിപ്പിക്കാവുന്ന ബട്ടണുകൾ.', '<div style="font-family:sans-serif;padding:24px;background:#0f172a;"><button onclick="this.textContent=\'Tapped!\'" style="background:#4f46e5;color:#fff;padding:12px 20px;border:none;border-radius:10px;font-weight:bold;cursor:pointer;">Tap Me Live</button></div>'],
      ['<input> & <form> User Inputs', 'പേര്, ഇമെയിൽ, തിരയൽ എന്നിവ ടൈപ്പ് ചെയ്യാനുള്ള ഇൻപുട്ട് ബോക്സ്.', '<form onsubmit="event.preventDefault();document.getElementById(\'r\').textContent=\'Saved: \'+this.n.value" style="font-family:sans-serif;padding:24px;background:#0f172a;color:#fff;"><input name="n" placeholder="Your name..." style="padding:10px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;" /> <button style="padding:10px 16px;background:#10b981;color:#fff;border:none;border-radius:8px;font-weight:bold;">Save</button><div id="r" style="margin-top:10px;color:#34d399;"></div></form>'],
      ['<header>, <main> & <footer> Landmarks', 'പ്രൊഫഷണൽ വെബ്സൈറ്റിന്റെ മുകൾഭാഗം, മധ്യഭാഗം, അടിഭാഗം എന്നിവ ക്രമീകരിക്കാൻ.', '<div style="font-family:sans-serif;background:#0f172a;color:#fff;padding:20px;"><header style="border-bottom:1px solid #334155;padding-bottom:10px;"><strong>Brand</strong></header><main style="padding:20px 0;">Main Content Area</main><footer style="border-top:1px solid #334155;padding-top:10px;font-size:12px;color:#94a3b8;">© 2026 Studio</footer></div>'],
    ],
  },
  {
    moduleIndex: 1,
    moduleName: '02. CSS Layouts, Flexbox, Grid & Responsive UI (Parts 51–130)',
    count: 80,
    topics: [
      ['CSS Colors, Padding & Rounded Cards', 'കാർഡുകൾക്ക് ഭംഗിയുള്ള നിറവും അരികുകളും നൽകുന്നു.', '<div style="background:#020617;padding:24px;font-family:sans-serif;"><div style="background:#0f172a;border:1px solid #334155;border-radius:16px;padding:20px;color:#fff;max-width:360px;"><h3>Clean Dark Card</h3><p style="color:#94a3b8;">Balanced padding creates calm visual breathing room.</p></div></div>'],
      ['Flexbox Centering & Navbars', 'ഒരു വരിയിൽ വസ്തുക്കളെ കൃത്യമായി നിരത്താൻ Flexbox ഉപയോഗിക്കുന്നു.', '<div style="display:flex;justify-content:space-between;align-items:center;padding:16px;background:#0f172a;color:#fff;font-family:sans-serif;border-radius:12px;"><strong>Voli App</strong><button style="background:#4f46e5;color:#fff;border:none;padding:8px 14px;border-radius:8px;">Sign In</button></div>'],
      ['CSS Grid Multi-Card Galleries', 'മൊബൈലിലും കമ്പ്യൂട്ടറിലും നിരകൾ (columns) തനിയെ ക്രമീകരിക്കാൻ.', '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;padding:16px;background:#020617;color:#fff;font-family:sans-serif;"><div style="background:#1e293b;padding:14px;border-radius:10px;">Card 1</div><div style="background:#1e293b;padding:14px;border-radius:10px;">Card 2</div><div style="background:#1e293b;padding:14px;border-radius:10px;">Card 3</div></div>'],
      ['CSS Variables & Theme Switching', 'ഒരു വേരിയബിൾ മാറ്റുമ്പോൾ മുഴുവൻ വെബ്സൈറ്റ് തീമും മാറുന്നു.', '<div style="--accent:#10b981;background:#020617;padding:20px;font-family:sans-serif;"><button style="background:var(--accent);color:#fff;padding:10px 18px;border:none;border-radius:10px;font-weight:bold;">Theme Accent Variable</button></div>'],
      ['Hover Transitions & Micro-Animations', 'മൗസ് അടുപ്പിക്കുമ്പോൾ മൃദുവായ ആനിമേഷൻ.', '<div style="background:#020617;padding:24px;"><style>.btn{background:#4f46e5;color:#fff;padding:12px 20px;border:none;border-radius:10px;transition:transform .2s;cursor:pointer}.btn:hover{transform:translateY(-3px)}</style><button class="btn">Hover Over Me</button></div>'],
    ],
  },
  {
    moduleIndex: 2,
    moduleName: '03. JavaScript DOM, Events, State & APIs (Parts 131–220)',
    count: 90,
    topics: [
      ['Event Listeners & Live Counter', 'ക്ലിക്ക് ചെയ്യുമ്പോൾ സംഖ്യകളും ടെക്സ്റ്റും തത്സമയം മാറാൻ.', '<div style="padding:24px;background:#020617;color:#fff;font-family:sans-serif;"><button id="b" style="background:#4f46e5;color:#fff;padding:10px 16px;border:none;border-radius:10px;cursor:pointer;">Likes: <span id="c">0</span></button><script>let n=0;b.onclick=()=>{n++;c.textContent=n;}</script></div>'],
      ['Array .map() & Dynamic List Rendering', 'ഡാറ്റ അറേയിൽ നിന്ന് ലിസ്റ്റുകൾ തനിയെ നിർമ്മിക്കാൻ.', '<div id="app" style="padding:20px;background:#020617;color:#fff;font-family:sans-serif;"></div><script>const items=["Video 1","Video 2","Video 3"];app.innerHTML=items.map(x=>`<div style="padding:8px;margin:4px 0;background:#0f172a;border-radius:8px;">${x}</div>`).join("");</script>'],
      ['Live Search & Instant Filter', 'ടൈപ്പ് ചെയ്യുമ്പോൾ തന്നെ ലിസ്റ്റിൽ തിരയാൻ.', '<div style="padding:20px;background:#020617;color:#fff;font-family:sans-serif;"><input id="q" placeholder="Search..." style="padding:8px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #334155;" /><div id="out" style="margin-top:10px;"></div><script>const d=["Malayalam","English","React","WebSockets"];const f=(v="")=>{out.innerHTML=d.filter(x=>x.toLowerCase().includes(v.toLowerCase())).map(x=>`<div>• ${x}</div>`).join("")};q.oninput=e=>f(e.target.value);f();</script></div>'],
      ['LocalStorage Offline Persistence', 'പേജ് റീലോഡ് ചെയ്താലും ഡാറ്റ നഷ്ടപ്പെടാതെ സൂക്ഷിക്കാൻ.', '<div style="padding:20px;background:#020617;color:#fff;font-family:sans-serif;"><input id="note" placeholder="Save note..." style="padding:8px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #334155;" /><script>note.value=localStorage.getItem("voli_note")||"";note.oninput=()=>localStorage.setItem("voli_note",note.value);</script></div>'],
      ['Fetch API & JSON Loading', 'സെർവറിൽ നിന്ന് JSON ഡാറ്റ കൊണ്ടുവന്ന് സ്ക്രീനിൽ കാണിക്കാൻ.', '// fetch("/api/videos").then(res => res.json()).then(data => renderFeed(data));'],
    ],
  },
  {
    moduleIndex: 3,
    moduleName: '04. Component Architecture, Auth UI & Routing (Parts 221–310)',
    count: 90,
    topics: [
      ['Reusable Card & Modal Components', 'ഒരു കമ്പോണന്റ് പല സ്ഥലത്ത് വീണ്ടും ഉപയോഗിക്കാനുള്ള രീതി.', '// Reusable Card + Dialog component pattern with clean props and focus management'],
      ['Client-Side Router & Multi-Page Views', 'പേജ് മുഴുവൻ റീലോഡ് ചെയ്യാതെ Home / Profile / Watch പേജുകൾ മാറ്റാൻ.', '// Route mapping: / -> Feed, /watch/:id -> VideoPlayer, /chat/:room -> ChatThread'],
      ['Google OAuth Login & Protected Routes', 'ലോഗിൻ ചെയ്ത യൂസർക്ക് മാത്രം സ്വകാര്യ വിവരങ്ങൾ കാണിക്കാൻ.', '// onAuthStateChanged(auth, user => user ? showDashboard(user) : showSignIn());'],
      ['Optimistic UI Updates (Zero Lag Likes)', 'ലൈക്ക് അമർത്തുമ്പോൾ സെർവർ കാത്തുനിൽക്കാതെ ഉടൻ +1 കാണിക്കാൻ.', '// Optimistically increment like count in UI immediately, rollback only if request fails'],
    ],
  },
  {
    moduleIndex: 4,
    moduleName: '05. Databases, Security, Caching & Backend APIs (Parts 311–410)',
    count: 100,
    topics: [
      ['REST API Endpoints (Express + Validation)', 'ഡാറ്റ സുരക്ഷിതമായി സ്വീകരിക്കാനും അയക്കാനുമുള്ള ബാക്കെൻഡ് റൂട്ടുകൾ.', 'app.post("/api/messages", requireAuth, validateBody, saveMessageHandler);'],
      ['Database Schema, Indexing & Pagination', 'ലക്ഷക്കണക്കിന് ഡാറ്റയിൽ നിന്ന് വേഗത്തിൽ തിരയാൻ Cursor Pagination + Indexes.', '// Query: messages.where("roomId","==",id).orderBy("createdAt","desc").limit(30)'],
      ['Security Rules, Rate Limiting & XSS Protection', 'ഹാക്കിംഗും സ്പാമും തടയാനുള്ള സുരക്ഷാ നിയമങ്ങൾ.', '// Firestore Rule: allow write: if request.auth != null && request.auth.uid == userId;'],
      ['Redis In-Memory Caching & Read Scaling', 'ഒരേ വിവരങ്ങൾ വീണ്ടും വീണ്ടും ഡാറ്റാബേസിൽ നിന്ന് എടുക്കാതെ വേഗത്തിലാക്കാൻ.', '// Cache hot feed keys in Redis with 30s TTL for sub-10ms reads'],
    ],
  },
  {
    moduleIndex: 5,
    moduleName: '06. Build a WhatsApp-Scale Real-Time Chat Platform (Parts 411–530)',
    count: 120,
    topics: [
      ['WhatsApp UI: Split Sidebar + Live Chat Thread', 'വാട്സ്ആപ്പ് പോലെ ഇടതുവശത്ത് ചാറ്റ് ലിസ്റ്റും വലതുവശത്ത് മെസ്സേജുകളും.', '<div style="display:grid;grid-template-columns:140px 1fr;height:210px;background:#0b141a;color:#e9edef;font-family:sans-serif;border-radius:12px;overflow:hidden;"><aside style="background:#111b21;border-right:1px solid #222e35;padding:10px;font-size:12px;"><strong>Chats</strong><div style="margin-top:8px;padding:6px;background:#202c33;border-radius:6px;">Arun</div></aside><section style="padding:10px;display:flex;flex-direction:column;justify-content:space-between;font-size:12px;"><div id="msgs"><div style="background:#005c4b;padding:6px 10px;border-radius:8px;align-self:flex-end;width:fit-content;">Hello! Ready to build?</div></div><form onsubmit="event.preventDefault();msgs.innerHTML+=`<div style=margin-top:6px;background:#202c33;padding:6px;border-radius:8px>${this.m.value}</div>`;this.m.value=\'\'" style="display:flex;gap:6px;"><input name="m" placeholder="Type message..." style="flex:1;padding:6px;border-radius:6px;background:#2a3942;color:#fff;border:none;"/><button style="background:#00a884;color:#fff;border:none;padding:6px 10px;border-radius:6px;">Send</button></form></section></div>'],
      ['WebSockets Gateway & Presence Heartbeat', 'സെക്കൻഡിനുള്ളിൽ മെസ്സേജുകളും "Online / Typing..." സ്റ്റാറ്റസും എത്തിക്കാൻ.', '// ws.on("message", payload => broadcastToRoom(payload.roomId, payload));'],
      ['Message Delivery Ticks (Sent ✓ / Delivered ✓✓ / Read Blue)', 'ഒറ്റ ടിക്ക്, ഇരട്ട ടിക്ക്, ബ്ലൂ ടിക്ക് സംവിധാനം എങ്ങനെ പ്രവർത്തിക്കുന്നു.', '// Status FSM: SENT -> DELIVERED (ack from recipient) -> READ (viewport visible)'],
      ['Offline Queue & Sync When Back Online', 'ഇന്റർനെറ്റ് ഇല്ലാത്തപ്പോൾ അയച്ച മെസ്സേജ് IndexedDB-ൽ സൂക്ഷിച്ച് നെറ്റ് വരുമ്പോൾ അയക്കുന്നു.', '// Queue unsent messages locally -> flush on window.addEventListener("online")'],
      ['End-to-End Signal Protocol Key Exchange Basics', 'മെസ്സേജുകൾ അയക്കുന്ന ആളും സ്വീകരിക്കുന്ന ആളും മാത്രം വായിക്കുന്ന E2EE സുരക്ഷ.', '// Public identity + ephemeral pre-keys encrypt payload before leaving client device'],
      ['Group Fan-Out, Media Presigned URLs & Search', 'ഗ്രൂപ്പ് ചാറ്റുകളും ഫോട്ടോ/വോയ്സ് നോട്ട് അപ്‌ലോഡും വേഗത്തിലാക്കുന്ന ആർക്കിടെക്ചർ.', '// Upload encrypted blob directly to Object Storage via short-lived signed URL'],
    ],
  },
  {
    moduleIndex: 6,
    moduleName: '07. Build a YouTube-Scale Video Streaming Platform (Parts 531–650)',
    count: 120,
    topics: [
      ['YouTube UI: Video Player + Interactive Up-Next Queue', 'യൂട്യൂബ് പോലെ വീഡിയോ പ്ലെയറും വശത്ത് അടുത്ത വീഡിയോ ലിസ്റ്റും.', '<div style="display:grid;grid-template-columns:1fr 140px;gap:10px;padding:14px;background:#0f0f0f;color:#fff;font-family:sans-serif;border-radius:12px;"><div style="background:#000;border-radius:10px;padding:18px;text-align:center;"><div style="font-size:28px;">▶️</div><div id="vt" style="font-weight:bold;font-size:13px;margin-top:6px;">Build Full-Stack Apps</div><button onclick="this.textContent=\'👍 Liked!\'" style="margin-top:8px;background:#272727;color:#fff;border:none;padding:5px 12px;border-radius:99px;font-size:11px;cursor:pointer;">👍 Like</button></div><div style="font-size:11px;display:flex;flex-direction:column;gap:6px;"><button onclick="vt.textContent=\'1. HTML Step 1\'" style="background:#272727;color:#fff;border:none;padding:8px;border-radius:8px;text-align:left;">1. HTML Step 1</button><button onclick="vt.textContent=\'2. HLS Streaming\'" style="background:#272727;color:#fff;border:none;padding:8px;border-radius:8px;text-align:left;">2. HLS Streaming</button></div></div>'],
      ['Chunked Resumable Video Upload Pipeline', 'വലിയ വീഡിയോ ഫയലുകൾ 5MB കഷണങ്ങളായി മുറിച്ച് അപ്‌ലോഡ് ചെയ്യുന്നത്.', '// Split File.slice(offset, offset + 5MB) with retry & ETag checksum verification'],
      ['FFmpeg Transcoding & HLS Multi-Bitrate (1080p/480p/240p)', 'നെറ്റ് വേഗതയ്ക്ക് അനുസരിച്ച് ക്വാളിറ്റി തനിയെ മാറുന്ന Adaptive Streaming.', '// Transcode source -> master.m3u8 manifest pointing to 1080p, 720p, 360p .ts segments'],
      ['Global CDN Edge Caching & Thumbnail Previews', 'ലോകമെമ്പാടുമുള്ള യൂസർമാർക്ക് ബഫറിംഗ് ഇല്ലാതെ വീഡിയോ എത്തിക്കാൻ CDN.', '// Serve immutable video chunks from edge PoPs with Cache-Control: max-age=31536000'],
      ['Feed Ranking, Watch History & Recommendations', 'യൂസർ കാണുന്ന വീഡിയോകൾക്ക് അനുസരിച്ച് ഹോം ഫീഡ് തിരഞ്ഞെടുക്കാൻ.', '// Candidate generation + watch-completion ranking + fresh creator diversity'],
      ['Live Stream Low-Latency Chat & Global Scaling', 'ലക്ഷക്കണക്കിന് പേർ ഒരേസമയം ലൈവ് ചാറ്റും കമന്റുകളും ചെയ്യുമ്പോൾ ശക്തമാക്കാൻ.', '// Sharded SSE/WebSocket pub-sub rooms partitioned by videoId'],
    ],
  },
];

// Memoized cache for generated curriculum parts
const CACHE: Partial<Record<CurriculumTrackId, CurriculumPart[]>> = {};

export function getCurriculumParts(trackId: CurriculumTrackId): CurriculumPart[] {
  if (CACHE[trackId]) return CACHE[trackId]!;

  const parts: CurriculumPart[] = [];
  const trackMeta = CURRICULUM_TRACKS.find((t) => t.id === trackId)!;

  if (trackId === 'reading_250') {
    for (let n = 1; n <= 250; n++) {
      let moduleIndex = 0;
      let title = '';
      let targetText = '';
      let phonetic = '';
      let explanationMl = '';
      let explanationEn = '';
      let explanationHi = '';
      let exampleSentence = '';
      let letters: CurriculumLetterTile[] | undefined;

      if (n <= 26) {
        moduleIndex = 0;
        const [ch, snd, word, mlWord] = ENGLISH_ALPHABET[n - 1];
        const mlRef = MALAYALAM_VOWEL_SEEDS[n - 1];
        title = `Letter ${ch} (${word}) · അക്ഷരം ${ch}`;
        targetText = `${ch} for ${word}`;
        phonetic = `${snd} (${word})`;
        explanationMl = `ഇംഗ്ലീഷ് അക്ഷരം "${ch}" (${ch.toLowerCase()}) — ഉച്ചാരണം: ${snd}. ഉദാഹരണം: ${word} (${mlWord}). മലയാളത്തിലെ "${mlRef[0]}" പോലെയുള്ള അടിസ്ഥാന ശബ്ദവുമായി ബന്ധപ്പെടുത്തി പഠിക്കാം.`;
        explanationEn = `Alphabet Letter ${ch} (${ch.toLowerCase()}): Pronounced "${snd}". Starter word: ${word}.`;
        explanationHi = `अंग्रेजी अक्षर "${ch}" (${ch.toLowerCase()}) — उच्चारण: ${snd}. उदाहरण: ${word}.`;
        exampleSentence = `${ch} is for ${word}. Touch to hear ${ch}!`;
        letters = [
          { char: ch, sound: snd, word },
          { char: ch.toLowerCase(), sound: snd, word: mlWord },
          { char: mlRef[0], sound: mlRef[1], word: mlRef[2] },
        ];
      } else if (n <= 52) {
        moduleIndex = 1;
        const idx = n - 27;
        const vowels = ['A', 'E', 'I', 'O', 'U'];
        const v = vowels[idx % vowels.length];
        const pairs: Record<string, [string, string, string]> = {
          A: ['Apple / Cake', 'അ / എയ്', 'Short "അ" (Cat) & Long "എയ്" (Cake)'],
          E: ['Egg / Tree', 'എ / ഈ', 'Short "എ" (Pen) & Long "ഈ" (Tree)'],
          I: ['Ink / Kite', 'ഇ / ഐ', 'Short "ഇ" (Sit) & Long "ഐ" (Kite)'],
          O: ['Orange / Home', 'ഒ / ഓ', 'Short "ഒ" (Hot) & Long "ഓ" (Home)'],
          U: ['Umbrella / Cute', 'അ / യു', 'Short "അ" (Sun) & Long "യു" (Cute)'],
        };
        const [ex, snd, note] = pairs[v];
        title = `Vowel Focus #${idx + 1}: "${v}" Sound (${ex})`;
        targetText = `${v} — ${ex}`;
        phonetic = snd;
        explanationMl = `സ്വരാക്ഷരം "${v}" വാക്കുകളിൽ വരുന്ന വിധം: ${note}. വാക്കുകൾക്കനുസരിച്ച് സ്വരം മാറുന്നത് ശ്രദ്ധിക്കൂ.`;
        explanationEn = `Vowel "${v}" sound practice (${idx + 1}/26): ${note}.`;
        explanationHi = `स्वर "${v}" की ध्वनि (${idx + 1}/26): ${note}.`;
        exampleSentence = `Practice reading aloud: ${ex}.`;
        letters = [{ char: v, sound: snd, word: ex }];
      } else if (n <= 100) {
        moduleIndex = 2;
        const idx = n - 53;
        const [blend, snd, word, mlMean] = TWO_LETTER_BLENDS[idx % TWO_LETTER_BLENDS.length];
        const variantNum = Math.floor(idx / TWO_LETTER_BLENDS.length) + 1;
        title = `Blend #${idx + 1}: ${blend}${variantNum > 1 ? ` (Drill ${variantNum})` : ''}`;
        targetText = `${word}`;
        phonetic = snd;
        explanationMl = `കൂട്ടി വായന (Blending Step ${idx + 1}): "${blend}" — രണ്ടക്ഷരങ്ങൾ ചേർത്ത് "${snd}" എന്ന് വായിക്കുന്നു. അർത്ഥം: ${mlMean}.`;
        explanationEn = `Two-letter blending (${blend}): Say "${word}" smoothly in one breath (${mlMean}).`;
        explanationHi = `दो अक्षर जोड़कर पढ़ना (${blend}): एक साथ "${word}" बोलें।`;
        exampleSentence = `Read aloud smoothly: "${word}" — ${mlMean}.`;
        const splitChars = word.replace(/[^a-zA-Z]/g, '').split('');
        letters = splitChars.map((c) => ({ char: c, sound: c.toLowerCase() }));
      } else if (n <= 150) {
        moduleIndex = 3;
        const idx = n - 101;
        const [combo, mlMean, sent] = THREE_LETTER_WORDS[idx % THREE_LETTER_WORDS.length];
        const wordOnly = combo.split('=').pop()?.trim() || combo;
        const pass = Math.floor(idx / THREE_LETTER_WORDS.length) + 1;
        title = `3-Letter Word #${idx + 1}: ${wordOnly}${pass > 1 ? ` (Practice ${pass})` : ''}`;
        targetText = wordOnly;
        phonetic = mlMean;
        explanationMl = `മൂന്നക്ഷര വാക്ക് കൂട്ടി വായിക്കാം: ${combo}. മലയാളം ഉച്ചാരണവും അർത്ഥവും: ${mlMean}.`;
        explanationEn = `Read 3-letter word smoothly: ${combo}.`;
        explanationHi = `तीन अक्षर का शब्द पढ़ें: ${combo}.`;
        exampleSentence = sent;
        letters = wordOnly.split('').map((c) => ({ char: c, sound: c.toLowerCase() }));
      } else if (n <= 200) {
        moduleIndex = 4;
        const idx = n - 151;
        const [cluster, mlEx, rule] = FLUENT_CLUSTERS[idx % FLUENT_CLUSTERS.length];
        title = `Sound Cluster #${idx + 1}: ${cluster}`;
        targetText = cluster.split('=').pop()?.trim() || cluster;
        phonetic = mlEx;
        explanationMl = `പ്രത്യേക അക്ഷരക്കൂട്ടങ്ങൾ (${cluster}): ${rule} ഉദാഹരണം: ${mlEx}.`;
        explanationEn = `Consonant & vowel cluster rule (${cluster}): ${rule}`;
        explanationHi = `संयुक्त ध्वनि नियम (${cluster}): ${rule}`;
        exampleSentence = rule;
      } else {
        moduleIndex = 5;
        const idx = n - 201;
        const starterSentences: [string, string, string][] = [
          ['I wake up early and read every morning.', 'ഞാൻ രാവിലെ നേരത്തെ എഴുന്നേറ്റ് വായിക്കാറുണ്ട്.', 'ai wayk up UR-lee and reed EV-ree MOR-ning.'],
          ['Please open the book and look at page one.', 'ദയവായി പുസ്തകം തുറന്ന് ഒന്നാം പേജ് നോക്കൂ.', 'pleez OH-pen thuh book and look at payj wun.'],
          ['Reading a few lines daily makes English very easy.', 'ദിവസവും കുറച്ച് വരികൾ വായിച്ചാൽ ഇംഗ്ലീഷ് വളരെ എളുപ്പമാകും.', 'REE-ding uh fyoo lainz DAY-lee mayks ING-lish VE-ree EE-zee.'],
          ['Can you tell me the way to the nearest bus stop?', 'അടുത്തുള്ള ബസ് സ്റ്റോപ്പിലേക്കുള്ള വഴി പറഞ്ഞു തരാമോ?', 'kan yoo tel mee thuh way too thuh NEER-est bus stop?'],
          ['Learning slowly from Step 1 builds lifelong confidence.', 'ഒന്നാമത്തെ പടി മുതൽ പതുക്കെ പഠിക്കുന്നത് എന്നും ആത്മവിശ്വാസം നൽകും.', 'LUR-ning SLOH-lee from step wun bildz LAIF-long KON-fi-dens.'],
        ];
        const [enS, mlS, ph] = starterSentences[idx % starterSentences.length];
        title = `Fluent Reading Drill #${idx + 1}`;
        targetText = enS;
        phonetic = ph;
        explanationMl = `വാക്യം ഒഴുക്കോടെ വായിക്കാം (ഭാഗം ${n}/250): "${mlS}" — ഓരോ വാക്കും നിർത്താതെ ചേർത്ത് വായിക്കുക.`;
        explanationEn = `Fluent Reading Drill ${idx + 1}/50: Practice natural rhythm and pauses.`;
        explanationHi = `धाराप्रवाह पठन अभ्यास ${idx + 1}/50: बिना रुके पूरे वाक्य को पढ़ें।`;
        exampleSentence = `${enS} (${mlS})`;
      }

      parts.push({
        id: `read-${n}`,
        trackId,
        partNumber: n,
        moduleIndex,
        moduleName: trackMeta.modules[moduleIndex],
        title,
        targetText,
        phonetic,
        speechCode: 'en-US',
        explanationMl,
        explanationEn,
        explanationHi,
        exampleSentence,
        letters,
      });
    }
  } else if (trackId === 'spoken_380') {
    const boundaries = [40, 90, 145, 195, 245, 300, 350, 380];
    let prevEnd = 0;
    for (let mIdx = 0; mIdx < SPOKEN_SCENARIOS.length; mIdx++) {
      const end = boundaries[mIdx];
      const mod = SPOKEN_SCENARIOS[mIdx];
      for (let n = prevEnd + 1; n <= end; n++) {
        const localIdx = n - prevEnd - 1;
        const [label, qA, mlA, repB, mlTip] = mod.situations[localIdx % mod.situations.length];
        const cycle = Math.floor(localIdx / mod.situations.length) + 1;
        const focusLabel = cycle === 1 ? '' : cycle === 2 ? ' · Follow-Up Reply' : ` · Practice Variation ${cycle}`;
        parts.push({
          id: `spoken-${n}`,
          trackId,
          partNumber: n,
          moduleIndex: mIdx,
          moduleName: trackMeta.modules[mIdx],
          title: `Class ${n}: ${label}${focusLabel}`,
          targetText: repB,
          phonetic: qA,
          speechCode: 'en-US',
          explanationMl: `${mlTip} മറ്റൊരാൾ "${qA}" (${mlA}) എന്ന് ചോദിച്ചാൽ മറുപടിയായി "${repB}" എന്ന് പറയാം.`,
          explanationEn: `Real-life conversation (${label}): Reply naturally with "${repB}" when asked "${qA}".`,
          explanationHi: `रोज़मर्रा की बातचीत (${label}): जब कोई "${qA}" पूछे, तो विनम्रता से "${repB}" कहें।`,
          dialogueSpeakerA: qA,
          dialogueReplyB: repB,
          exampleSentence: `A: "${qA}" → You: "${repB}"`,
        });
      }
      prevEnd = end;
    }
  } else {
    // coding_650: 650 progressive steps from <title> to WhatsApp & YouTube scale
    let partCursor = 1;
    for (const mod of CODING_MODULE_SEEDS) {
      for (let i = 0; i < mod.count; i++) {
        const [baseTitle, baseMl, baseCode] = mod.topics[i % mod.topics.length];
        const cycle = Math.floor(i / mod.topics.length) + 1;
        const subStage =
          cycle === 1
            ? 'Core Step'
            : cycle === 2
            ? 'Hands-On Variation'
            : cycle === 3
            ? 'Edge Cases & Responsive Polish'
            : `Scale & Production Drill #${cycle}`;

        const partNum = partCursor++;
        parts.push({
          id: `code-${partNum}`,
          trackId,
          partNumber: partNum,
          moduleIndex: mod.moduleIndex,
          moduleName: trackMeta.modules[mod.moduleIndex],
          title: `Part ${partNum}: ${baseTitle} (${subStage})`,
          targetText: `${baseTitle} — ${subStage}`,
          phonetic: trackMeta.modules[mod.moduleIndex],
          speechCode: 'en-US',
          explanationMl: `ഭാഗം ${partNum}/650: ${baseMl} (${subStage}). ചെറിയ വെബ്സൈറ്റിൽ നിന്ന് WhatsApp / YouTube പോലുള്ള വലിയ സിസ്റ്റത്തിലേക്കുള്ള പടി.`,
          explanationEn: `Part ${partNum}/650 (${subStage}): Master ${baseTitle} as a building block toward production web platforms.`,
          explanationHi: `भाग ${partNum}/650 (${subStage}): छोटे वेब पेज से WhatsApp / YouTube जैसे बड़े प्लेटफॉर्म की ओर अगला कदम।`,
          exampleSentence: baseCode.slice(0, 140),
          codeSnippet: baseCode,
        });
      }
    }
  }

  CACHE[trackId] = parts;
  return parts;
}
