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
    label: 'Instant / Quick (~3 sec)',
    badge: 'Ultra-Fast Build (~3 sec)',
    estimatedTime: '2–5 sec',
    turnDelayMs: 40,
    maxTurns: 2,
    defaultCapSeconds: 15,
    description: 'Immediate 2-turn synthesis finishing in a few seconds.',
  },
  medium: {
    mode: 'medium',
    label: 'Fast Round-Table (~8 sec)',
    badge: 'Fast Round-Table Build (~8 sec)',
    estimatedTime: '4–12 sec',
    turnDelayMs: 60,
    maxTurns: 3,
    defaultCapSeconds: 30,
    description: 'Fast 3-step specialist round-table with immediate playable live code & preview.',
  },
  deep: {
    mode: 'deep',
    label: 'Full Panel (~25 sec)',
    badge: 'Multi-Agent Debate (~25 sec)',
    estimatedTime: '15–45 sec',
    turnDelayMs: 120,
    maxTurns: 6,
    defaultCapSeconds: 75,
    description: 'Multi-perspective round-table debate across key R&D, builder, and critic leads.',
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
