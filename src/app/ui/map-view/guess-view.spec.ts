import { gradeGuess } from '../../core/history/story-guess';
import { toGuessView } from './guess-view';

describe('toGuessView', () => {
  const labels = { guess: '你的猜測', actual: '實際：阿布維爾' };
  const result = gradeGuess('channel', { lon: 2.3, lat: 49.9 }, { lon: 1.835, lat: 50.105 });

  it('draws nothing when the reader made no guess', () => {
    expect(toGuessView(undefined, true, labels)).toBeUndefined();
  });

  it('shows only the guess until the answer is revealed', () => {
    expect(toGuessView(result, false, labels)).toEqual({
      guess: { label: '你的猜測', location: { lon: 2.3, lat: 49.9 } },
    });
  });

  it('adds the answer once it is revealed', () => {
    expect(toGuessView(result, true, labels)?.actual).toEqual({
      label: '實際：阿布維爾',
      location: { lon: 1.835, lat: 50.105 },
    });
  });
});
