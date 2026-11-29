import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { HistoricalSource } from '../../core/history/historical-event';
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

/**
 * The current stop of the guided story: where it is, what it says, what it rests on. Before a
 * stop that asks a question, the question takes the place of the stop until the reader answers.
 */
@Component({
  selector: 'app-story-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './story-panel.html',
  styleUrl: './story-panel.css',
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

  /** The reader's guesses of this run, listed once the story reaches its last stop. */
  protected readonly summary = computed<GuessSummaryEntry[]>(() => {
    if (!this.isLast()) return [];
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
