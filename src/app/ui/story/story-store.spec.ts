import { TestBed } from '@angular/core/testing';
import { FRANCE_CHAPTER } from '../../data/scenarios/france-1940/chapter';
import { CURRENT_CHAPTER } from '../chapters/current-chapter';
import { TimelineStore } from '../timeline/timeline-store';
import { StoryStore } from './story-store';

describe('StoryStore', () => {
  beforeEach(() => {
    // The story's journeys ask for animation frames; none are run here.
    vi.stubGlobal('requestAnimationFrame', () => 0);
  });

  afterEach(() => vi.unstubAllGlobals());

  function setUp() {
    const story = TestBed.inject(StoryStore);
    const indexOf = (id: string) => story.stops.findIndex((stop) => stop.id === id);
    /** Steps forwards to `id`, passing every question and decision on the way. */
    const stepTo = (id: string) => {
      while (story.currentIndex() !== indexOf(id) || story.question()) story.next();
    };
    return { story, timeline: TestBed.inject(TimelineStore), indexOf, stepTo };
  }

  it('is not running until started', () => {
    const { story } = setUp();
    expect(story.active()).toBe(false);
    expect(story.currentStop()).toBeUndefined();
    expect(story.resumeIndex()).toBeNull();
  });

  it('starts on the first stop and moves between stops', () => {
    const { story, timeline } = setUp();
    story.start();
    expect(story.currentStop()?.id).toBe('chapter');

    story.next();
    expect(story.currentIndex()).toBe(1);
    story.previous();
    expect(story.currentIndex()).toBe(0);
    story.previous();
    expect(story.currentIndex()).toBe(0);
    expect(timeline.userActions()).toBe(0);
  });

  it('jumps back when going to an earlier stop', () => {
    const { story, timeline, indexOf, stepTo } = setUp();
    story.start();
    stepTo('minsk-falls');
    timeline.travelTo(6);
    story.previous();
    expect(timeline.timeline()).toMatchObject({
      currentDay: story.stops[indexOf('minsk-falls') - 1].day,
    });
  });

  it('steps aside when the user moves the timeline, and resumes from the same stop', () => {
    const { story, timeline } = setUp();
    story.start();
    story.next();
    story.next();
    timeline.seek(10);
    expect(story.active()).toBe(false);
    expect(story.currentStop()).toBeUndefined();
    expect(story.resumeIndex()).toBe(2);

    story.resume();
    expect(story.active()).toBe(true);
    expect(story.currentIndex()).toBe(2);
  });

  it('does not go past the last stop, and can be left', () => {
    const { story } = setUp();
    story.start();
    // More than enough presses to get past every stop, question and decision.
    for (let i = 0; i < story.stops.length * 3; i++) story.next();
    expect(story.currentIndex()).toBe(story.stops.length - 1);
    story.leave();
    expect(story.active()).toBe(false);
  });

  it('stops the timeline where it is when the story is left on the way to a stop', () => {
    const { story, timeline, stepTo } = setUp();
    story.start();
    stepTo('neman-bridges');
    story.next();
    story.passQuestion();
    // On the way from the evening of 22 June to that of the 23rd.
    expect(timeline.timeline().playing).toBe(true);
    story.leave();
    expect(timeline.timeline().playing).toBe(false);
    expect(timeline.timeline().currentDay).toBe(0);
  });
});

