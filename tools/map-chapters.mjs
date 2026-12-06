// What `pnpm bake:map <chapter>` bakes for each chapter: the region and which borders, extra
// waterways and railways to draw on it. The reasons behind each list are in docs/research/.

const MINSK_1941 = {
  /** MVP region: eastern Poland to the upper Dnieper. Degrees, WGS84. */
  bounds: { west: 19.5, east: 31.5, south: 50.5, north: 56.0 },
  /**
   * A border is the set of boundary ways that two OpenHistoricalMap relations have in common. Each
   * relation is one state's outline during the period in its name. Which lines these are, and how
   * they were checked, is recorded in docs/research/minsk-borders.md.
   */
  borders: {
    source: 'openhistoricalmap',
    lines: [
      {
        id: 'german-soviet-1941',
        // Soviet Union 1940-08-06..1941-07-17 and Deutsches Reich 1941-04-14..1941-08-01
        relations: [2848812, 2704717],
      },
      {
        id: 'polish-soviet-1939',
        // Polska 1938-11-01..1939-10-06 and Soviet Union 1926..1939-10-06
        relations: [2741574, 2851157],
      },
    ],
  },
  /**
   * Main railways open in June 1941, each as the OpenStreetMap station nodes it runs through in
   * order. Which lines these are and when each opened is recorded in
   * docs/research/minsk-railways.md; the line between two stations is today's shortest track, so
   * the course is today's alignment.
   */
  railways: {
    researchDocument: 'docs/research/minsk-railways.md',
    lines: [
      {
        id: 'st-petersburg-warsaw',
        // Warszawa Wschodnia, Małkinia, Białystok, Гродна, Lentvaris, Vilnius, Daugavpils
        stations: [33210583, 3275141671, 3298971170, 11005642028, 31451531, 6624987344, 7800844381],
        // Between Grodno and Lentvaris the old line crosses today's Belarus–Lithuania border on
        // track that is now disused or lifted; OpenStreetMap still maps its bed.
        formerTrackAfter: [11005642028],
      },
      {
        id: 'lentvaris-kybartai',
        // Lentvaris, Kaunas, Kybartai
        stations: [31451531, 6629286841, 3161707936],
      },
      {
        id: 'warsaw-brest-smolensk',
        // Warszawa Wschodnia, Siedlce, Terespol, Брэст-Цэнтральны, Баранавічы Цэнтральныя,
        // Мінск-Пасажырскі, Барысаў, Орша-Цэнтральная, Смоленск-Центральный
        stations: [
          33210583, 359467337, 3456263616, 1034170744, 5844409159, 27184541, 11030311018,
          11438875116, 2011389433,
        ],
      },
      {
        id: 'libau-romny',
        // Naujoji Vilnia, Маладзечна, Мінск-Пасажырскі, Асіповічы 1, Бабруйск, Гомель Пасажырскі
        stations: [4568215628, 9825809815, 27184541, 306066747, 11027468523, 452534425],
      },
      {
        id: 'riga-oryol',
        // Daugavpils, Полацк, Віцебск, Смоленск-Центральный
        stations: [7800844381, 10702924390, 10637312516, 2011389433],
      },
      {
        id: 'vitebsk-zhlobin',
        // Віцебск, Орша-Цэнтральная, Магілёў 1, Жлобін Паўночны
        stations: [10637312516, 11438875116, 11453777381, 8917662541],
      },
      {
        id: 'brest-gomel',
        // Брэст-Цэнтральны, Жабінка, Кобрын, Пінск, Лунінец, Гомель Пасажырскі
        stations: [1034170744, 5843905344, 476416018, 460411021, 12484334093, 452534425],
      },
      {
        id: 'vilnius-rivne',
        // Vilnius, Ліда, Баранавічы Палескія, Лунінец, Сарни, Рівне
        stations: [6624987344, 306067705, 2737375271, 12484334093, 1459071429, 1216887890],
        // Between Luninets and Sarny the line crosses today's Belarus–Ukraine border on track that
        // OpenStreetMap maps as disused.
        formerTrackAfter: [12484334093],
      },
      {
        id: 'bialystok-baranovichi',
        // Białystok, Ваўкавыск-Цэнтральны, Баранавічы Палескія
        stations: [3298971170, 12922627532, 2737375271],
        // Between Białystok and Vawkavysk the line crosses today's Poland–Belarus border on track
        // that is now disused or lifted.
        formerTrackAfter: [3298971170],
      },
      {
        id: 'grodno-mosty',
        // Гродна, Масты
        stations: [11005642028, 12920637565],
      },
    ],
  },
};

