import { DecisionOption, StoryStop } from './story';
import { decisionFaults, narrationShown, takenOption } from './story-decision';

const option = (id: string, standing: DecisionOption['standing']): DecisionOption => ({
  id,
  label: { 'zh-TW': id },
  standing,
  note: { 'zh-TW': `${id} 的說明` },
});

const stop = (
  options: readonly DecisionOption[] | undefined,
  afterParagraphs = 1,
  paragraphs = 3,
): StoryStop => ({
  id: 'stop',
  day: 3,
  title: { 'zh-TW': '站' },
  narration: Array.from({ length: paragraphs }, (_, index) => ({ 'zh-TW': `第 ${index + 1} 段` })),
  eventIds: [],
  sourceIds: ['source'],
  ...(options ? { decision: { afterParagraphs, prompt: { 'zh-TW': '怎麼辦？' }, options } } : {}),
});

const threeCourses = [
  option('halt', 'taken'),
  option('press-on', 'urged'),
  option('turn', 'unrecorded'),
];

describe('takenOption', () => {
  it('is the course that was decided on', () => {
    expect(takenOption(stop(threeCourses).decision!)?.id).toBe('halt');
  });
});

describe('narrationShown', () => {
  it('is the whole narration of a stop that asks nothing', () => {
    expect(narrationShown(stop(undefined), true)).toHaveLength(3);
  });

  it('holds back what was decided while the decision is open', () => {
    expect(narrationShown(stop(threeCourses, 2), true).map((p) => p['zh-TW'])).toEqual([
      '第 1 段',
      '第 2 段',
    ]);
  });

  it('is the whole narration once the reader has chosen or passed', () => {
    expect(narrationShown(stop(threeCourses, 2), false)).toHaveLength(3);
  });
});

describe('decisionFaults', () => {
  it('finds nothing wrong with a scene, three courses of which one was taken, and an answer', () => {
    expect(decisionFaults(stop(threeCourses))).toEqual([]);
    expect(decisionFaults(stop(undefined))).toEqual([]);
  });

  it('wants a scene before the decision and an answer after it', () => {
    expect(decisionFaults(stop(threeCourses, 0))).toEqual(['no paragraph sets the scene']);
    expect(decisionFaults(stop(threeCourses, 3))).toEqual([
      'no paragraph is left to tell what was decided',
    ]);
  });

  it('wants exactly one course that was taken', () => {
    expect(decisionFaults(stop([option('a', 'urged'), option('b', 'unrecorded')]))).toEqual([
      '0 courses are marked as the one taken',
    ]);
    expect(decisionFaults(stop([option('a', 'taken'), option('b', 'taken')]))).toEqual([
      '2 courses are marked as the one taken',
    ]);
  });

  it('wants a real choice between courses that can be told apart', () => {
    expect(decisionFaults(stop([option('a', 'taken')]))).toEqual(['fewer than two courses']);
    expect(decisionFaults(stop([option('a', 'taken'), option('a', 'urged')]))).toEqual([
      'two courses share an id',
    ]);
  });
});
