import { LocalizedText } from '../i18n/localized-text';
import { DecisionOption, StoryDecision, StoryStop } from './story';

/** The course that was decided on. */
export function takenOption(decision: StoryDecision): DecisionOption | undefined {
  return decision.options.find((option) => option.standing === 'taken');
}

/**
 * The paragraphs of a stop to show: all of them, unless the stop puts a decision to the reader
 * that is still `open`; then only those that set the scene, since the rest give the answer away.
 */
export function narrationShown(stop: StoryStop, open: boolean): readonly LocalizedText[] {
  if (!stop.decision || !open) return stop.narration;
  return stop.narration.slice(0, stop.decision.afterParagraphs);
}

/**
 * What is wrong with a stop's decision as data, if anything: it needs a scene before it and an
 * answer after it, a real choice, and exactly one course that was the one taken.
 */
export function decisionFaults(stop: StoryStop): string[] {
  const { decision } = stop;
  if (!decision) return [];
  const faults: string[] = [];
  if (decision.afterParagraphs < 1) faults.push('no paragraph sets the scene');
  if (decision.afterParagraphs >= stop.narration.length)
    faults.push('no paragraph is left to tell what was decided');
  if (decision.options.length < 2) faults.push('fewer than two courses');
  if (new Set(decision.options.map((option) => option.id)).size !== decision.options.length)
    faults.push('two courses share an id');
  const taken = decision.options.filter((option) => option.standing === 'taken').length;
  if (taken !== 1) faults.push(`${taken} courses are marked as the one taken`);
  return faults;
}