const FRANCE_1940 = {
  /** The Netherlands to Paris, the Channel coast to the Rhine. Degrees, WGS84. */
  bounds: { west: 0.3, east: 8.8, south: 48.5, north: 53.6 },
  /**
   * Much of the Netherlands lies below sea level, so "at or below zero is sea" would drown it.
   * With a land mask, a sample at or below zero is sea only where Natural Earth has no land, has
   * a lake, or where the land was still water in May 1940 (docs/research/france-borders.md, part B).
   */
  landMask: {
    /** Natural Earth lakes that count as open water. */
    lakes: ['IJsselmeer', 'Lauwerszee'],
    /**
     * Land reclaimed after May 1940, as rough outlines kept inside the polders: the
     * Noordoostpolder (dry in 1942) and the two Flevoland polders (1957 and 1968).
     */
    waterIn1940: [
      [
        [5.7, 52.825],
        [5.62, 52.765],
        [5.615, 52.67],
        [5.66, 52.625],
        [5.83, 52.632],
        [5.915, 52.68],
        [5.925, 52.72],
        [5.83, 52.772],
        [5.75, 52.81],
      ],
      [
        [5.13, 52.375],
        [5.42, 52.505],
        [5.62, 52.578],
        [5.755, 52.575],
        [5.775, 52.545],
        [5.785, 52.47],
        [5.7, 52.415],
        [5.6, 52.375],
        [5.535, 52.34],
        [5.45, 52.285],
        [5.35, 52.29],
        [5.23, 52.335],
        [5.15, 52.345],
      ],
    ],
  },
  /**
   * Rivers and canals that matter to the campaign but are too small for Natural Earth, as
   * OpenStreetMap waterway relations. `name` is the key used for the label in river-names.ts.
   */
  waterways: [
    { name: 'Aisne', relation: 1075850 },
    { name: 'Oise', relation: 1083417 },
    { name: 'Sambre', relation: 1600647 },
    { name: 'Dyle', relation: 2469797 },
    { name: 'Lys', relation: 1201127 },
    { name: 'Yser', relation: 1364262 },
    { name: 'Albert Canal', relation: 1985576 },
    { name: 'Semois', relation: 1727715 },
    { name: 'Ourthe', relation: 2246211 },
    { name: 'Scarpe', relation: 1593181 },
    { name: 'Scarpe', relation: 1593182 },
    { name: 'Chiers', relation: 1307164 },
    { name: 'Dender', relation: 11154751 },
    { name: 'Aa', relation: 445754 },
    { name: 'Aire–La Bassée Canal', relation: 4503211 },
  ],
  /**
   * Today's borders from Natural Earth, each as the pairs of countries it separates. In May 1940
   * these borders ran where they run today at the scale of this map; the treaties behind that
   * and the small later corrections are in docs/research/france-borders.md.
   */
  borders: {
    source: 'natural-earth',
    lines: [
      {
        id: 'german-western-1940',
        pairs: [
          ['DEU', 'NLD'],
          ['DEU', 'BEL'],
          ['DEU', 'LUX'],
          ['DEU', 'FRA'],
        ],
      },
      {
        id: 'western-neighbours-1940',
        pairs: [
          ['BEL', 'NLD'],
          ['BEL', 'FRA'],
          ['BEL', 'LUX'],
          ['FRA', 'LUX'],
        ],
      },
    ],
    /**
     * The Maginot Line as a line through the fifteen main works that Wikidata gives a position
     * for, from west to east (docs/research/france-borders.md, part C). The stretch facing the
     * Saar, where the works were sparse, is left open.
     */
    drawn: [
      {
        id: 'maginot-line',
        source: 'Wikidata, positions of the ouvrages of the Maginot Line (CC0)',
        lines: [
          [
            [5.236, 49.585],
            [5.333, 49.577],
            [5.392, 49.55],
            [5.451, 49.5],
            [5.662, 49.456],
            [5.743, 49.461],
            [6.169, 49.43],
            [6.238, 49.434],
            [6.365, 49.344],
            [6.45, 49.25],
            [6.543, 49.202],
          ],
          [
            [7.372, 49.059],
            [7.399, 49.06],
            [7.834, 48.985],
            [7.912, 48.967],
          ],
        ],
      },
    ],
  },
  /**
   * Main railways open in May 1940, each as the OpenStreetMap station nodes it runs through in
   * order. Which lines these are and when each opened is recorded in
   * docs/research/france-railways.md.
   */
  railways: {
    researchDocument: 'docs/research/france-railways.md',
    /**
     * Only main lines, and no high-speed lines: those were built from the 1980s on and often run
     * beside the old line. It also keeps the downloads small in this dense network.
     */
    trackFilter: '["usage"="main"]["highspeed"!="yes"]',
    lines: [
      {
        id: 'paris-lille',
        // Paris Gare du Nord, Creil, Longueau, Arras, Douai, Lille-Flandres
        stations: [3090733718, 3486467908, 8363542139, 7167504997, 11556100824, 8745537419],
      },
      {
        id: 'paris-brussels',
        // Paris Gare du Nord, Creil, Compiègne, Saint-Quentin, Aulnoye-Aymeries, Maubeuge, Charleroi-Central, Bruxelles-Midi - Brussel-Zuid
        stations: [
          3090733718, 3486467908, 2394065564, 3486467305, 11053172919, 494794776, 6010646002,
          17401552,
        ],
      },
      {
        id: 'amiens-dunkerque-coast',
        // Amiens, Abbeville, Boulogne Ville, Calais-Ville, Gravelines, Dunkerque
        stations: [1680885216, 7034430300, 8213648712, 9183304884, 2058924203, 312805118],
      },
      {
        id: 'lille-calais',
        // Lille-Flandres, Hazebrouck, Saint-Omer, Calais-Ville
        stations: [8745537419, 189265314, 3484621893, 9183304884],
      },
      {
        id: 'brussels-amsterdam',
        // Bruxelles-Nord - Brussel-Noord, Antwerpen-Centraal, Roosendaal, Zevenbergen, Dordrecht, Rotterdam Centraal, Den Haag HS, Leiden Centraal, Haarlem, Amsterdam Centraal
        stations: [
          66180313, 348421822, 42966392, 7515219713, 4425618606, 4048801967, 3497550450, 9604567339,
          5252716645, 4290854847,
        ],
      },
      {
        id: 'brussels-cologne',
        // Bruxelles-Nord - Brussel-Noord, Kortenberg, Leuven, Tienen, Landen, Waremme, Liège-Guillemins, Verviers-Central, Welkenraedt, Aachen Hauptbahnhof, Düren, Köln Hauptbahnhof
        stations: [
          66180313, 5654460111, 5467988372, 5334823333, 5455053029, 5651261635, 5307127700,
          26446051, 2540120495, 3070631211, 3416627720, 2399559029,
        ],
      },
      {
        id: 'brussels-luxembourg',
        // Bruxelles-Luxembourg - Brussel-Luxemburg, Ottignies, Namur, Rochefort-Jemelle, Libramont, Arlon, Luxembourg
        stations: [
          3887847332, 867138069, 5645805399, 5888612385, 5779840185, 5875951223, 3964570119,
        ],
      },
      {
        id: 'paris-sedan',
        // Paris Gare de l'Est, Château-Thierry, Épernay, Reims, Rethel, Sedan
        stations: [2506241285, 6641139429, 10111819345, 2517400258, 5699592928, 1873535542],
      },
      {
        id: 'paris-nancy',
        // Paris Gare de l'Est, Château-Thierry, Épernay, Châlons-en-Champagne, Vitry-le-François, Bar-le-Duc, Commercy, Toul, Frouard, Nancy
        // Frouard is listed because the line follows the Moselle round to it: Toul to Nancy
        // direct is half as long again as the straight line, which the bake takes for a wrong turn.
        stations: [
          2506241285, 6641139429, 10111819345, 2517400255, 2516966558, 9917511496, 10168833051,
          4508377772, 12205300259, 4290857032,
        ],
      },
      {
        id: 'rhine-left-bank',
        // Köln Hauptbahnhof, Bonn Hauptbahnhof, Remagen, Koblenz Hbf, Bingen (Rhein) Hauptbahnhof, Mainz Hauptbahnhof
        stations: [2399559029, 2713060210, 31172814, 3524305897, 27464973, 7141879068],
      },
      {
        id: 'amsterdam-emmerich',
        // Amsterdam Centraal, Utrecht Centraal, Arnhem Centraal, Zevenaar, Emmerich
        stations: [4290854847, 45198301, 14119771339, 44412148, 4314773596],
      },
      {
        id: 'brussels-ostend',
        // Bruxelles-Midi - Brussel-Zuid, Gent-Sint-Pieters, Brugge, Oostende
        stations: [17401552, 1178257779, 2929614444, 1027979508],
      },
    ],
  },
};

