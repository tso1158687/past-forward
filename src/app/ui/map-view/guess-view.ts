import { GuessResult } from '../../core/history/story-guess';
import type { GuessView } from '../../scene/layers/guess-layer';

/** The words on the two markers of a guess. */
export interface GuessLabels {
  readonly guess: string;
  readonly actual: string;
}

/**
 * A guess as the scene draws it; none when the reader made no guess for the stop. The answer is
 * left out until it is `revealed`, so that the pieces can first be seen moving to it.
 */
export function toGuessView(
  result: GuessResult | undefined,
  revealed: boolean,
  labels: GuessLabels,
): GuessView | undefined {
  if (!result) return undefined;
  return {
    guess: { label: labels.guess, location: result.guess },
    ...(revealed ? { actual: { label: labels.actual, location: result.actual } } : {}),
  };
}
