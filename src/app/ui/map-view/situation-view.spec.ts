import { FrontSituation } from '../../core/history/front-situation';
import { LocalizedText } from '../../core/i18n/localized-text';
import { toSituationView } from './situation-view';

const LABELS = {
  front: 'front (estimate)',
  pocket: 'cut off (estimate)',
  asOf: (name: string, date: string) => `${name}, evening of ${date}`,
};
const text = (localized: LocalizedText) => localized['zh-TW'];

const SITUATION: FrontSituation = {
  day: 6,
  germanFront: [
    { lon: 26, lat: 56 },
    { lon: 28, lat: 50 },
  ],
  pockets: [
    {
      outline: [
        { lon: 24, lat: 53 },
        { lon: 25, lat: 53 },
        { lon: 24.5, lat: 53.5 },
      ],
      description: { 'zh-TW': '圈內的文字' },
    },
  ],
  arrows: [
    {
      points: [
        { lon: 27, lat: 53 },
        { lon: 27.5, lat: 53.1 },
      ],
      style: 'dashed',
    },
  ],
  sourceIds: ['source'],
};

describe('toSituationView', () => {
  it('shades nothing on a day without a stated situation', () => {
    expect(toSituationView(undefined, [], LABELS, text)).toBeUndefined();
  });

  it('hands the map the front line, the reach, every pocket and every arrow, the named ones as estimates', () => {
    const reach = [
      { lon: 27, lat: 56 },
      { lon: 28, lat: 50 },
    ];
    expect(toSituationView(SITUATION, reach, LABELS, text)).toEqual({
      front: SITUATION.germanFront,
      reach,
      reachAreas: [],
      arrows: SITUATION.arrows,
      frontLabel: 'front (estimate)',
      pockets: [
        {
          outline: SITUATION.pockets[0].outline,
          label: 'cut off (estimate)',
          description: '圈內的文字',
        },
      ],
    });
  });

  it('hands the map the areas a situation outlines directly', () => {
    const area = [
      { lon: 4, lat: 50 },
      { lon: 6, lat: 50 },
      { lon: 6, lat: 51 },
    ];
    const view = toSituationView({ ...SITUATION, reached: [area] }, [], LABELS, text);
    expect(view?.reachAreas).toEqual([area]);
  });

  it('says which evening the estimate is of when it is held over from an earlier one', () => {
    const view = toSituationView(SITUATION, [], LABELS, text, '16 May');
    expect(view?.frontLabel).toBe('front (estimate), evening of 16 May');
    expect(view?.pockets[0].label).toBe('cut off (estimate), evening of 16 May');
  });
});
