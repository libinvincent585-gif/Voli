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
    label: 'Fast 24×7 Connect (~5 sec)',
    badge: '24 Specialists · 7 Depts (~5 sec)',
    estimatedTime: '4–7 sec',
    turnDelayMs: 0,
    maxTurns: 24,
    defaultCapSeconds: 30,
    description: 'All 24 Round-Table specialists across all 7 departments connected in rapid waves.',
  },
  medium: {
    mode: 'medium',
    label: '24×7 Connected Panel (~8 sec)',
    badge: '24 Specialists · 7 Depts Connected',
    estimatedTime: '6–12 sec',
    turnDelayMs: 25,
    maxTurns: 24,
    defaultCapSeconds: 45,
    description: 'Full 24-seat cross-department synthesis across all 7 departments with live preview.',
  },
  deep: {
    mode: 'deep',
    label: 'Deep 24×7 Debate (~25 sec)',
    badge: 'Full 24×7 Multi-Dept Debate',
    estimatedTime: '15–45 sec',
    turnDelayMs: 60,
    maxTurns: 24,
    defaultCapSeconds: 90,
    description: 'Deep 24-specialist cross-department R&D debate spanning all 7 office teams.',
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
