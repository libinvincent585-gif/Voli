export type OutputMode = 'website' | 'doubt' | 'story_video' | 'plan_creative' | 'language_class';

export interface CategoryItem {
  id: string;
  name: string;
  category:
    | 'English & Languages'
    | 'Market-First Inventions'
    | 'School & Education'
    | 'Websites & Games'
    | 'House & Land'
    | 'Agri, Electronics & DIY'
    | 'Health, Social & Life'
    | 'Business & Finance'
    | 'Stories & Media';
  outputMode: OutputMode;
  prompt: string;
}

export const CATEGORIES_120: CategoryItem[] = [
  // 0. English, World Languages & Step-1 Scratch Learning (L1-L16) -> outputMode: 'language_class'
  { id: 'L1', name: 'Basic English (Step 1)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Basic English from Step 1 (ഒന്നേന്ന് മുതൽ): alphabet sounds, vowels/consonants, greetings, pronouns, simple present sentences, and interactive spoken practice cards.' },
  { id: 'L2', name: 'Spoken English Fluency', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach daily Spoken English conversations from basic fundamentals: polite greetings, asking directions, shopping, workplace phrases, and pronunciation tips with spoken examples.' },
  { id: 'L3', name: 'English Grammar Core', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach English Grammar step-by-step from basics: parts of speech, is/am/are/was/were, 12 tenses with crystal-clear everyday examples, articles, and common mistake fixes.' },
  { id: 'L4', name: 'English Vocabulary & Sentences', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach essential everyday English Vocabulary and sentence-building patterns from basics: 15 high-frequency action verbs, connecting words, and touch-to-speak practice sentences.' },
  { id: 'L5', name: 'English Pronunciation & Accent', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach English pronunciation and clear speaking clarity from Step 1: silent letters, word stress, th/v/w sounds, intonation, and read-aloud tongue-training drills.' },
  { id: 'L6', name: 'Coding Step 1 (HTML/CSS/JS)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach website coding from Step 1 (ഒന്നേന്ന് മുതൽ) in tiny interactive bites: start with <title>, then <h1> heading, <p> paragraph, <button>, CSS styling, and JS click action with live touchable preview.' },
  { id: 'L7', name: 'Malayalam Basics (മലയാളം)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Malayalam (മലയാളം) from Step 1: vowel sounds (സ്വരങ്ങൾ), everyday spoken phrases (നമസ്കാരം, സുഖമാണോ?), pronunciation transliteration, and interactive audio cards.' },
  { id: 'L8', name: 'Tamil Basics (தமிழ்)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Tamil (தமிழ்) from Step 1: Uyir vowels, polite everyday greetings, numbers, daily travel/market phrases, phonetic guide, and spoken pronunciation cards.' },
  { id: 'L9', name: 'Kannada Basics (ಕನ್ನಡ)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Kannada (ಕನ್ನಡ) from Step 1: foundational vowel script, essential daily spoken sentences (ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಾ?), and interactive pronunciation practice.' },
  { id: 'L10', name: 'Hindi Basics (हिन्दी)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Hindi (हिन्दी) from Step 1: Swar/Vyanjan sounds, everyday conversation starters, polite pronouns (आप/तुम), and guided spoken practice drills.' },
  { id: 'L11', name: 'Arabic Basics (العربية)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Arabic (العربية) from Step 1: basic alphabet orientation, essential greetings (As-salamu alaykum, Shukran), numbers, and touch-to-hear pronunciation cards.' },
  { id: 'L12', name: 'Japanese Basics (日本語)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Japanese from Step 1: Hiragana vowel Foundations (あ-い-う-え-お), polite daily greetings (Konnichiwa, Arigatou gozaimasu), sentence particle basics, and audio practice.' },
  { id: 'L13', name: 'Spanish Basics (Español)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Spanish from Step 1: phonetic vowel rules, everyday greetings, ser vs estar basics, and interactive spoken sentence cards.' },
  { id: 'L14', name: 'French Basics (Français)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach French from Step 1: French vowel/nasal sounds, polite cafe and travel phrases, basic verb conjugation, and spoken pronunciation practice.' },
  { id: 'L15', name: 'German Basics (Deutsch)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach German from Step 1: pronunciation rules, everyday greetings, noun gender basics (der/die/das), and interactive spoken drills.' },
  { id: 'L16', name: 'Mandarin Chinese (中文)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach Mandarin Chinese from Step 1: Pinyin tones (1st–4th tone), daily greetings (Ni hao, Xie xie), numbers 1–10, and interactive spoken practice.' },
  { id: 'L17', name: '250-Part Reading & Phonics', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach 250-part step-by-step phonics, letter blending (കൂട്ടി വായന), vowel pairs, and fluent English reading through Malayalam with read-aloud voice in Interactive Chat Class.' },
  { id: 'L18', name: '380 Spoken Conversation Classes', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach 380 spoken English conversation classes on how to talk to people in daily life, home, shops, travel, hospital, office, and interviews through Malayalam.' },
  { id: 'L19', name: '650-Part Coding (Site → WhatsApp/YT)', category: 'English & Languages', outputMode: 'language_class', prompt: 'Teach website coding step-by-step across 650 structured parts from <title> and HTML/CSS/JS basics up to WhatsApp chat and YouTube streaming systems inside the classroom.' },

  // 1. Market-First New Products & Inventions (1-22) -> outputMode: 'doubt' | 'plan_creative'
  { id: '1', name: 'Passive Cooling Raincoat', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Design a market-first heat-reflective outerwear raincoat without electricity, batteries, or pumps using safe, non-penetrating passive cooling materials, step-by-step prototype build/test plan, and market viability.' },
  { id: '2', name: 'Zero-Power Dew Collector', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Invent a market-first portable solar-radiative dew-harvesting cone for arid mornings with zero external power, safe food-grade materials, step-by-step prototype build, and feasibility verification.' },
  { id: '3', name: 'Off-Grid PCM Lunch Chiller', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Brainstorm a market-first zero-electricity lunchbox liner using bio-based Phase Change Materials that keeps meals cool for 8 hours without ice packs, with material safety and prototype test steps.' },
  { id: '4', name: 'Herbal Cooling Sportswear', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Invent a skin-safe herbal cooling textile finish for humid outdoor workers using non-irritating plant hydrosol microcapsules, safe wash-durability testing, and market viability analysis.' },
  { id: '5', name: 'Seaweed Water-Soluble Wrap', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Formulate an uninvented marine-safe transparent food wrap made from red seaweed and food-grade natural plasticizers, including kitchen prototype steps and shelf-life tests.' },
  { id: '6', name: 'Gait-Powered Shoe Harvester', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Design a market-first mechanical heel-strike micro-generator insole to trickle-charge emergency beacons safely, with ergonomic comfort testing and cost breakdown.' },
  { id: '7', name: 'First-Flush Rainwater Diverter', category: 'Market-First Inventions', outputMode: 'plan_creative', prompt: 'Invent a zero-maintenance gravity-ball roof rainwater first-flush diverter and charcoal pre-filter built from affordable food-grade PVC and stainless mesh.' },
  { id: '8', name: 'Solar Parabolic Food Cooker', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Design a foldable, wind-resistant parabolic solar oven using safe anodized aluminum reflectors and insulated glass dome with step-by-step heat-retention test.' },
  { id: '9', name: 'Bio-Char Greywater Column', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Create a market-first household greywater filtration cartridge layering coconut-shell biochar, washed silica sand, and gravel for safe garden reuse.' },
  { id: '10', name: 'Mycelium Acoustic Wall Tile', category: 'Market-First Inventions', outputMode: 'plan_creative', prompt: 'Develop fire-retardant acoustic wall panels grown from rice husk waste and mycelium binder, covering safe heat-curing steps and interior market viability.' },
  { id: '11', name: 'Passive Window Air Cooler', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Invent an electricity-free terracotta Venturi window insert that cools incoming dry breeze via safe evaporative capillary channels and pest-proof mesh.' },
  { id: '12', name: 'Braille Tactile Pill Cap', category: 'Market-First Inventions', outputMode: 'plan_creative', prompt: 'Design a low-cost mechanical snap-on medicine bottle cap with rotating tactile dose dials and Braille markers for visually impaired seniors.' },
  { id: '13', name: 'Clip-On Helmet Fog Deflector', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Design a zero-battery aerodynamic breath-channel deflector clip for motorcycle helmets that prevents visor fogging in heavy monsoon rain.' },
  { id: '14', name: 'Magnetic Gutter Leaf Sifter', category: 'Market-First Inventions', outputMode: 'plan_creative', prompt: 'Invent a telescoping ground-level roof gutter cleaner and snap-in vortex leaf screen requiring zero ladder climbing.' },
  { id: '15', name: 'Bitter-Seed Pest Repellent', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Formulate a non-toxic biodegradable neem and lemongrass slow-release clay pellet for organic kitchen gardens, with soil safety and rainfall persistence tests.' },
  { id: '16', name: 'Foldable Flood-Barrier Curb', category: 'Market-First Inventions', outputMode: 'plan_creative', prompt: 'Design a compact interlocking recycled-rubber doorway flood dam that deploys in 60 seconds without sandbags, including hydrostatic seal testing.' },
  { id: '17', name: 'UV-C Gravity Bottle Cap', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Evaluate feasibility and safe design of a hand-crank dynamo micro-UV water purifier cap for hikers, verifying battery-free disinfection dose calculations.' },
  { id: '18', name: 'Acoustic Wildlife Fence', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Design a humane solar-charged directional ultrasonic deterrent for small farm perimeters that protects crops without harming livestock or pets.' },
  { id: '19', name: 'Heat-Color Spoilage Sticker', category: 'Market-First Inventions', outputMode: 'doubt', prompt: 'Brainstorm a safe food-grade natural anthocyanin pH indicator sticker for milk and produce crates that changes color before spoilage occurs.' },
  { id: '20', name: 'Stair-Climber Grocery Caddy', category: 'Market-First Inventions', outputMode: 'plan_creative', prompt: 'Engineer a lightweight tri-wheel folding grocery trolley with self-braking step lock for multi-story walk-up apartments without elevators.' },
  { id: '21', name: 'Zero-Glue Banana Fiber Cup', category: 'Market-First Inventions', outputMode: 'plan_creative', prompt: 'Design a hot-pressed banana stem fiber disposable beverage cup coated with safe beeswax-carnauba blend as a zero-plastic startup product.' },
  { id: '22', name: 'Modular Desk Posture Cushion', category: 'Market-First Inventions', outputMode: 'plan_creative', prompt: 'Create a breathable buckwheat-hull and natural-latex modular lumbar cushion engineered to prevent lower-back strain during 8-hour study or coding.' },

  // 2. School, Education & Learning (23-44) -> outputMode: 'doubt' | 'plan_creative'
  { id: '23', name: 'Physics First Principles', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain Newton\'s laws, work-energy conservation, and thermodynamics with simple everyday examples, solved step-by-step school problems, and common exam traps.' },
  { id: '24', name: 'Algebra Step-by-Step', category: 'School & Education', outputMode: 'doubt', prompt: 'Teach linear equations, quadratic factoring, and word problems step-by-step from beginner level with worked examples and practice exercises.' },
  { id: '25', name: 'Trigonometry Made Easy', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain sine, cosine, tangent ratios, unit circle intuition, and height-and-distance school problems using simple visual analogies.' },
  { id: '26', name: 'Chemical Equations Guide', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain balancing chemical equations, acids vs bases, pH scale, and reaction types in clear student-friendly steps with safe lab examples.' },
  { id: '27', name: 'Biology Cell & DNA', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain plant vs animal cells, photosynthesis, cellular respiration, and DNA replication simply for high-school biology exams.' },
  { id: '28', name: 'School Science Fair Model', category: 'School & Education', outputMode: 'plan_creative', prompt: 'Design an award-winning, safe school science fair working model (smart rainwater turbine or hydraulic bridge) with low-cost materials, assembly steps, and viva Q&A.' },
  { id: '29', name: 'Math Exam Revision Plan', category: 'School & Education', outputMode: 'plan_creative', prompt: 'Create a 14-day stress-free school math exam revision timetable combining formula sheets, active recall drills, and timed mock tests.' },
  { id: '30', name: 'Beginner Python Lesson', category: 'School & Education', outputMode: 'doubt', prompt: 'Teach Python variables, loops, functions, and lists to a school beginner with clear analogies, mini exercises, and common bug fixes.' },
  { id: '31', name: 'World History Timeline', category: 'School & Education', outputMode: 'doubt', prompt: 'Summarize major turning points in world history from ancient river civilizations to the Industrial Revolution and digital age in an easy timeline.' },
  { id: '32', name: 'Geography & Climate Zones', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain monsoon winds, plate tectonics, ocean currents, and climate zones simply for school geography learners.' },
  { id: '33', name: 'English Grammar & Essays', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain English tenses, active-passive voice, punctuation rules, and a crisp 5-paragraph essay structure with model examples.' },
  { id: '34', name: 'Malayalam Essay & Grammar', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain Malayalam essay writing structure, sandhi/samasam basics, and clean formal vocabulary tips for school students.' },
  { id: '35', name: 'Calculus Intuition Guide', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain derivatives as instantaneous rate of change and integrals as accumulated area using intuitive everyday examples.' },
  { id: '36', name: 'Astronomy & Solar System', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain planetary orbits, eclipses, black holes, and how telescopes observe distant galaxies in accessible language for students.' },
  { id: '37', name: 'Electricity & Circuits 101', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain voltage, current, resistance (Ohm\'s Law), series vs parallel circuits, and household fuse safety with simple water-pipe analogies.' },
  { id: '38', name: 'Active Recall Study Plan', category: 'School & Education', outputMode: 'plan_creative', prompt: 'Build a daily school & college study method using Pomodoro focus blocks, Feynman technique, and spaced-repetition flashcards.' },
  { id: '39', name: 'Economics Supply & Demand', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain supply, demand, inflation, GDP, and interest rates clearly with everyday marketplace examples for students.' },
  { id: '40', name: 'Vocabulary & Reading Coach', category: 'School & Education', outputMode: 'plan_creative', prompt: 'Create a 30-day school reading comprehension and root-word vocabulary building plan with daily 15-minute exercises.' },
  { id: '41', name: 'Civics & Constitution Guide', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain fundamental rights, democratic governance, separation of powers, and local self-government clearly for students.' },
  { id: '42', name: 'Robotics Club Starter', category: 'School & Education', outputMode: 'plan_creative', prompt: 'Plan a beginner 6-week school robotics workshop covering sensors, simple gears, line-following logic, and safe low-voltage breadboards.' },
  { id: '43', name: 'Public Speaking for Kids', category: 'School & Education', outputMode: 'plan_creative', prompt: 'Design a gentle 2-week school speech and elocution confidence guide covering voice projection, cue cards, and stage calm.' },
  { id: '44', name: 'Quantum Computing Basics', category: 'School & Education', outputMode: 'doubt', prompt: 'Explain qubits, superposition, and entanglement using simple everyday analogies suitable for curious high-school students.' },

  // 3. Websites, Playable Browser Games & Apps (45-70) -> outputMode: 'website'
  { id: '45', name: 'SaaS Web App', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a gorgeous, fully responsive SaaS landing page for an AI video editor with live interactive preview and pricing switcher.' },
  { id: '46', name: 'Landing Page', category: 'Websites & Games', outputMode: 'website', prompt: 'Create a high-converting dark-mode product landing page with hero section, feature cards, and interactive pricing calculator.' },
  { id: '47', name: 'Portfolio Site', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a sleek minimalist developer and designer portfolio website with filterable project showcase and working contact form.' },
  { id: '48', name: 'Playable Snake Game', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a complete playable HTML5 canvas Snake arcade game with keyboard/touch controls, high score tracking, and restart button.' },
  { id: '49', name: 'Space Shooter Game', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a playable HTML5 Space Shooter browser game with player movement, laser firing, enemy waves, score counter, and game-over restart.' },
  { id: '50', name: 'Memory Card Game', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a playable interactive Memory Card Match game app with flip animations, move counter, timer, and win modal.' },
  { id: '51', name: '2048 Puzzle Game', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a fully playable 2048 sliding number puzzle browser game with arrow/swipe controls and best score tracking.' },
  { id: '52', name: 'Trivia Quiz Game', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a playable interactive Trivia Quiz game app with multiple-choice questions, countdown timer, streaks, and final scorecard.' },
  { id: '53', name: 'Tic-Tac-Toe AI Game', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a playable Tic-Tac-Toe browser game with smart AI opponent, score tally, and instant rematch.' },
  { id: '54', name: 'School Study Flashcards', category: 'Websites & Games', outputMode: 'website', prompt: 'Build an interactive school study flashcard & quiz web app with flip cards, custom card creator, and score tracking.' },
  { id: '55', name: 'Calculator Tool', category: 'Websites & Games', outputMode: 'website', prompt: 'Build an advanced financial compound interest & EMI calculator web app with visual breakdown and clean UI.' },
  { id: '56', name: 'Task Manager App', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a fully working Kanban board task manager web app with status filters and local storage.' },
  { id: '57', name: 'Pomodoro Focus Timer', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a sleek minimalist Pomodoro study & work timer web app with custom session intervals and statistics.' },
  { id: '58', name: 'Weather Dashboard UI', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a clean animated weather forecast web app UI with city switcher and hourly metrics.' },
  { id: '59', name: 'E-Commerce Storefront', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a responsive e-commerce product catalog web app with shopping cart drawer and instant checkout summary.' },
  { id: '60', name: 'Expense Tracker App', category: 'Websites & Games', outputMode: 'website', prompt: 'Build an interactive monthly expense tracker web app with category breakdown and budget totals.' },
  { id: '61', name: 'Recipe Finder App', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a recipe finder web app that filters and suggests dishes based on ingredients entered by the user.' },
  { id: '62', name: 'Color Palette Studio', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a color palette generator and WCAG contrast checker web app for UI designers.' },
  { id: '63', name: 'Markdown Live Editor', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a split-pane Markdown editor web app with live HTML preview and one-click copy buttons.' },
  { id: '64', name: 'Habit Streak Tracker', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a 30-day streak habit tracker web app with daily check-ins and completion percentage.' },
  { id: '65', name: 'Resume Builder Web App', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a live resume builder web app with real-time preview and printable layout.' },
  { id: '66', name: 'Poll & Voting App', category: 'Websites & Games', outputMode: 'website', prompt: 'Build an interactive live poll and voting results web app with animated percentage bars.' },
  { id: '67', name: 'Piano Synthesizer', category: 'Websites & Games', outputMode: 'website', prompt: 'Build an onscreen playable virtual piano synthesizer web app using Web Audio API.' },
  { id: '68', name: 'Canvas Drawing Board', category: 'Websites & Games', outputMode: 'website', prompt: 'Build an HTML5 canvas drawing board web app with brush sizes, colors, and PNG image export.' },
  { id: '69', name: 'Password Strength Auditor', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a secure password generator and entropy strength auditor web app with one-click copy.' },
  { id: '70', name: 'Typing Speed Game', category: 'Websites & Games', outputMode: 'website', prompt: 'Build a playable WPM typing speed test game app with real-time accuracy tracking and timer.' },

  // 4. House Construction & Land / Plot Suitability (71-86) -> outputMode: 'doubt' | 'plan_creative'
  { id: '71', name: 'Land & Plot Suitability Check', category: 'House & Land', outputMode: 'doubt', prompt: 'Perform a complete land & plot suitability verification checklist: soil bearing capacity, flood/drainage risk, road width, sun orientation, water table, and legal title checks before buying residential land.' },
  { id: '72', name: 'Plot Legal & Title Audit', category: 'House & Land', outputMode: 'doubt', prompt: 'Explain the complete land title deed verification, encumbrance certificate, survey sketch, zoning rules, and building setback regulations before construction.' },
  { id: '73', name: 'Flood & Drainage Site Check', category: 'House & Land', outputMode: 'doubt', prompt: 'How do you verify whether a residential plot or location is safe from monsoon waterlogging, flash-flood runoff, and high groundwater seepage?' },
  { id: '74', name: 'Soil & Foundation Check', category: 'House & Land', outputMode: 'doubt', prompt: 'How do soil bearing capacity, clay shrinkage, slope stability, and water table depth determine house foundation safety and waterproofing?' },
  { id: '75', name: 'House Floor Plan 3BHK', category: 'House & Land', outputMode: 'plan_creative', prompt: 'Design a practical 1800 sq ft 3-bedroom climate-friendly house floor plan with natural cross-ventilation, sunlight orientation, and functional zoning.' },
  { id: '76', name: 'Home Construction Budget', category: 'House & Land', outputMode: 'plan_creative', prompt: 'Create a realistic stage-by-stage house construction cost breakdown from earthwork and foundation to roofing, plumbing, electrical, and finishing.' },
  { id: '77', name: 'Natural Cooling Home', category: 'House & Land', outputMode: 'doubt', prompt: 'How can a house stay naturally cool in tropical summers without heavy AC using roof insulation, courtyards, shading overhangs, and cross-ventilation?' },
  { id: '78', name: 'Rainwater Sump Design', category: 'House & Land', outputMode: 'plan_creative', prompt: 'Design a step-by-step home rooftop rainwater harvesting, sand-charcoal filtration, and underground sump/well recharge plan.' },
  { id: '79', name: 'Bricks vs AAC Blocks Audit', category: 'House & Land', outputMode: 'doubt', prompt: 'Compare red clay bricks, AAC blocks, interlocking mud blocks, and RCC framing for thermal comfort, structural strength, moisture safety, and cost.' },
  { id: '80', name: 'Home Solar Panel Layout', category: 'House & Land', outputMode: 'plan_creative', prompt: 'Create a rooftop solar panel kW sizing, inverter placement, net-metering, and household electrical load balance plan.' },
  { id: '81', name: 'Home Renovation Blueprint', category: 'House & Land', outputMode: 'plan_creative', prompt: 'Create a step-by-step renovation blueprint and budget control plan for upgrading an older home kitchen, damp walls, and living space.' },
  { id: '82', name: 'Ergonomic Kitchen Layout', category: 'House & Land', outputMode: 'plan_creative', prompt: 'Design an ergonomic modular kitchen work-triangle layout with wet/dry zones, chimney exhaust routing, and waterproof materials.' },
  { id: '83', name: 'Sloped Site & Retaining Wall', category: 'House & Land', outputMode: 'plan_creative', prompt: 'Plan stepped site grading, weep-hole retaining walls, septic tank setbacks, and stormwater drainage for a sloped residential plot.' },
  { id: '84', name: 'Dampness & Leak Waterproofing', category: 'House & Land', outputMode: 'doubt', prompt: 'Diagnose root causes of rising damp, terrace roof leaks, and bathroom seepage and explain proven waterproofing fixes.' },
  { id: '85', name: 'Compact Low-Budget Home', category: 'House & Land', outputMode: 'plan_creative', prompt: 'Plan an affordable 950 sq ft 2-bedroom durable starter home using cost-effective local materials and expandable column grid.' },
  { id: '86', name: 'Neighborhood & Location Check', category: 'House & Land', outputMode: 'doubt', prompt: 'Verify suitability of a location for family living or retail shop: commute radius, noise/industrial buffers, water quality, telecom signal, and resale demand.' },

  // 5. Agriculture, Electronics & Practical DIY (87-104) -> outputMode: 'doubt' | 'plan_creative'
  { id: '87', name: 'Soil pH & Crop Suitability', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'How do you test farm or garden soil pH, drainage, sunlight hours, and NPK fertility to verify which crops or fruit trees suit your exact land?' },
  { id: '88', name: 'Gravity Drip Irrigation DIY', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Design a low-cost gravity-fed raised-tank drip irrigation system for a kitchen garden or small farm with parts list and emitter spacing.' },
  { id: '89', name: 'Organic Compost Formula', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'Explain the exact carbon-to-nitrogen ratio, moisture check, aeration turning schedule, and smell-free organic composting guide for home or farm.' },
  { id: '90', name: 'Terrace Kitchen Garden', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Design a waterproof terrace vegetable garden layout using lightweight grow bags, cocopeat potting mix, and safe neem pest care.' },
  { id: '91', name: 'Indoor Hydroponics Setup', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Design an indoor Kratky or NFT hydroponic herb garden setup using safe food-grade pipes, nutrient pH checks, and LED grow light timing.' },
  { id: '92', name: 'Solar Water Pump Sizing', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'Calculate total dynamic head, daily water volume, solar panel wattage, and controller protection for an off-grid farm or borewell solar pump.' },
  { id: '93', name: 'Arduino Moisture Sensor DIY', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'Design a safe low-voltage capacitive soil moisture monitor using Arduino/ESP32 with wiring diagram, corrosion protection, and code logic.' },
  { id: '94', name: 'Emergency LED Lamp Circuit', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'Explain how to safely build a rechargeable LiFePO4 5V emergency LED desk lamp with overcharge protection resistor and current-limiting design.' },
  { id: '95', name: 'Home Inverter & MCB Safety', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'Explain earthing, RCCB/ELCB shock protection, wire gauge sizing, and inverter battery ventilation safety for everyday households.' },
  { id: '96', name: 'Solar Water Turbidity Meter', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'Design a low-cost optical water turbidity and clarity indicator powered by a tiny solar cell with safe assembly and calibration steps.' },
  { id: '97', name: 'Multimeter Troubleshooting', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'Teach beginners how to safely test continuity, DC batteries, AC outlets (with caution), and blown fuses using a digital multimeter.' },
  { id: '98', name: 'Beekeeping & Pollinator Care', category: 'Agri, Electronics & DIY', outputMode: 'doubt', prompt: 'Verify site suitability and ethical starter plan for stingless bees or backyard pollinators, including nectar plants and pesticide safety.' },
  { id: '99', name: 'Mushroom Cultivation Plan', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Create a step-by-step clean indoor oyster mushroom farming plan covering pasteurized straw substrate, humidity control, and harvest yields.' },
  { id: '100', name: 'Woodworking Coffee Table', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Design a sturdy solid-wood coffee table with mortise-and-tenon joinery, complete cut list, sanding grit progression, and non-toxic finish.' },
  { id: '101', name: 'Bicycle Tune-Up & Brakes', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Write a DIY bicycle drivetrain cleaning, chain wear check, brake pad alignment, and derailleur gear indexing guide.' },
  { id: '102', name: 'DIY Leather Wallet Craft', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Write a step-by-step beginner leathercraft guide with pattern template dimensions, saddle stitching, and edge burnishing.' },
  { id: '103', name: 'Rain-Safe Solar Dryer', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Design a passive black-box convective solar food dryer for spices, fruits, and herbs with insect mesh and temperature airflow vents.' },
  { id: '104', name: 'Greywater Banana Circle', category: 'Agri, Electronics & DIY', outputMode: 'plan_creative', prompt: 'Design a natural permaculture banana-circle greywater bio-filter pit for rural or suburban backyards with safe plant spacing.' },

  // 6. Health, Social, Career & Daily Life (105-122) -> outputMode: 'doubt' | 'plan_creative'
  { id: '105', name: 'Sleep & Focus Science', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'How do circadian rhythms, morning sunlight, blue light, and caffeine half-life affect deep sleep and next-day focus?' },
  { id: '106', name: 'Hydration & Balanced Diet', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'Explain practical daily protein, fiber, micronutrient, and hydration habits based on nutritional science without extreme fad diets.' },
  { id: '107', name: 'Desk Posture & Ergonomics', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'How do monitor eye-level, chair lumbar support, and micro-break stretches prevent neck stiffness and wrist strain?' },
  { id: '108', name: 'Home First-Aid & Safety Kit', category: 'Health, Social & Life', outputMode: 'plan_creative', prompt: 'Build a complete family first-aid box checklist, burn/cut initial care guide, and household fire/electrical emergency readiness plan.' },
  { id: '109', name: 'Workout 4-Day Schedule', category: 'Health, Social & Life', outputMode: 'plan_creative', prompt: 'Create a balanced 4-day strength and mobility workout plan suitable for busy schedules with warm-up and progressive overload rules.' },
  { id: '110', name: 'Meal Prep Weekly Menu', category: 'Health, Social & Life', outputMode: 'plan_creative', prompt: 'Design a balanced 7-day affordable high-protein home-cooked meal prep menu with organized grocery list.' },
  { id: '111', name: 'Social Etiquette & Confidence', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'How do you handle awkward conversations gracefully, remember names, set polite boundaries, and speak confidently in new social groups?' },
  { id: '112', name: 'Conflict Resolution Guide', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'How do you resolve workplace or family disagreements calmly using active listening and non-defensive problem framing?' },
  { id: '113', name: 'Career Switch Roadmap', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'What is the safest step-by-step strategy to transition into a new career field with skill audits and financial runway protection?' },
  { id: '114', name: 'Consumer Rights & Refunds', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'What practical documentation, warranty checks, and escalation steps protect consumers against defective goods or unfair charges?' },
  { id: '115', name: 'Digital Privacy & Scam Guard', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'Explain password managers, hardware/app 2FA, UPI/card fraud red flags, and everyday phishing defenses in clear practical steps.' },
  { id: '116', name: 'Critical Thinking & Fact-Check', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'How can someone verify viral social media news, spot logical fallacies, and evaluate primary scientific evidence?' },
  { id: '117', name: 'Personal Finance 101', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'Explain emergency funds, term vs health insurance priority, inflation, compound interest, and low-cost index funds simply.' },
  { id: '118', name: 'Stress & Mindfulness Routine', category: 'Health, Social & Life', outputMode: 'plan_creative', prompt: 'Structure a realistic 21-day mindfulness, box-breathing, and digital sunset evening routine to reduce chronic stress.' },
  { id: '119', name: 'Healthy Cooking Fundamentals', category: 'Health, Social & Life', outputMode: 'plan_creative', prompt: 'Develop a flavorful 20-minute weeknight recipe guide explaining heat control, spice blooming, and balanced plating.' },
  { id: '120', name: 'Smart Travel Itinerary', category: 'Health, Social & Life', outputMode: 'plan_creative', prompt: 'Plan a realistic 7-day cultural, transit, and budget-friendly travel itinerary with packing checklist and local safety tips.' },
  { id: '121', name: 'Minimalist Wardrobe Plan', category: 'Health, Social & Life', outputMode: 'plan_creative', prompt: 'Curate a practical 30-piece breathable capsule wardrobe checklist adaptable for work, rain, and casual travel.' },
  { id: '122', name: 'Senior Home Accessibility', category: 'Health, Social & Life', outputMode: 'doubt', prompt: 'Assess home safety suitability for elderly parents: anti-slip bathroom flooring, grab bars, night lighting, and low-threshold walkways.' },

  // 7. Business, Work & Income Strategy (123-138) -> outputMode: 'plan_creative' | 'doubt'
  { id: '123', name: 'Daily Income Plan', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Create a practical 30-day skill-based side-income execution plan and daily time-blocking schedule with zero hype and real milestones.' },
  { id: '124', name: 'Small Shop Operations', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Outline standard operating procedures for inventory rotation, supplier terms, spoilage control, and daily cashflow in a local retail shop.' },
  { id: '125', name: 'Shop Location Feasibility', category: 'Business & Finance', outputMode: 'doubt', prompt: 'Verify suitability of a shop location before signing a lease: foot-traffic audit, parking access, rent-to-revenue ratio, and nearby competition.' },
  { id: '126', name: 'Startup Pitch Deck', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Outline a clear 10-slide startup pitch deck covering problem validation, unit economics, moat, and go-to-market milestones.' },
  { id: '127', name: 'SaaS Pricing & Packaging', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Design a clear tiered SaaS pricing model with value metrics, free trial boundaries, and annual billing incentives.' },
  { id: '128', name: 'Freelance Client Proposal', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Create a transparent freelance project scope template with milestone payments, revision limits, and delivery acceptance criteria.' },
  { id: '129', name: 'Customer Retention Flow', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Formulate an empathetic onboarding checklist and feedback workflow that reduces early customer churn.' },
  { id: '130', name: 'SEO & Content Strategy', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Create a 6-month helpful-content SEO blueprint focusing on search intent, topic clusters, and verifiable product benchmarks.' },
  { id: '131', name: 'Small Business Bookkeeping', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Outline practical weekly bookkeeping categories, GST/tax reserve habits, and cash-flow safety buffers for small business owners.' },
  { id: '132', name: 'Market & Competitor Audit', category: 'Business & Finance', outputMode: 'doubt', prompt: 'Conduct a balanced SWOT, market gap, and pricing-feasibility check before launching a new neighborhood or online service.' },
  { id: '133', name: 'B2B Outreach Sequence', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Write a respectful, value-first B2B outreach email sequence tailored to solving a verified customer bottleneck.' },
  { id: '134', name: 'Bootstrapped Budget Control', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Create an operating cost-control blueprint using open-source tools and lean validation before committing fixed overhead.' },
  { id: '135', name: 'Crowdfunding Launch Plan', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Outline a hardware or creative product crowdfunding launch plan including prototype verification, shipping math, and backer updates.' },
  { id: '136', name: 'Negotiation Playbook', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Create a structured vendor and client contract negotiation checklist covering BATNA, payment terms, and clear SLA boundaries.' },
  { id: '137', name: 'Real Estate Rental Audit', category: 'Business & Finance', outputMode: 'doubt', prompt: 'Calculate realistic net rental yield factoring property taxes, maintenance reserves, vacancy months, and repair capex.' },
  { id: '138', name: 'Brand Positioning Guide', category: 'Business & Finance', outputMode: 'plan_creative', prompt: 'Establish an authentic brand positioning statement, customer promise, and plain-language messaging guide.' },

  // 8. Stories, Scripts & Voiceover Videos (139-156) -> outputMode: 'story_video'
  { id: '139', name: 'Horror Mystery Story', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a chilling, atmospheric 3-scene horror mystery story set in a fog-bound mountain weather station.' },
  { id: '140', name: 'Comedy Sketch Script', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a hilarious 3-scene comedy script about two neighbors trying to assemble a mysterious flat-pack gadget without instructions.' },
  { id: '141', name: 'Action Chase Scene', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a high-tempo rooftop and monorail action scene with crisp visual beats and dramatic voiceover.' },
  { id: '142', name: 'Sci-Fi Discovery Story', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a cinematic 3-scene sci-fi story where an ocean diver discovers an ancient singing observatory under the sea.' },
  { id: '143', name: 'Psychological Thriller', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Outline a tense psychological thriller short film about an archivist who finds tomorrow\'s weather log in a 1920 ledger.' },
  { id: '144', name: 'Kids Moral Bedtime Story', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a gentle, heartwarming 3-scene children\'s moral story about a curious little firefly who learns the value of patience and teamwork.' },
  { id: '145', name: 'YouTube Mini-Documentary', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write an engaging 3-scene narrated mini-documentary script explaining how deep-sea hydrothermal vents sustain life without sunlight.' },
  { id: '146', name: 'Animated Short Film', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Create a touching 3-scene animated short film script about a retired clockmaker and a mechanical songbird.' },
  { id: '147', name: 'Fantasy World Lore', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Create a richly visualized 3-scene fantasy lore chronicle set across floating basalt islands above a cloud ocean.' },
  { id: '148', name: 'Noir Detective Monologue', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write an atmospheric neo-noir detective story set on rain-slick neon streets with sharp voiceover pacing.' },
  { id: '149', name: 'Historical Drama Scene', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a vivid 3-scene historical drama depicting ancient spice-route navigators charting monsoon winds by starlight.' },
  { id: '150', name: 'Locked-Room Mystery', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Design a clever 3-scene locked-room detective mystery centered on a botanical conservatory and a missing blueprint.' },
  { id: '151', name: 'Animated Science Story', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Turn a water droplet\'s journey from ocean evaporation to mountain rain and river back to sea into a captivating narrated 3-scene visual story for students.' },
  { id: '152', name: 'Anime Opening Storyboard', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write an inspiring 3-scene anime-style storyboard following an apprentice inventor testing a glider at sunrise.' },
  { id: '153', name: 'Romantic Monsoon Meet', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a warm, poetic 3-scene story about two strangers sharing shelter at an old railway tea stall during sudden rain.' },
  { id: '154', name: 'Eco-Product Story Ad', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a 3-scene cinematic brand story film showcasing artisans crafting zero-plastic bamboo and seaweed packaging.' },
  { id: '155', name: 'Space Airlock Audio Drama', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a suspenseful 3-scene sci-fi audio drama aboard a solar-sail probe skirting Saturn\'s rings.' },
  { id: '156', name: 'Inspirational Biography', category: 'Stories & Media', outputMode: 'story_video', prompt: 'Write a 3-scene narrated inspirational story about a rural schoolteacher building a solar-powered village library.' },
];

export const CATEGORIES_150: CategoryItem[] = CATEGORIES_120;

export function isStrictWebsiteBuildIntent(prompt: string): boolean {
  const p = (prompt || '').toLowerCase();
  if (!p.trim()) return false;

  // Do not hijack explicit classroom/teaching curriculum prompts (e.g. "Teach website coding from Step 1" or "650 parts")
  const isClassroomLesson =
    p.includes('teach ') ||
    p.includes('learn coding') ||
    p.includes('coding step 1') ||
    p.includes('from step 1') ||
    p.includes('650-part') ||
    p.includes('650 parts') ||
    p.includes('250-part') ||
    p.includes('250 parts') ||
    p.includes('380 spoken') ||
    p.includes('inside the classroom') ||
    p.includes('പഠിപ്പിക്ക');
  if (isClassroomLesson) return false;

  // Exclude explicit physical hardware/invention/science-fair concepts unless explicitly asking for a website/app
  const hasExplicitSoftwareTarget =
    p.includes('website') ||
    p.includes('web app') ||
    p.includes('webapp') ||
    p.includes('web application') ||
    p.includes('landing page') ||
    p.includes('portfolio') ||
    p.includes('calculator') ||
    p.includes('ui mockup') ||
    p.includes('html') ||
    p.includes('javascript') ||
    p.includes('css') ||
    p.includes('browser game') ||
    p.includes('playable game') ||
    p.includes('arcade') ||
    p.includes('tetris') ||
    p.includes('snake') ||
    p.includes('2048') ||
    p.includes('tic-tac-toe') ||
    p.includes('short video platform') ||
    p.includes('short-video platform') ||
    p.includes('short video app') ||
    p.includes('short-video app') ||
    p.includes('video sharing app') ||
    p.includes('video platform') ||
    p.includes('moj') ||
    p.includes('sharechat') ||
    p.includes('tiktok') ||
    p.includes('instagram reels') ||
    p.includes('youtube clone') ||
    p.includes('social media app') ||
    p.includes('social platform') ||
    p.includes('e-commerce') ||
    p.includes('ecommerce') ||
    p.includes('storefront') ||
    p.includes('dashboard') ||
    p.includes('saas') ||
    p.includes('web portal') ||
    p.includes('frontend') ||
    p.includes('ui design') ||
    p.includes('വെബ്സൈറ്റ്') ||
    p.includes('വെബ് ആപ്പ്') ||
    p.includes('ആപ്ലിക്കേഷൻ') ||
    p.includes('മോജ്') ||
    p.includes('ഷെയർചാറ്റ്') ||
    p.includes('ഷോർട്ട് വീഡിയോ') ||
    p.includes('ഗെയിം');

  if (hasExplicitSoftwareTarget) return true;

  // Guard against physical product-making / DIY fabrication prompts being misclassified via words like "tool" or "shop"
  const hasExplicitPhysicalMaking =
    p.includes('എങ്ങനെ ഉണ്ടാക്ക') ||
    p.includes('ഉണ്ടാക്കുന്ന വിധം') ||
    p.includes('നിർമ്മിക്ക') ||
    p.includes('മെറ്റീരിയൽ') ||
    p.includes('കട്ടിംഗ്') ||
    p.includes('സീലിംഗ്') ||
    p.includes('അസംബ്ലി') ||
    p.includes('പ്രോട്ടോടൈപ്പ്') ||
    /\b(diy|prototype|fabricat|cutting|sealing|assembl|materials needed|how to make|how to manufacture)\b/i.test(p);

  const hasExplicitDigitalCue =
    /\b(app|application|site|website|webpage|web page|software|html|css|javascript|react|portal|dashboard|browser|game)\b/i.test(p) ||
    p.includes('വെബ്') ||
    p.includes('ആപ്പ്') ||
    p.includes('സോഫ്റ്റ്') ||
    p.includes('ഗെയിം');

  if (hasExplicitPhysicalMaking && !hasExplicitDigitalCue) {
    return false;
  }

  // Build verb + software/UI noun pair
  const hasBuildVerb =
    /\b(create|build|make|develop|design|code|generate|launch)\b/i.test(p) ||
    p.includes('ഉണ്ടാക്ക') ||
    p.includes('നിർമ്മിക്ക') ||
    p.includes('തയ്യാറാക്ക') ||
    p.includes('ക്രിയേറ്റ്') ||
    p.includes('ബിൽഡ്') ||
    p.includes('ചെയ്യ');

  const hasAppOrUiNoun =
    /\b(app|application|site|website|webpage|web page|platform|ui|ux|screen|interface|portal|clone|store|shop|quiz|game|player|feed|tracker|editor|tool)\b/i.test(p) ||
    p.includes('ആപ്പ്') ||
    p.includes('സൈറ്റ്') ||
    p.includes('പേജ്') ||
    p.includes('പ്ലാറ്റ്ഫോം') ||
    p.includes('റീൽസ്');

  return hasBuildVerb && hasAppOrUiNoun;
}

export function detectOutputMode(prompt: string, categoryId?: string): OutputMode {
  if (categoryId) {
    const item = CATEGORIES_120.find((c) => c.id === categoryId);
    if (item) return item.outputMode;
  }

  const p = (prompt || '').toLowerCase();

  // 1. Strict Website, Web App, Short-Video Platform (Moj/ShareChat), Game & UI routing FIRST (never fall back to doubt/.md or story_video)
  if (isStrictWebsiteBuildIntent(prompt)) {
    return 'website';
  }

  // 2. English, World Languages & Step-1 Scratch Learning detection
  if (
    p.includes('spoken english') ||
    p.includes('basic english') ||
    p.includes('english grammar') ||
    p.includes('pronunciation') ||
    p.includes('vocabulary') ||
    p.includes('alphabet') ||
    p.includes('letters') ||
    p.includes('a b c') ||
    p.includes('abcd') ||
    p.includes('learn english') ||
    p.includes('learn malayalam') ||
    p.includes('learn tamil') ||
    p.includes('learn kannada') ||
    p.includes('learn hindi') ||
    p.includes('learn arabic') ||
    p.includes('learn japanese') ||
    p.includes('learn spanish') ||
    p.includes('learn french') ||
    p.includes('learn german') ||
    p.includes('learn chinese') ||
    p.includes('language class') ||
    p.includes('teach english') ||
    p.includes('teach malayalam') ||
    p.includes('teach tamil') ||
    p.includes('teach hindi') ||
    p.includes('teach kannada') ||
    p.includes('from step 1') ||
    p.includes('step 1') ||
    p.includes('phonics') ||
    p.includes('കൂട്ടി വായന') ||
    p.includes('250 part') ||
    p.includes('250-part') ||
    p.includes('380 spoken') ||
    p.includes('380 class') ||
    p.includes('650 part') ||
    p.includes('650-part') ||
    p.includes('how to talk') ||
    p.includes('spoken conversation') ||
    p.includes('malayalam to english') ||
    p.includes('english to malayalam') ||
    p.includes('ഒന്നേന്ന്') ||
    p.includes('പഠിപ്പിക്ക') ||
    p.includes('അക്ഷരമാല') ||
    p.includes('സ്വരാക്ഷര') ||
    p.includes('വ്യഞ്ജനാക്ഷര')
  ) {
    return 'language_class';
  }

  // 3. Story & Video detection (fictional stories, scripts, animations)
  if (
    p.includes('story') ||
    p.includes('script') ||
    p.includes('scene') ||
    p.includes('monologue') ||
    p.includes('video') ||
    p.includes('movie') ||
    p.includes('animation') ||
    p.includes('horror') ||
    p.includes('comedy') ||
    p.includes('thriller') ||
    p.includes('sci-fi') ||
    p.includes('novel') ||
    p.includes('കഥ') ||
    p.includes('സിനിമ')
  ) {
    return 'story_video';
  }

  // 4. Doubt, Education, Market-First R&D, Land/Place Suitability, Agri & Electronics
  if (
    p.includes('what if') ||
    p.includes('why') ||
    p.includes('how does') ||
    p.includes('how do') ||
    p.includes('doubt') ||
    p.includes('explain') ||
    p.includes('physics') ||
    p.includes('science') ||
    p.includes('math') ||
    p.includes('algebra') ||
    p.includes('biology') ||
    p.includes('chemistry') ||
    p.includes('history') ||
    p.includes('school') ||
    p.includes('study') ||
    p.includes('exam') ||
    p.includes('formula') ||
    p.includes('quantum') ||
    p.includes('raincoat') ||
    p.includes('invention') ||
    p.includes('market-first') ||
    p.includes('uninvented') ||
    p.includes('product') ||
    p.includes('suitability') ||
    p.includes('feasible') ||
    p.includes('feasibility') ||
    p.includes('land') ||
    p.includes('plot') ||
    p.includes('place') ||
    p.includes('location') ||
    p.includes('soil') ||
    p.includes('crop') ||
    p.includes('agriculture') ||
    p.includes('arduino') ||
    p.includes('circuit') ||
    p.includes('electronics') ||
    p.includes('foundation') ||
    p.includes('difference between') ||
    p.includes('is it possible') ||
    p.includes('സംശയം') ||
    p.includes('എന്താണ്') ||
    p.includes('എന്തുകൊണ്ട്') ||
    p.includes('എങ്ങനെ') ||
    p.includes('പറയൂ') ||
    p.includes('ഐഡിയ') ||
    p.includes('വഴികൾ') ||
    p.includes('കോമഡി') ||
    p.includes('തമാശ') ||
    p.includes('comedy') ||
    p.includes('joke') ||
    p.includes('skit') ||
    p.includes('coding') ||
    p.includes('കോഡിംഗ്') ||
    p.includes('കണ്ടുപിടുത്ത')
  ) {
    return 'doubt';
  }

  // 5. Default to doubt/advisory for questions (with '?' or Malayalam query cues), otherwise plan_creative
  if (p.includes('?') || /[\u0D00-\u0D7F]/.test(p)) {
    return 'doubt';
  }
  return 'plan_creative';
}

export interface DetectedTopicRouting {
  categoryName: string;
  categoryTab: CategoryItem['category'];
  department: string;
  outputMode: OutputMode;
}

export function detectCategoryAndDepartment(
  prompt: string,
  currentMode?: OutputMode
): DetectedTopicRouting {
  const p = (prompt || '').toLowerCase();

  // 1. Classroom / Language Learning
  const autoMode = detectOutputMode(prompt);
  if (autoMode === 'language_class' || currentMode === 'language_class') {
    return {
      categoryName: 'English & Languages Class',
      categoryTab: 'English & Languages',
      department: 'Creative & Media',
      outputMode: 'language_class',
    };
  }

  // 2. App, Website, Short-Video Platform & Game Building (Tech & Web Builders)
  if (autoMode === 'website' || isStrictWebsiteBuildIntent(prompt)) {
    return {
      categoryName: 'App & Website Building',
      categoryTab: 'Websites & Games',
      department: 'Tech & Web Builders',
      outputMode: 'website',
    };
  }

  // 3. Product Making, Fabrication, DIY Prototype & Step-by-Step Construction (NEVER misroute to Business & Finance)
  const isIncomeOnlyQuery =
    (p.includes('വരുമാനം ഉണ്ടാക്ക') ||
      p.includes('പണം ഉണ്ടാക്ക') ||
      /\b(make money|generate income|make profit|build a business)\b/i.test(p)) &&
    !(
      p.includes('മെറ്റീരിയൽ') ||
      p.includes('കട്ടിംഗ്') ||
      p.includes('സീലിംഗ്') ||
      p.includes('അസംബ്ലി') ||
      p.includes('പ്രോട്ടോടൈപ്പ്') ||
      /\b(materials|cutting|sealing|assembly|prototype|fabricat)\b/i.test(p)
    );

  const isProductMakingIntent =
    !isIncomeOnlyQuery &&
    (p.includes('എങ്ങനെ ഉണ്ടാക്ക') ||
      p.includes('ഉണ്ടാക്കുന്ന വിധം') ||
      p.includes('നിർമ്മിക്ക') ||
      p.includes('നിർമ്മാണ') ||
      p.includes('മെറ്റീരിയല') ||
      p.includes('മെറ്റീരിയൽ') ||
      p.includes('കട്ടിംഗ്') ||
      p.includes('സീലിംഗ്') ||
      p.includes('അസംബ്ലി') ||
      p.includes('പ്രോട്ടോടൈപ്പ്') ||
      p.includes('ടെക്നിക്കൽ രീതി') ||
      /\b(how to make|how to build|how to manufacture|fabricat|diy prototype|step-by-step construction|materials needed|cutting|sealing|assembly)\b/i.test(
        p
      )) &&
    !(p.includes('floor plan') || p.includes('പ്ലോട്ട്') || p.includes('ഭൂമി') || p.includes('സ്ഥലം'));

  if (isProductMakingIntent) {
    return {
      categoryName: 'Product Making & Engineering',
      categoryTab: 'Market-First Inventions',
      department: 'Invention & R&D',
      outputMode: 'plan_creative',
    };
  }

  // 4. House, Floor Plan, Land & Plot Suitability
  if (
    p.includes('land') ||
    p.includes('plot') ||
    p.includes('house') ||
    p.includes('home') ||
    p.includes('floor plan') ||
    p.includes('flood') ||
    p.includes('foundation') ||
    p.includes('kitchen') ||
    p.includes('വീട്') ||
    p.includes('പ്ലോട്ട്') ||
    p.includes('സ്ഥലം') ||
    p.includes('ഭൂമി')
  ) {
    return {
      categoryName: 'House & Land',
      categoryTab: 'House & Land',
      department: 'Manufacturing & Sourcing',
      outputMode: autoMode === 'plan_creative' ? 'plan_creative' : 'doubt',
    };
  }

  // 5. Stories, Scripts & Video Media
  if (autoMode === 'story_video') {
    return {
      categoryName: 'Stories & Media',
      categoryTab: 'Stories & Media',
      department: 'Creative & Media',
      outputMode: 'story_video',
    };
  }

  // 6. School, Science, Math & Education
  if (
    p.includes('school') ||
    p.includes('physics') ||
    p.includes('chemistry') ||
    p.includes('biology') ||
    p.includes('math') ||
    p.includes('algebra') ||
    p.includes('trigonometry') ||
    p.includes('calculus') ||
    p.includes('exam') ||
    p.includes('study') ||
    p.includes('science fair') ||
    p.includes('പഠനം') ||
    p.includes('സ്കൂൾ')
  ) {
    return {
      categoryName: 'School & Education',
      categoryTab: 'School & Education',
      department: 'First-Principles Panel',
      outputMode: 'doubt',
    };
  }

  // 7. Agriculture, Electronics & DIY
  if (
    p.includes('crop') ||
    p.includes('soil') ||
    p.includes('farm') ||
    p.includes('drip') ||
    p.includes('arduino') ||
    p.includes('esp32') ||
    p.includes('circuit') ||
    p.includes('multimeter') ||
    p.includes('hydroponic') ||
    p.includes('mushroom') ||
    p.includes('കൃഷി')
  ) {
    return {
      categoryName: 'Agri, Electronics & DIY',
      categoryTab: 'Agri, Electronics & DIY',
      department: 'Invention & R&D',
      outputMode: 'doubt',
    };
  }

  // 8. Comedy, Satire, Skits & Humor Entertainment
  if (
    p.includes('comedy') ||
    p.includes('joke') ||
    p.includes('funny') ||
    p.includes('humor') ||
    p.includes('standup') ||
    p.includes('satire') ||
    p.includes('skit') ||
    p.includes('meme') ||
    p.includes('parody') ||
    p.includes('കോമഡി') ||
    p.includes('തമാശ') ||
    p.includes('ചിരി') ||
    p.includes('സ്കിറ്റ്') ||
    p.includes('പാരഡി') ||
    p.includes('ഹ്യൂമർ')
  ) {
    return {
      categoryName: 'Comedy & Creative',
      categoryTab: 'Stories & Media',
      department: 'Creative & Media',
      outputMode: 'doubt',
    };
  }

  // 9. Business, Income, Shop, Sales & Startup Strategy
  if (
    p.includes('business') ||
    p.includes('startup') ||
    p.includes('income') ||
    p.includes('shop') ||
    p.includes('freelance') ||
    p.includes('pricing') ||
    p.includes('pitch') ||
    p.includes('finance') ||
    p.includes('marketing') ||
    p.includes('sales') ||
    p.includes('profit') ||
    p.includes('ബിസിനസ്') ||
    p.includes('വരുമാനം') ||
    p.includes('കച്ചവടം') ||
    p.includes('കട') ||
    p.includes('സ്റ്റാർട്ടപ്പ്') ||
    p.includes('മാർക്കറ്റിംഗ്') ||
    p.includes('വിൽപ്പന') ||
    p.includes('ലാഭം')
  ) {
    return {
      categoryName: 'Business & Finance',
      categoryTab: 'Business & Finance',
      department: 'Strategy & Finance',
      outputMode: 'plan_creative',
    };
  }

  // 8. Health, Social & Daily Life
  if (
    p.includes('health') ||
    p.includes('sleep') ||
    p.includes('diet') ||
    p.includes('workout') ||
    p.includes('career') ||
    p.includes('privacy') ||
    p.includes('etiquette') ||
    p.includes('ആരോഗ്യം') ||
    p.includes('ഭക്ഷണം') ||
    p.includes('ജോലി')
  ) {
    return {
      categoryName: 'Health, Social & Life',
      categoryTab: 'Health, Social & Life',
      department: 'Strategy & Finance',
      outputMode: autoMode,
    };
  }

  // 9. Market-First Inventions & New Products
  if (
    p.includes('invent') ||
    p.includes('market-first') ||
    p.includes('uninvented') ||
    p.includes('prototype') ||
    p.includes('raincoat') ||
    p.includes('cooling') ||
    p.includes('chiller') ||
    p.includes('dew') ||
    p.includes('r&d') ||
    p.includes('കണ്ടുപിടുത്ത') ||
    p.includes('പ്രോഡക്റ്റ്') ||
    p.includes('ഉൽപ്പന്നം') ||
    p.includes('യന്ത്രം')
  ) {
    return {
      categoryName: 'Market-First Inventions',
      categoryTab: 'Market-First Inventions',
      department: 'Invention & R&D',
      outputMode: 'doubt',
    };
  }

  // 10. Technical & Coding Advisory (when not building a live UI website)
  if (
    p.includes('coding') ||
    p.includes('programming') ||
    p.includes('software') ||
    p.includes('technical') ||
    p.includes('debug') ||
    p.includes('algorithm') ||
    p.includes('database') ||
    p.includes('api') ||
    p.includes('cloud') ||
    p.includes('python') ||
    p.includes('react') ||
    p.includes('കോഡിംഗ്') ||
    p.includes('പ്രോഗ്രാമിംഗ്') ||
    p.includes('ടെക്നിക്കൽ') ||
    p.includes('സോഫ്റ്റ്‌വെയർ')
  ) {
    return {
      categoryName: 'Tech & Coding Advisory',
      categoryTab: 'Websites & Games',
      department: 'Tech & Web Builders',
      outputMode: 'doubt',
    };
  }

  // Fallback: only choose website if explicit website build intent exists; never hijack questions into Website mode!
  if (isStrictWebsiteBuildIntent(prompt)) {
    return {
      categoryName: 'App & Website Building',
      categoryTab: 'Websites & Games',
      department: 'Tech & Web Builders',
      outputMode: 'website',
    };
  }
  if (currentMode === 'story_video') {
    return {
      categoryName: 'Stories & Media',
      categoryTab: 'Stories & Media',
      department: 'Creative & Media',
      outputMode: 'story_video',
    };
  }
  if (autoMode === 'doubt' || currentMode === 'doubt' || p.includes('?') || /[\u0D00-\u0D7F]/.test(p)) {
    return {
      categoryName: 'Expert Advisory Panel',
      categoryTab: 'School & Education',
      department: 'First-Principles Panel',
      outputMode: 'doubt',
    };
  }

  return {
    categoryName: 'Strategy & Execution Plan',
    categoryTab: 'Business & Finance',
    department: 'Strategy & Finance',
    outputMode: autoMode || 'plan_creative',
  };
}

export const ALL_7_DEPARTMENTS = [
  'Invention & R&D',
  'Manufacturing & Sourcing',
  'Tech & Web Builders',
  'Strategy & Finance',
  'Creative & Media',
  'First-Principles Panel',
  'Critics & Compilers',
] as const;

export function orderAgentsForDepartment<T extends { id: number; department: string }>(
  allAgents: T[],
  primaryDepartment: string,
  limitCount: number = 80
): T[] {
  const byDept = new Map<string, T[]>();
  for (const dept of ALL_7_DEPARTMENTS) {
    byDept.set(
      dept,
      allAgents.filter((a) => a.department === dept)
    );
  }
  const extraAgents = allAgents.filter((a) => !(ALL_7_DEPARTMENTS as readonly string[]).includes(a.department));

  // Seat all 24 Round-Table positions across ALL 7 departments:
  // 6 specialists from primaryDepartment + 3 specialists from each of the remaining 6 departments = 24 interconnected seats!
  const roundTable24: T[] = [];
  const usedIds = new Set<number>();

  const takeFromDept = (dept: string, count: number) => {
    const list = byDept.get(dept) || [];
    let taken = 0;
    for (const agent of list) {
      if (!usedIds.has(agent.id)) {
        roundTable24.push(agent);
        usedIds.add(agent.id);
        taken++;
        if (taken >= count) break;
      }
    }
  };

  const resolvedPrimary = (ALL_7_DEPARTMENTS as readonly string[]).includes(primaryDepartment)
    ? primaryDepartment
    : ALL_7_DEPARTMENTS[0];

  takeFromDept(resolvedPrimary, 6);
  for (const dept of ALL_7_DEPARTMENTS) {
    if (dept !== resolvedPrimary) {
      takeFromDept(dept, 3);
    }
  }

  // Fill up to 24 if any department list was smaller
  for (const agent of allAgents) {
    if (roundTable24.length >= 24) break;
    if (!usedIds.has(agent.id)) {
      roundTable24.push(agent);
      usedIds.add(agent.id);
    }
  }

  const remainingPrimary = (byDept.get(resolvedPrimary) || []).filter((a) => !usedIds.has(a.id));
  const remainingOthers = allAgents.filter(
    (a) => a.department !== resolvedPrimary && !usedIds.has(a.id)
  );
  const combined = [...roundTable24, ...remainingPrimary, ...remainingOthers, ...extraAgents];
  return combined.slice(0, limitCount);
}

