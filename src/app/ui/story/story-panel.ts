import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { HistoricalSource } from '../../core/history/historical-event';
import { narrationShown, takenOption } from '../../core/history/story-decision';
import { guessAnswer } from '../../core/history/story-guess';
import { LocaleService } from '../i18n/locale-service';
import { TimelineStore } from '../timeline/timeline-store';
import { StoryStore } from './story-store';

/** One line of the list of guesses shown on the last stop. */
interface GuessSummaryEntry {
  readonly stopId: string;
  /** The evening asked about. */
  readonly date: string;
  /** Where the answer was. */
  readonly place: string;
  /** How far off the guess was, or that the question was passed. */
  readonly outcome: string;
  readonly guessed: boolean;
}

/** One line of the list of decisions shown on the last stop. */
interface DecisionSummaryEntry {
  readonly stopId: string;
  readonly date: string;
  /** What the reader picked, or that they passed. */
  readonly picked: string;
  /** What was decided at the time; left out when that is what the reader picked. */
  readonly taken?: string;
}

/**
 * The current stop of the guided story: where it is, what it says, what it rests on. Before a
 * stop that asks a question, the question takes the place of the stop until the reader answers.
 * A stop that puts a decision to the reader stops after the paragraphs that set the scene, and
 * tells the rest once the reader has chosen or passed.
 */
@Component({
  selector: 'app-story-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './story-panel.html',
  styleUrl: './story-panel.css',
  // A decision and what the sources say of its courses take room; the panel may then grow taller.
  host: { '[class.deciding]': 'deciding()' },
})
export class StoryPanel {
  protected readonly i18n = inject(LocaleService);
  protected readonly story = inject(StoryStore);
  private readonly timeline = inject(TimelineStore);

  protected readonly stopCount = this.story.stops.length;
  protected readonly dateLabel = computed(() => {
    const stop = this.story.currentStop();
    return stop ? this.i18n.formatDate(this.timeline.dateOfDay(stop.day)) : '';
  });
  protected readonly sources = computed<HistoricalSource[]>(() => {
    const ids = this.story.currentStop()?.sourceIds ?? [];
    return this.timeline.scenario.sources.filter((source) => ids.includes(source.id));
  });
  protected readonly isFirst = computed(() => this.story.currentIndex() === 0);
  protected readonly isLast = computed(() => this.story.currentIndex() === this.stopCount - 1);

  /** Whether the stop on screen shows a decision, open or dealt with. */
  protected readonly deciding = computed(
    () => this.story.openDecision() !== undefined || this.story.currentOutcome() !== undefined,
  );

  /** The paragraphs that come before the stop's decision; all of them when it has none. */
  protected readonly scene = computed(() => {
    const stop = this.story.currentStop();
    return stop ? narrationShown(stop, true) : [];
  });
  /** The paragraphs that tell what was decided; none while the decision is still open. */
  protected readonly sequel = computed(() => {
    const stop = this.story.currentStop();
    if (!stop) return [];
    const shown = narrationShown(stop, this.story.openDecision() !== undefined);
    return shown.slice(this.scene().length);
  });

  /** What the unit data says about the answer to the current stop's question. */
  protected readonly recorded = computed(() => {
    const stop = this.story.currentStop();
    const answer = stop && guessAnswer(this.timeline.scenario.units, stop);
    return answer ? this.i18n.text(answer.position.description) : undefined;
  });
  /** How far off the reader's guess for the current stop was, written out. */
  protected readonly resultText = computed(() => {
    const result = this.story.currentResult();
    if (!result) return undefined;
    const messages = this.i18n.messages().story.guess;
    return messages.result(messages.distance(result.distanceKm));
  });

  /** Whether the story is on its last stop with nothing left for the reader to answer. */
  protected readonly finished = computed(() => this.isLast() && !this.story.openDecision());

  /** The reader's decisions of this run, listed once the story has finished. */
  protected readonly decisionSummary = computed<DecisionSummaryEntry[]>(() => {
    if (!this.finished()) return [];
    const messages = this.i18n.messages().story.decision;
    return this.story.outcomes().map(({ stop, decision, chosen }) => {
      const taken = takenOption(decision);
      const date = this.i18n.formatMonthDay(this.timeline.dateOfDay(stop.day));
      if (chosen && chosen === taken) {
        return { stopId: stop.id, date, picked: messages.same(this.i18n.text(chosen.label)) };
      }
      return {
        stopId: stop.id,
        date,
        picked: chosen ? messages.picked(this.i18n.text(chosen.label)) : messages.notPicked,
        ...(taken ? { taken: messages.taken(this.i18n.text(taken.label)) } : {}),
      };
    });
  });

  /** The reader's guesses of this run, listed once the story reaches its last stop. */
  protected readonly summary = computed<GuessSummaryEntry[]>(() => {
    if (!this.finished()) return [];
    const messages = this.i18n.messages().story.guess;
    return this.story.guesses().flatMap(({ stop, result }) => {
      if (!stop.guess) return [];
      return {
        stopId: stop.id,
        date: this.i18n.formatMonthDay(this.timeline.dateOfDay(stop.day)),
        place: this.i18n.text(stop.guess.answerPlace),
        outcome: result ? messages.distance(result.distanceKm) : messages.notGuessed,
        guessed: result !== undefined,
      };
    });
  });
}
