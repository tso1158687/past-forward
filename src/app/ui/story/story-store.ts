import { computed, inject, Injectable, signal } from '@angular/core';
import { GeographicLocation } from '../../core/geo/geo-types';
import {
  DecisionOption,
  StoryDecision,
  StoryGuess,
  StoryStop,
  travelTo,
} from '../../core/history/story';
import { gradeGuess, GuessAnswer, guessAnswer, GuessResult } from '../../core/history/story-guess';
import { CURRENT_CHAPTER } from '../chapters/current-chapter';
import { TimelineStore } from '../timeline/timeline-store';

/** A question the story has put to the reader, with what it is about. */
export interface OpenQuestion extends GuessAnswer {
  /** The stop the story goes on to once the reader has guessed or passed. */
  readonly stop: StoryStop;
  readonly guess: StoryGuess;
}

/** What the reader did with a stop's decision: the course they picked, or none if they passed. */
export interface DecisionOutcome {
  readonly stop: StoryStop;
  readonly decision: StoryDecision;
  /** Undefined when the reader passed. */
  readonly chosen: DecisionOption | undefined;
}

/**
 * Runs the guided story. It moves the timeline from stop to stop and steps aside the moment the
 * user moves the timeline themselves; the user can then pick the story up where it was left.
 *
 * Before a stop that has a question, the story waits on the stop before it and asks; it goes on
 * when the reader points at the map or passes. Each question is asked once per run of the story.
 *
 * A stop may also put a decision to the reader part of the way through its narration. The story
 * does not branch on it: it only keeps what the reader picked, so that the stop can then say
 * what was decided at the time.
 */
@Injectable({ providedIn: 'root' })
export class StoryStore {
  private readonly timeline = inject(TimelineStore);
  private readonly mapScale = inject(CURRENT_CHAPTER).mapScale;
  readonly stops = this.timeline.scenario.story;

  /** Index of the stop the story is on, or null when it has not started or was left. */
  private readonly index = signal<number | null>(null);
  /** The stop to resume from after leaving. */
  private readonly lastIndex = signal<number | null>(null);
  /** The count of user actions when the story last moved; any later action ends the story. */
  private readonly userActionsAtLastStep = signal(0);
  /** Index of the stop whose question is open, while the story waits for the reader. */
  private readonly askingIndex = signal<number | null>(null);
  /** The guesses made in this run of the story, by the id of the stop they were asked for. */
  private readonly results = signal<ReadonlyMap<string, GuessResult>>(new Map());
  /** Ids of the stops whose question the reader passed over in this run. */
  private readonly passed = signal<ReadonlySet<string>>(new Set());
  /**
   * The decisions the reader has dealt with in this run, by the id of their stop: the id of the
   * course picked, or null when they passed.
   */
  private readonly choices = signal<ReadonlyMap<string, string | null>>(new Map());

  readonly active = computed(
    () => this.index() !== null && this.timeline.userActions() === this.userActionsAtLastStep(),
  );
  readonly currentIndex = computed(() => (this.active() ? this.index() : null));
  readonly currentStop = computed<StoryStop | undefined>(() => {
    const index = this.currentIndex();
    return index === null ? undefined : this.stops[index];
  });
  /** Where the story would continue from, once it has been started and left. */
  readonly resumeIndex = computed(() => (this.active() ? null : this.lastIndex()));

  /** The question waiting for the reader's guess, if one is open. */
  readonly question = computed<OpenQuestion | undefined>(() => {
    const index = this.askingIndex();
    if (index === null || !this.active()) return undefined;
    const stop = this.stops[index];
    const answer = guessAnswer(this.timeline.scenario.units, stop);
    return answer && stop.guess ? { stop, guess: stop.guess, ...answer } : undefined;
  });
  /** The reader's guess for the stop the story is on, if they made one. */
  readonly currentResult = computed(() => this.resultFor(this.currentStop()));
  /**
   * Whether the map has reached the evening of the stop the story is on. Until then the pieces
   * are still on their way and the answer to the stop's question is held back.
   */
  readonly arrived = computed(() => {
    const stop = this.currentStop();
    return stop !== undefined && this.timeline.calendarDay() >= stop.day;
  });
  /** Every stop that asks a question, in order, with the guess made for it in this run, if any. */
  readonly guesses = computed(() =>
    this.stops
      .filter((stop) => stop.guess)
      .map((stop) => ({ stop, result: this.results().get(stop.id) })),
  );

