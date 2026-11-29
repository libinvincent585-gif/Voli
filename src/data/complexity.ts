import { OutputMode } from './categories';

export type ComplexityMode = 'auto' | 'quick' | 'medium' | 'deep';

export interface ComplexityConfig {
  mode: 'quick' | 'medium' | 'deep';
  label: string;
  badge: string;
  estimatedTime: string;
  turnDelayMs: number;
  maxTurns: number;
  defaultCapSeconds: number;
  description: string;
}

export const COMPLEXITY_CONFIGS: Record<'quick' | 'medium' | 'deep', ComplexityConfig> = {
  quick: {
    mode: 'quick',
    label: 'Quick / Normal',
    badge: 'Fast Response (10–25 sec)',
    estimatedTime: '10–25 sec',
    turnDelayMs: 80,
    maxTurns: 4,
    defaultCapSeconds: 30,
    description: 'Crisp collaborative exchange finishing in seconds.',
  },
  medium: {
    mode: 'medium',
    label: 'Round-Table Build (~1 min)',
    badge: 'Round-Table Sprint (~1 min)',
    estimatedTime: '30–75 sec',
    turnDelayMs: 120,
    maxTurns: 10,
    defaultCapSeconds: 75,
    description: 'Focused 10–25 specialist round-table design, live coding, and preview in ~1 minute.',
  },
  deep: {
    mode: 'deep',
    label: 'Deep / Full Panel (2–5 min)',
    badge: 'Deep Multi-Agent Debate (2–5 min)',
    estimatedTime: '2–5 min',
    turnDelayMs: 450,
    maxTurns: 25,
    defaultCapSeconds: 180,
    description: 'Full 25-seat round-table debate (up to 80 agents) with scientific audit.',
  },
};

export const INSTANT_CLASS_CONFIG: ComplexityConfig = {
  mode: 'quick',
  label: 'Instant Class (Zero Delay)',
  badge: 'Instant Alphabet-to-Advanced Class',
  estimatedTime: 'Instant',
  turnDelayMs: 0,
  maxTurns: 1,
  defaultCapSeconds: 20,
  description: 'Immediate step-by-step interactive lesson with zero artificial waiting.',
};

const SCIENTIFIC_KEYWORDS = [
  'heat-reflective', 'raincoat', 'outerwear', 'without pumps', 'without batteries',
  'electrical current', 'thermodynamic', 'thermodynamics', 'material science',
  'sub-ambient', 'radiative cooling', 'nanotechnology', 'biomimicry',
  'aerodynamics', 'molecular', 'synthesis', 'r&d', 'patent', 'zero power',
  'cooling system', 'fluid dynamics', 'invention', 'market-first', 'uninvented',
  'prototype', 'feasibility', 'suitability check', 'first principles',
  'deep research', 'grand challenge', 'feasibility audit', '5-10 min', '10 minutes'
];

const QUICK_KEYWORDS = [
  'who is', 'what is', 'what are', 'quick joke', 'define', 'simple doubt',
  'convert', 'how to say', 'meaning of', 'translate', 'short story',
  'synonym', 'quick question', 'fast', 'hello', 'hi', 'why does', 'when did'
];

export function analyzePromptComplexity(
  prompt: string,
  outputMode: OutputMode,
  userSelectedMode: ComplexityMode = 'auto'
): ComplexityConfig {
  if (userSelectedMode !== 'auto') {
    return COMPLEXITY_CONFIGS[userSelectedMode];
  }

  // Reserve long multi-agent deliberation strictly for debates/R&D — keep Classes fast and immediate
  if (outputMode === 'language_class') {
    return INSTANT_CLASS_CONFIG;
  }

  const lower = (prompt || '').trim().toLowerCase();
  if (!lower) return COMPLEXITY_CONFIGS.quick;

  // 1. Check for explicit Deep Scientific, Invention, or long non-website research debate
  const hasScientificKeyword = SCIENTIFIC_KEYWORDS.some((kw) => lower.includes(kw));
  if (hasScientificKeyword || (outputMode !== 'website' && lower.length > 260)) {
    return COMPLEXITY_CONFIGS.deep;
  }

  // 2. Check for Quick questions or short doubts
  const hasQuickKeyword = QUICK_KEYWORDS.some((kw) => lower.includes(kw));
  if (
    hasQuickKeyword ||
    (lower.length < 55 && outputMode !== 'website' && !lower.includes('build') && !lower.includes('game'))
  ) {
    return COMPLEXITY_CONFIGS.quick;
  }

  // 3. Website builders, browser games, structured plans, or medium requests
  if (outputMode === 'website' || outputMode === 'plan_creative' || outputMode === 'story_video' || lower.length >= 55) {
    return COMPLEXITY_CONFIGS.medium;
  }

  return COMPLEXITY_CONFIGS.quick;
}