const VYAZMA_1941 = {
  /** The upper Dnieper to beyond Moscow, the Seym to the upper Volga. Degrees, WGS84. */
  bounds: { west: 30.0, east: 40.0, south: 51.0, north: 57.2 },
  /**
   * Rivers the battle was fought along that are too small for Natural Earth, as OpenStreetMap
   * waterway relations (docs/research/vyazma-place-names.md lists why each is here). The Moskva
   * is in Natural Earth too, but without a name, so it is added again to carry its label.
   */
  waterways: [
    { name: 'Moskva', relation: 389341 },
    { name: 'Ugra', relation: 536736 },
    { name: 'Vyazma', relation: 7937482 },
    { name: 'Protva', relation: 224248 },
    { name: 'Nara', relation: 3877883 },
    { name: 'Ruza', relation: 387416 },
    { name: 'Lama', relation: 14114472 },
    { name: 'Zusha', relation: 18718625 },
    { name: 'Upa', relation: 178331 },
    { name: 'Bolva', relation: 3250910 },
    { name: 'Zhizdra', relation: 3243664 },
    { name: 'Resseta', relation: 3247822 },
    { name: 'Snopot', relation: 3245852 },
    { name: 'Sudost', relation: 17887416 },
  ],
  /**
   * No state border crosses this region in October 1941: all of it lay inside the Soviet Union.
   * The one line drawn is the forward edge of the Mozhaisk defence line, as the five places the
   * sources name from Volokolamsk to Kaluga joined by straight lines: a sketch, not a survey.
   * Why it stops at those two ends is recorded in docs/research/vyazma-borders.md.
   */
  borders: {
    source: 'natural-earth',
    lines: [],
    drawn: [
      {
        id: 'mozhaisk-line',
        source: 'Places named along the line by the sources in docs/research/vyazma-borders.md',
        lines: [
          [
            [35.95, 56.033],
            [35.821, 55.527],
            [36.167, 54.976],
            [36.308, 54.81],
            [36.267, 54.533],
          ],
        ],
      },
    ],
  },
  /**
   * Main railways open in October 1941, each as the OpenStreetMap station nodes it runs through
   * in order. Which lines these are and when each opened is recorded in
   * docs/research/vyazma-railways.md. No track filter: about one track in eight here is not
   * tagged as a main line, among them stretches of the Moscow–Riga line.
   */
  railways: {
    researchDocument: 'docs/research/vyazma-railways.md',
    lines: [
      {
        id: 'moscow-smolensk-orsha',
        // Москва-Пассажирская-Смоленская, Одинцово, Дорохово, Можайск, Гагарин, Вязьма, Сафоново, Ярцево, Смоленск-Центральный, Орша-Цэнтральная
        stations: [
          2687590616, 1932792698, 265811563, 677508035, 678310162, 676656201, 2011389420, 973914725,
          2011389433, 11438875116,
        ],
      },
      {
        id: 'moscow-bryansk',
        // Москва-Пассажирская-Киевская, Нара, Балабаново, Обнинское, Малоярославец, Калуга — Сергиев Скит, Воротынск, Сухиничи-Главные, Думиничи, Судимир, Берёзовский, Брянск-Орловский
        stations: [
          2687602339, 2966093424, 2438836843, 3990931494, 2441374899, 3990931493, 2444000077,
          458698707, 2445636263, 2447471271, 2447471270, 307491584,
        ],
      },
      {
        id: 'moscow-kursk',
        // Москва-Пассажирская-Курская, Подольск, Серпухов, Тула-1-Курская, Горбачёво, Чернь, Мценск, Орёл, Малоархангельск, Курск
        stations: [
          61088523, 2000351183, 676652914, 2016792703, 676679069, 7410030447, 519991106, 329663958,
          335105101, 480678283,
        ],
      },
      {
        id: 'moscow-velikie-luki',
        // Москва-Рижская, Нахабино, Волоколамск, Шаховская, Зубцов, Ржев-Балтийский, Нелидово, Западная Двина, Великие Луки
        stations: [
          146573247, 2001755276, 1994609599, 1232387707, 1838604897, 6524674898, 1161099083,
          10592603350, 4626440282,
        ],
      },
      {
        id: 'moscow-tver',
        // Москва-Пассажирская, Химки, Подсолнечная, Клин, Тверь, Лихославль
        stations: [26999673, 1994637881, 2000351187, 1994682639, 1987608520, 358162117],
      },
      {
        id: 'likhoslavl-vyazma',
        // Лихославль, Торжок, Старица, Ржев-Белорусский, Сычёвка, Вязьма-Новоторжская, Вязьма
        stations: [358162117, 10899206434, 1393478263, 683775607, 807925923, 271790186, 676656201],
        formerTrackAfter: [358162117],
      },
      {
        id: 'vyazma-tula',
        // Вязьма, Тёмкино, Износки, Мятлевская, Говардово, Пятовская, Калуга-1, Алексин, Тула-Вяземская
        stations: [
          676656201, 11579630144, 276587192, 7444628542, 916354246, 10075293015, 10075273459,
          2110491779, 305390572,
        ],
      },
      {
        id: 'smolensk-orel',
        // Смоленск-Центральный, Починок, Рославль 1, Жуковка, Брянск-Орловский, Карачев, Хотынец, Шахово, Орёл
        stations: [
          2011389433, 1604082202, 898110624, 1329784697, 307491584, 1237138881, 2022374267,
          8425211699, 329663958,
        ],
      },
      {
        id: 'bryansk-gomel',
        // Брянск-Орловский, Унеча, Клинцы, Новозыбков, Злынка, Гомель Пасажырскі
        stations: [307491584, 1839497670, 706425505, 1153156881, 2049298521, 452534425],
      },
      {
        id: 'bryansk-lgov',
        // Брянск-Орловский, Навля, Комаричи, Дмитриев-Льговский, Льгов-Киевский
        stations: [307491584, 10980332751, 1674477796, 1456056210, 10980332714],
      },
      {
        id: 'kursk-lgov',
        // Курск, Дьяконово, Льгов-Киевский
        stations: [480678283, 6463212078, 10980332714],
      },
      {
        id: 'vyazma-bryansk',
        // Вязьма-Брянская, Угра, Фаянсовая, Людиново-1, Дятьково, Фокино, Брянск-Орловский
        stations: [
          8259059811, 1213567267, 3192347215, 916431297, 3962778763, 2034401101, 307491584,
        ],
      },
      {
        id: 'smolensk-sukhinichi',
        // Смоленск-Сортировочный, Ельня, Спас-Деменск, Занозная, Барятинская, Сухиничи-Узловые
        stations: [1183570665, 11668818506, 11668798408, 915608279, 915608292, 3991044604],
        formerTrackAfter: [1183570665, 915608292],
      },
    ],
  },
};

