import { HistoricalSource } from '../../../core/history/historical-event';

/**
 * Every source the chapter refers to. What each was used for, which passages were checked and how
 * far each can be trusted is recorded in the stalingrad-*.md documents of docs/research/.
 *
 * The two volumes of the United States Army's official history carry the chapter: they were
 * written from the captured German records and from what the Soviet side had published by then.
 * No Soviet record of the fighting was read at first hand except Order No. 227.
 */
export const STALINGRAD_SOURCES: readonly HistoricalSource[] = [
  {
    id: 'ziemke-bauer-moscow-to-stalingrad',
    citation:
      'Earl F. Ziemke and Magna E. Bauer, Moscow to Stalingrad: Decision in the East, Army Historical Series, CMH Pub 30-12, Washington: Center of Military History, United States Army, 1987; chapters XVII, XIX and XXI–XXIII and maps 31, 33 and 42–44.',
    kind: 'official-history',
    url: 'https://archive.org/details/MoscowToStalingradDecisionInTheEast',
  },
  {
    id: 'ziemke-stalingrad-to-berlin',
    citation:
      'Earl F. Ziemke, Stalingrad to Berlin: The German Defeat in the East, Army Historical Series, CMH Pub 30-5, Washington: Office of the Chief of Military History, United States Army, 1968; chapters III–V and maps 3–5 and 7.',
    kind: 'official-history',
    url: 'https://archive.org/details/StalingradToBerlinTheGermanDefeatInTheEast',
  },
  {
    id: 'da-pam-20-261a',
    citation:
      'Department of the Army Pamphlet No. 20-261a, The German Campaign in Russia: Planning and Operations (1940–1942), Washington: Department of the Army, 1955; part three, on Directives 41, 44 and 45 and the summer of 1942.',
    kind: 'official-history',
    url: 'https://archive.org/details/PAM20-261A',
  },
  {
    id: 'order-227',
    citation:
      'Приказ Народного комиссара обороны СССР от 28 июля 1942 года № 227, «О мерах по укреплению дисциплины и порядка в Красной Армии и запрещении самовольного отхода с боевых позиций»; РГВА, ф. 4, оп. 12, д. 105, л. 122–128, as transcribed on Russian Wikisource.',
    kind: 'primary',
    url: 'https://ru.wikisource.org/wiki/Приказ_НКО_СССР_от_28.07.1942_№_227',
  },
  {
    id: 'imt-paulus-testimony',
    citation:
      'Trial of the Major War Criminals before the International Military Tribunal, vol. VII, Nuremberg, 1947; proceedings of 11 and 12 February 1946, the testimony of Field Marshal Friedrich Paulus, as published by the Avalon Project, Yale Law School.',
    kind: 'primary',
    url: 'https://avalon.law.yale.edu/imt/02-11-46.asp',
  },
  {
    id: 'wiki-ru-southeastern-railways',
    citation:
      'Русская Википедия, «Юго-Восточные железные дороги», «Суровикино (станция)» и «Морозовская (станция)»; read December 2026 for the opening of the Likhaya–Tsaritsyn line.',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Юго-Восточные_железные_дороги',
  },
  {
    id: 'wiki-ru-gryazi-tsaritsyn-railway',
    citation:
      'Русская Википедия, «Грязе-Царицынская железная дорога»; read December 2026 for the opening of the line from Filonovo to Tsaritsyn.',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Грязе-Царицынская_железная_дорога',
  },
  {
    id: 'wiki-ru-tsaritsyn-tikhoretskaya-railway',
    citation:
      'Русская Википедия, «Сальск (станция)», «Сарепта (станция)» и «Абганерово (станция)»; read December 2026 for the opening of the Tsaritsyn–Tikhoretskaya line.',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Сальск_(станция)',
  },
  {
    id: 'wiki-ru-voronezh-rostov-railway',
    citation:
      'Русская Википедия, «Воронежско-Ростовская железная дорога»; read December 2026 for the opening of the line from Voronezh to Rostov.',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Воронежско-Ростовская_железная_дорога',
  },
];
