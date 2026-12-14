import { Chapter, ChapterId } from './chapter';

/** Every chapter, in the order the chapter menu lists them. */
export const CHAPTER_IDS: readonly ChapterId[] = [
  'minsk-1941',
  'france-1940',
  'vyazma-1941',
  'shanghai-1937',
  'nanjing-1937',
  'wuhan-1938',
  'stalingrad-1942',
  'normandy-1944',
];

/** The chapter shown when the address names none, or one that does not exist. */
export const DEFAULT_CHAPTER_ID: ChapterId = 'minsk-1941';

/**
 * Where each chapter's data comes from. A chapter is fetched only when it is opened, so that the
 * reader of one chapter does not download the events, units and fronts of all the others.
 */
const LOADERS: Readonly<Record<ChapterId, () => Promise<Chapter>>> = {
  'minsk-1941': () => import('../scenarios/minsk-1941/chapter').then((file) => file.MINSK_CHAPTER),
  'france-1940': () =>
    import('../scenarios/france-1940/chapter').then((file) => file.FRANCE_CHAPTER),
  'vyazma-1941': () =>
    import('../scenarios/vyazma-1941/chapter').then((file) => file.VYAZMA_CHAPTER),
  'shanghai-1937': () =>
    import('../scenarios/shanghai-1937/chapter').then((file) => file.SHANGHAI_CHAPTER),
  'nanjing-1937': () =>
    import('../scenarios/nanjing-1937/chapter').then((file) => file.NANJING_CHAPTER),
  'wuhan-1938': () => import('../scenarios/wuhan-1938/chapter').then((file) => file.WUHAN_CHAPTER),
  'stalingrad-1942': () =>
    import('../scenarios/stalingrad-1942/chapter').then((file) => file.STALINGRAD_CHAPTER),
  'normandy-1944': () =>
    import('../scenarios/normandy-1944/chapter').then((file) => file.NORMANDY_CHAPTER),
};

/** The chapter a name stands for; the default one when the name is missing or unknown. */
export function chapterIdOf(name: string | null | undefined): ChapterId {
  return CHAPTER_IDS.find((id) => id === name) ?? DEFAULT_CHAPTER_ID;
}

export function loadChapter(id: ChapterId): Promise<Chapter> {
  return LOADERS[id]();
}