  /** The decision of the stop the story is on, while the reader has neither chosen nor passed. */
  readonly openDecision = computed<StoryDecision | undefined>(() => {
    const stop = this.currentStop();
    if (!stop?.decision || this.question() || this.choices().has(stop.id)) return undefined;
    return stop.decision;
  });
  /** What the reader did with the decision of the stop the story is on, once they have. */
  readonly currentOutcome = computed(() => {
    const stop = this.currentStop();
    return stop ? this.outcomeFor(stop) : undefined;
  });
  /** Every decision the reader has dealt with in this run, in the order of the stops. */
  readonly outcomes = computed(() => this.stops.flatMap((stop) => this.outcomeFor(stop) ?? []));

  /** Starts the story from its first stop, with every question and decision open again. */
  start(): void {
    this.results.set(new Map());
    this.passed.set(new Set());
    this.choices.set(new Map());
    this.goTo(0);
  }

  resume(): void {
    this.goTo(this.lastIndex() ?? 0);
  }

  /**
   * Goes on to the next stop; from an open question, without guessing. An open decision is
   * passed first, so that the reader sees what was decided before the story moves on.
   */
  next(): void {
    if (this.question()) {
      this.passQuestion();
      return;
    }
    if (this.openDecision()) {
      this.passDecision();
      return;
    }
    const index = this.currentIndex();
    if (index === null || index >= this.stops.length - 1) return;
    if (this.asks(index + 1)) this.ask(index + 1);
    else this.goTo(index + 1);
  }

  /** Goes back a stop; from an open question, back to the stop it was asked on. */
  previous(): void {
    if (this.question()) {
      this.askingIndex.set(null);
      return;
    }
    const index = this.currentIndex();
    if (index !== null && index > 0) this.goTo(index - 1);
  }

  /** Takes `location` as the reader's guess for the open question and goes on to its stop. */
  answer(location: GeographicLocation): void {
    const question = this.question();
    const index = this.askingIndex();
    if (!question || index === null) return;
    const result = gradeGuess(
      question.stop.id,
      location,
      question.position.location,
      this.mapScale,
    );
    this.results.update((results) => new Map(results).set(question.stop.id, result));
    this.goTo(index);
  }

  /** Goes on to the stop of the open question without a guess; it is not asked again. */
  passQuestion(): void {
    const question = this.question();
    const index = this.askingIndex();
    if (!question || index === null) return;
    this.passed.update((passed) => new Set(passed).add(question.stop.id));
    this.goTo(index);
  }

  /** Takes the course with this id as the reader's pick for the open decision. */
  choose(optionId: string): void {
    const decision = this.openDecision();
    const stop = this.currentStop();
    if (!decision || !stop) return;
    if (!decision.options.some((option) => option.id === optionId)) return;
    this.choices.update((choices) => new Map(choices).set(stop.id, optionId));
  }

  /** Closes the open decision without a pick; what was decided is shown all the same. */
  passDecision(): void {
    const stop = this.currentStop();
    if (!this.openDecision() || !stop) return;
    this.choices.update((choices) => new Map(choices).set(stop.id, null));
  }

  leave(): void {
    this.timeline.stopTravel();
    this.askingIndex.set(null);
    this.index.set(null);
  }

  private resultFor(stop: StoryStop | undefined): GuessResult | undefined {
    return stop ? this.results().get(stop.id) : undefined;
  }

  private outcomeFor(stop: StoryStop): DecisionOutcome | undefined {
    const choice = this.choices().get(stop.id);
    if (!stop.decision || choice === undefined) return undefined;
    return {
      stop,
      decision: stop.decision,
      chosen: stop.decision.options.find((option) => option.id === choice),
    };
  }

  /** Whether the stop has a question that the reader has neither answered nor passed. */
  private asks(index: number): boolean {
    const stop = this.stops[index];
    if (this.results().has(stop.id) || this.passed().has(stop.id)) return false;
    return guessAnswer(this.timeline.scenario.units, stop) !== undefined;
  }

  /**
   * Opens the question of the stop at `index`. The map must show the evening of the stop the
   * story is on, which is what the question is asked from, so a journey still under way ends there.
   */
  private ask(index: number): void {
    const current = this.currentStop();
    if (current) this.timeline.travelTo(current.day);
    this.askingIndex.set(index);
  }

  private goTo(index: number): void {
    const stop = this.stops[index];
    const travel = travelTo(this.timeline.calendarDay(), stop.day);
    this.timeline.travelTo(stop.day, travel.kind === 'play' ? travel.daysPerSecond : undefined);
    this.userActionsAtLastStep.set(this.timeline.userActions());
    this.askingIndex.set(null);
    this.index.set(index);
    this.lastIndex.set(index);
  }
}