describe('StoryStore on a chapter that asks questions', () => {
  beforeEach(() => {
    vi.stubGlobal('requestAnimationFrame', () => 0);
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: FRANCE_CHAPTER });
  });

  afterEach(() => vi.unstubAllGlobals());

  function setUp() {
    const story = TestBed.inject(StoryStore);
    const timeline = TestBed.inject(TimelineStore);
    const indexOf = (id: string) => story.stops.findIndex((stop) => stop.id === id);
    /** Starts the story and steps to `id`, passing every question on the way. */
    const goTo = (id: string) => {
      story.start();
      while (story.currentIndex() !== indexOf(id) || story.question()) story.next();
    };
    return { story, timeline, indexOf, goTo };
  }

  it('asks before a stop that has a question, and stays on the stop before it', () => {
    const { story, timeline, indexOf, goTo } = setUp();
    goTo('albert-canal');
    story.next();

    expect(story.question()?.stop.id).toBe('hannut');
    expect(story.question()?.unit.id).toBe('xv-motorized-corps');
    expect(story.currentIndex()).toBe(indexOf('albert-canal'));
    expect(timeline.timeline()).toMatchObject({ currentDay: 1, playing: false });
    expect(timeline.userActions()).toBe(0);
  });

  it('measures the guess against the stated position and goes on to the stop', () => {
    const { story, timeline, indexOf, goTo } = setUp();
    goTo('albert-canal');
    story.next();
    story.answer({ lon: 4.912, lat: 50.258 });

    expect(story.question()).toBeUndefined();
    expect(story.currentIndex()).toBe(indexOf('hannut'));
    expect(story.currentResult()).toMatchObject({
      stopId: 'hannut',
      distanceKm: 0,
      closeness: 'close',
    });
    // The answer is held back while the pieces are still on their way.
    expect(story.arrived()).toBe(false);
    timeline.travelTo(2);
    expect(story.arrived()).toBe(true);
  });

  it('goes on without a guess when the question is passed, by the button or by the next arrow', () => {
    const { story, indexOf, goTo } = setUp();
    goTo('albert-canal');
    story.next();
    story.passQuestion();
    expect(story.currentIndex()).toBe(indexOf('hannut'));
    expect(story.currentResult()).toBeUndefined();

    goTo('breakthrough');
    story.passDecision();
    story.next();
    expect(story.question()?.stop.id).toBe('channel');
    story.next();
    expect(story.currentIndex()).toBe(indexOf('channel'));
  });

  it('closes the question on the way back and asks it again on the way forward', () => {
    const { story, indexOf, goTo } = setUp();
    goTo('albert-canal');
    story.next();
    story.previous();
    expect(story.question()).toBeUndefined();
    expect(story.currentIndex()).toBe(indexOf('albert-canal'));

    story.next();
    expect(story.question()?.stop.id).toBe('hannut');
  });

  it('asks each question once in a run, and again after starting over', () => {
    const { story, indexOf, goTo } = setUp();
    goTo('albert-canal');
    story.next();
    story.answer({ lon: 5, lat: 50 });
    story.previous();
    story.next();
    expect(story.question()).toBeUndefined();
    expect(story.currentIndex()).toBe(indexOf('hannut'));
    expect(story.currentResult()).toBeDefined();

    goTo('albert-canal');
    expect(story.guesses().every((entry) => entry.result === undefined)).toBe(true);
    story.next();
    expect(story.question()?.stop.id).toBe('hannut');
  });

  it('drops the question when the user moves the timeline, and does not ask on resuming', () => {
    const { story, timeline, indexOf, goTo } = setUp();
    goTo('albert-canal');
    story.next();
    timeline.seek(5);
    expect(story.question()).toBeUndefined();

    story.resume();
    expect(story.question()).toBeUndefined();
    expect(story.currentIndex()).toBe(indexOf('albert-canal'));
  });

  it('ignores an answer when no question is open', () => {
    const { story, goTo } = setUp();
    goTo('albert-canal');
    story.answer({ lon: 5, lat: 50 });
    expect(story.guesses().every((entry) => entry.result === undefined)).toBe(true);
  });

  it('lists the four questions with the guesses made in this run', () => {
    const { story, goTo } = setUp();
    goTo('albert-canal');
    story.next();
    story.answer({ lon: 5, lat: 50 });
    expect(story.guesses().map((entry) => [entry.stop.id, entry.result !== undefined])).toEqual([
      ['hannut', true],
      ['channel', false],
      ['halt-order', false],
      ['belgium', false],
    ]);
  });

  describe('decisions', () => {
    it('puts the decision of a stop to the reader once the story is on it', () => {
      const { story, goTo } = setUp();
      goTo('holland');
      expect(story.openDecision()).toBeUndefined();
      story.next();
      expect(story.currentStop()?.id).toBe('breakthrough');
      expect(story.openDecision()?.options.map((option) => option.id)).toEqual([
        'press-on',
        'halt',
        'southwest',
      ]);
      expect(story.currentOutcome()).toBeUndefined();
    });

    it('keeps what the reader picked and stays on the stop', () => {
      const { story, timeline, indexOf, goTo } = setUp();
      goTo('breakthrough');
      story.choose('press-on');
      expect(story.openDecision()).toBeUndefined();
      expect(story.currentOutcome()?.chosen?.id).toBe('press-on');
      expect(story.currentIndex()).toBe(indexOf('breakthrough'));
      expect(timeline.userActions()).toBe(0);
    });

    it('ignores a pick that is not one of the courses offered', () => {
      const { story, goTo } = setUp();
      goTo('breakthrough');
      story.choose('surrender');
      expect(story.openDecision()).toBeDefined();
    });

    it('closes the decision without a pick when passed, by the button or by the next arrow', () => {
      const { story, indexOf, goTo } = setUp();
      goTo('breakthrough');
      story.passDecision();
      expect(story.currentOutcome()).toMatchObject({ chosen: undefined });

      goTo('breakthrough');
      story.next();
      expect(story.currentIndex()).toBe(indexOf('breakthrough'));
      expect(story.openDecision()).toBeUndefined();
      expect(story.currentOutcome()).toMatchObject({ chosen: undefined });
    });

    it('does not put the decision again on coming back to the stop, until the story starts over', () => {
      const { story, goTo } = setUp();
      goTo('breakthrough');
      story.choose('halt');
      story.previous();
      story.next();
      expect(story.openDecision()).toBeUndefined();
      expect(story.currentOutcome()?.chosen?.id).toBe('halt');

      goTo('breakthrough');
      expect(story.openDecision()).toBeDefined();
      expect(story.outcomes()).toEqual([]);
    });

    it('waits for the guess before it puts the decision of the same stop', () => {
      const { story, goTo } = setUp();
      goTo('arras');
      story.next();
      expect(story.question()?.stop.id).toBe('halt-order');
      expect(story.openDecision()).toBeUndefined();
      story.answer({ lon: 2.1, lat: 51 });
      expect(story.currentStop()?.id).toBe('halt-order');
      expect(story.openDecision()).toBeDefined();
    });

    it('lists the decisions dealt with in this run, in the order of the stops', () => {
      const { story, goTo } = setUp();
      goTo('breakthrough');
      story.choose('press-on');
      while (story.currentStop()?.id !== 'halt-order' || story.question()) story.next();
      story.passDecision();
      expect(
        story.outcomes().map((outcome) => [outcome.stop.id, outcome.chosen?.id ?? null]),
      ).toEqual([
        ['breakthrough', 'press-on'],
        ['halt-order', null],
      ]);
    });
  });
});
