/**
 * The local "cooling" tool.
 *
 * This is deterministic, plain TypeScript — no AI involved. It represents the
 * kind of trustworthy business logic you do NOT want a language model to invent
 * (prices, safety rules, live data, etc.).
 *
 * In Exercise 4 the model's only job is to read the user's request and decide to
 * CALL this function with the right `activity`; the actual recommendation comes
 * from the table below. That split — model for language, code for facts — is the
 * whole point of function/tool calling.
 */
import type { CoolingToolResult } from '../lib/types.js';

/** Canned, hand-written recommendations for a few common London situations. */
const options: Record<string, CoolingToolResult> = {
  tube: {
    recommendation: 'Avoid peak-hour Central line cosplay. Travel earlier, carry water, and choose buses with windows where possible.',
    temperatureDrop: 'emotional temperature -12C',
    londonVibe: 'politely sweating while pretending everything is fine',
    caution: 'Check live transport updates before changing plans.'
  },
  office: {
    recommendation: 'Declare a temporary fan kingdom. Close blinds, move calls away from sunny windows, and schedule a 3pm ice-lolly checkpoint.',
    temperatureDrop: 'actual temperature -2C, morale +40%',
    londonVibe: 'serious meeting, unserious desk fan',
    caution: 'Keep cables, water bottles, and heroic iced coffees safely separated.'
  },
  park: {
    recommendation: 'Find shade, wear SPF, bring water, and do not trust a picnic blanket on grass that looks like Weetabix.',
    temperatureDrop: 'shade advantage +8 comfort points',
    londonVibe: 'Hyde Park survival mode',
    caution: 'Heat risk is higher for children, older adults, and vulnerable people.'
  },
  default: {
    recommendation: 'Hydrate, find shade, reduce intense activity, and give your laptop a break before it starts unionising.',
    temperatureDrop: 'chaos -20%',
    londonVibe: 'national emergency: no one owns air conditioning',
    caution: 'For health concerns, follow NHS/UKHSA guidance and seek medical help if symptoms are severe.'
  }
};

/**
 * Map a free-text activity to one of the canned recommendations.
 * Simple keyword matching keeps the tool predictable and easy to reason about.
 */
export function recommendCoolingMove(activity: string): CoolingToolResult {
  const key = activity.toLowerCase();
  if (key.includes('tube') || key.includes('train') || key.includes('commute')) return options.tube;
  if (key.includes('office') || key.includes('work') || key.includes('meeting')) return options.office;
  if (key.includes('park') || key.includes('outside') || key.includes('picnic')) return options.park;
  return options.default;
}