const SHANGHAI_1937 = {
  /** Suzhou to the mouth of the Yangtze, Hangzhou Bay to the Yangtze. Degrees, WGS84. */
  bounds: { west: 120.45, east: 122.05, south: 30.5, north: 31.9 },
  /** The region is only about 150 km across, a fifth of the other chapters', so it is drawn larger. */
  mapScale: 5,
  /** About 0.13 km a pixel: the 2048 samples across the region are not stretched. */
  tileZoom: 10,
  /**
   * The delta lies a few metres above the sea and Lake Tai shows in the elevation data as dry
   * ground, so the lake is sunk by name.
   */
  landMask: { lakes: ['Tai Hu'] },
  /**
   * The elevation data is a surface model, and here most of its relief is today's buildings: the
   * delta itself is flat. Ground counts as a hill only where it stays above 30 m across nearly a
   * kilometre; the rest is drawn level (docs/research/shanghai-borders.md, on the base map).
   */
  plain: {
    belowMeters: 30,
    levelMeters: 3,
    minFeatureKm: 0.9,
    /** Shanghai east of Sheshan: no natural ground there rises above a few metres. */
    noHills: [{ west: 121.27, east: 122.05, south: 30.78, north: 31.9 }],
  },
  /**
   * Natural Earth draws the Huangpu and Suzhou Creek as one coarse line that is wrong at this
   * scale, so every waterway comes from OpenStreetMap: the ones the battle was fought along.
   * `wayName` is for a waterway OpenStreetMap has not gathered into a relation.
   */
  naturalEarthRivers: false,
  waterways: [
    { name: 'Huangpu', relation: 19289628, scaleRank: 7 },
    { name: 'Suzhou Creek', relation: 9064903, scaleRank: 9 },
    { name: 'Wenzaobang', wayName: '蕰藻浜' },
    { name: 'Grand Canal', relation: 1112801 },
  ],
  /**
   * No state border crosses this map. What is drawn is the two foreign settlements inside
   * Shanghai, each an OpenHistoricalMap relation taken whole: neither was extended after 1914, and
   * how their outlines were checked against 1937 is in docs/research/shanghai-borders.md.
   */
  borders: {
    source: 'openhistoricalmap',
    lines: [
      { id: 'international-settlement', relations: [2661237] },
      { id: 'french-concession', relations: [2661233] },
    ],
  },
  /**
   * The two trunk lines open in August 1937, each as the OpenStreetMap station nodes it runs
   * through in order; some are closed stations used only as waypoints. The Wusong branch and the
   * Suzhou–Jiaxing line have no track in OpenStreetMap and are not drawn. Recorded in
   * docs/research/shanghai-railways.md.
   */
  railways: {
    researchDocument: 'docs/research/shanghai-railways.md',
    lines: [
      {
        id: 'jinghu',
        // 上海（今上海站）, 上海西（舊眞如）, 安亭, 天福庵, 陸家浜（舊站）, 昆山, 正儀, 蘇州, 滸墅關, 望亭
        stations: [
          7161749775, 7169128140, 8453216531, 13674205765, 7794833429, 8453216530, 1709842762,
          5218876252, 1709833429, 8453216528,
        ],
      },
      {
        id: 'hu-hang',
        // 南浦站（日暉港）, 新龍華, 莘莊, 新橋, 松江北（舊松江）, 石湖蕩, 楓涇, 嘉善, 嘉興, 王店, 海寧（硤石）
        stations: [
          11204388844, 7168621492, 7168565706, 7742242697, 2120809169, 3585017047, 9660864437,
          9660857768, 8789087280, 13909275271, 9660934593,
        ],
        // The old line through Songjiang was closed in 2024 and the spur to Rihui Port earlier.
        formerTrackAfter: [11204388844, 7168621492, 7742242697, 2120809169, 3585017047],
      },
    ],
  },
};

export const MAP_CHAPTERS = {
  'minsk-1941': MINSK_1941,
  'france-1940': FRANCE_1940,
  'vyazma-1941': VYAZMA_1941,
  'shanghai-1937': SHANGHAI_1937,
};
