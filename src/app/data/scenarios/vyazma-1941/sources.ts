import { HistoricalSource } from '../../../core/history/historical-event';

/** The Russian Wikipedia article a railway's opening year was read from. */
const railwayArticle = (railwayId: string, title: string): HistoricalSource => ({
  id: `wiki-ru-rail-${railwayId}`,
  citation: `Википедия (ru), «${title}».`,
  kind: 'reference',
  url: `https://ru.wikipedia.org/wiki/${encodeURI(title.replaceAll(' ', '_'))}`,
});

/**
 * Every source the chapter refers to. What each was used for, and which passages were checked, is
 * recorded in the vyazma-*.md documents of docs/research/.
 */
export const VYAZMA_SOURCES: readonly HistoricalSource[] = [
  {
    id: 'okh-atlas',
    citation:
      'Generalstab des Heeres, Der Feldzug gegen Sowjet-Russland, Band I: Operationen Sommer–Herbst 1941, 1942. Situation maps "Lage am 30.9., 1.10., 2.10., 4.10., 6.10., 7.10., 9.10., 13.10. und 16.10.1941 abds.", Library of Congress map51000141.',
    kind: 'primary',
  },
  {
    id: 'ziemke',
    citation:
      'Earl F. Ziemke and Magna E. Bauer, Moscow to Stalingrad: Decision in the East (Army Historical Series), Washington, D.C.: U.S. Army Center of Military History, 1987, chapter II.',
    kind: 'official-history',
  },
  {
    id: 'dapam',
    citation:
      'U.S. Department of the Army, Pamphlet 20-261a, The German Campaign in Russia: Planning and Operations (1940–1942), 1955.',
    kind: 'official-history',
  },
  {
    id: 'wehrmachtbericht',
    citation:
      'Oberkommando der Wehrmacht, Wehrmachtberichte und Sondermeldungen vom 8. bis 18. Oktober 1941, as printed in the Bremer Zeitung, 9–19 October 1941 (Staats- und Universitätsbibliothek Bremen, Digitale Sammlungen).',
    kind: 'primary',
    url: 'https://brema.suub.uni-bremen.de/bremzeit',
  },
  {
    id: 'hitler-order',
    citation:
      'Adolf Hitler, order of the day to the troops on the Eastern Front, 2 October 1941; English translation as printed in The New York Times, 10 October 1941.',
    kind: 'primary',
    url: 'https://ibiblio.org/pha/policy/1941/411002a.html',
  },
  {
    id: 'stavka-002517',
    citation:
      'Директива Ставки ВГК № 002517 от 2 октября 1941 г., 5 ч. 20 мин., о формировании 1-го гвардейского стрелкового корпуса (Викитека).',
    kind: 'primary',
    url: 'https://ru.wikisource.org/wiki/Директива_Ставки_ВГК_от_02.10.1941_№_002517',
  },
  {
    id: 'stavka-002844',
    citation:
      'Директива Ставки ВГК № 002844 от 10 октября 1941 г. об объединении Западного и Резервного фронтов (ЦАМО, ф. 3, оп. 11556, д. 3, л. 75); title and archive reference only, Электронная библиотека исторических документов.',
    kind: 'primary',
    url: 'https://docs.historyrussia.org/ru/nodes/253624',
  },
  {
    id: 'gko-801',
    citation:
      'Постановление ГКО № 801 от 15 октября 1941 г. «Об эвакуации столицы СССР Москвы» (Викитека).',
    kind: 'primary',
    url: 'https://ru.wikisource.org/wiki/Постановление_ГКО_№_801_от_15.10.41',
  },
  {
    id: 'gko-813',
    citation:
      'Постановление ГКО № 813 от 19 октября 1941 г. «О введении в Москве осадного положения» (Викитека).',
    kind: 'primary',
    url: 'https://ru.wikisource.org/wiki/Постановление_ГКО_№_813_от_19.10.41',
  },
  {
    id: 'wiki-de-doppelschlacht',
    citation: 'Wikipedia (de), «Doppelschlacht bei Wjasma und Brjansk».',
    kind: 'reference',
    url: 'https://de.wikipedia.org/wiki/Doppelschlacht_bei_Wjasma_und_Brjansk',
  },
  {
    id: 'wiki-de-moskau',
    citation: 'Wikipedia (de), «Schlacht um Moskau».',
    kind: 'reference',
    url: 'https://de.wikipedia.org/wiki/Schlacht_um_Moskau',
  },
  {
    id: 'wiki-ru-vyazma',
    citation: 'Википедия (ru), «Вяземская операция».',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Вяземская_операция',
  },
  {
    id: 'wiki-ru-orel-bryansk',
    citation: 'Википедия (ru), «Орловско-Брянская операция».',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Орловско-Брянская_операция',
  },
  {
    id: 'wiki-ru-moscow',
    citation: 'Википедия (ru), «Московская битва».',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Московская_битва',
  },
  {
    id: 'wiki-ru-mozhaisk',
    citation: 'Википедия (ru), «Можайско-Малоярославецкая операция».',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Можайско-Малоярославецкая_операция',
  },
  {
    id: 'wiki-ru-cadets',
    citation: 'Википедия (ru), «Подольские курсанты».',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Подольские_курсанты',
  },
  {
    id: 'wiki-ru-mtsensk',
    citation: 'Википедия (ru), «Мценск».',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Мценск',
  },
  {
    id: 'wiki-ru-kalinin-defensive',
    citation: 'Википедия (ru), «Калининская оборонительная операция».',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/Калининская_оборонительная_операция',
  },
  {
    id: 'wiki-ru-32sd',
    citation: 'Википедия (ru), «32-я стрелковая дивизия (1-го формирования)».',
    kind: 'reference',
    url: 'https://ru.wikipedia.org/wiki/32-я_стрелковая_дивизия_(1-го_формирования)',
  },
  {
    id: 'lexikon-wehrmacht',
    citation:
      'Lexikon der Wehrmacht (lexikon-der-wehrmacht.de), entries for the XXXX., XXXXI., XXXXVI. and LVII. Armeekorps (mot.), the 3. Panzerarmee and the 1. Panzer-Division.',
    kind: 'secondary',
    url: 'https://www.lexikon-der-wehrmacht.de/',
  },
  railwayArticle('moscow-smolensk-orsha', 'Московско-Брестская железная дорога'),
  railwayArticle('moscow-bryansk', 'Московско-Киево-Воронежская железная дорога'),
  railwayArticle('moscow-kursk', 'Московско-Курская железная дорога'),
  railwayArticle('moscow-velikie-luki', 'Рижское направление Московской железной дороги'),
  railwayArticle('moscow-tver', 'Николаевская железная дорога'),
  railwayArticle('likhoslavl-vyazma', 'Железнодорожная линия Лихославль — Вязьма'),
  railwayArticle('vyazma-tula', 'Сызрано-Вяземская железная дорога'),
  railwayArticle('smolensk-orel', 'Орловско-Витебская железная дорога'),
  railwayArticle('bryansk-gomel', 'Брянск-Льговский'),
  railwayArticle('bryansk-lgov', 'Льгов-Киевский'),
  railwayArticle('kursk-lgov', 'Московско-Киево-Воронежская железная дорога'),
  railwayArticle('vyazma-bryansk', 'Киров (Калужская область)'),
  railwayArticle('smolensk-sukhinichi', 'Спас-Деменск (станция)'),
];
