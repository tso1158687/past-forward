import { HistoricalSource } from '../../../core/history/historical-event';

/** Every source the chapter refers to. */
export const NORMANDY_SOURCES: readonly HistoricalSource[] = [
  {
    id: 'harrison-cca',
    citation:
      'Gordon A. Harrison, Cross-Channel Attack (United States Army in World War II: The European Theater of Operations). Washington: Office of the Chief of Military History, Department of the Army, 1951. Chapters VIII to X, read in the HyperWar transcription.',
    kind: 'official-history',
    url: 'https://www.ibiblio.org/hyperwar/USA/USA-E-XChannel/index.html',
  },
  {
    id: 'afa-omaha',
    citation:
      'Historical Division, War Department, Omaha Beachhead (6 June–13 June 1944) (American Forces in Action Series). Washington, published 1946. Read in the HyperWar transcription.',
    kind: 'official-history',
    url: 'https://www.ibiblio.org/hyperwar/USA/USA-A-Omaha/index.html',
  },
  {
    id: 'afa-utah',
    citation:
      'Historical Division, Department of the Army, Utah Beach to Cherbourg (6 June–27 June 1944) (American Forces in Action Series). Washington; foreword dated 1 October 1947. Read in the HyperWar transcription.',
    kind: 'official-history',
    url: 'https://www.ibiblio.org/hyperwar/USA/USA-A-Utah/index.html',
  },
  {
    id: 'ellis-victory',
    citation:
      'L. F. Ellis, Victory in the West, Volume I: The Battle of Normandy (History of the Second World War, United Kingdom Military Series). London: Her Majesty’s Stationery Office, 1962. Chapters VIII to XIII, read in the text of a scan held by the Internet Archive; the text has recognition errors.',
    kind: 'official-history',
    url: 'https://archive.org/details/victory-west-vol-1',
  },
  {
    id: 'stacey-victory',
    citation:
      'C. P. Stacey, The Victory Campaign: The Operations in North-West Europe, 1944–1945 (Official History of the Canadian Army in the Second World War, Volume III). Ottawa: Queen’s Printer; read in the HyperWar transcription of the 1966 printing, chapters V and VI.',
    kind: 'official-history',
    url: 'https://www.ibiblio.org/hyperwar/UN/Canada/CA/Victory/index.html',
  },
  {
    id: 'pogue-supreme',
    citation:
      'Forrest C. Pogue, The Supreme Command (United States Army in World War II: The European Theater of Operations). Washington: Office of the Chief of Military History, Department of the Army, 1954. Chapters IX and X, read in the HyperWar transcription.',
    kind: 'official-history',
    url: 'https://www.ibiblio.org/hyperwar/USA/USA-E-Supreme/index.html',
  },
  {
    id: 'shaef-report',
    citation:
      'Report by the Supreme Commander to the Combined Chiefs of Staff on the Operations in Europe of the Allied Expeditionary Force, 6 June 1944 to 8 May 1945. Washington: Government Printing Office, 1946. General Eisenhower’s report, written after the events; read in the HyperWar transcription.',
    kind: 'primary',
    url: 'https://www.ibiblio.org/hyperwar/USA/SCAEF-Report/index.html',
  },
  {
    id: 'montgomery-despatch',
    citation:
      'Field Marshal the Viscount Montgomery of Alamein, “Operations in North-West Europe from 6th June, 1944, to 5th May, 1945”, Supplement to The London Gazette, no. 37711, September 1946. The commander’s despatch, written after the events; read in the HyperWar transcription.',
    kind: 'primary',
    url: 'https://www.ibiblio.org/hyperwar/UN/UK/LondonGazette/37711.html',
  },
  {
    id: '12ag-situation-maps',
    citation:
      'Headquarters Twelfth Army Group, Engineer Section, situation maps for 2400 hours, 6 to 30 June 1944 (titled HQ FUSAG in June), 25 sheets. Library of Congress, Geography and Map Division; read from the copies on Wikimedia Commons (the link is the first sheet). The German formations on them are what Allied intelligence believed that night.',
    kind: 'primary',
    url: 'https://commons.wikimedia.org/wiki/File:(June_6,_1944),_HQ_Twelfth_Army_Group_situation_map._LOC_2004629028.jpg',
  },
  {
    id: 'fms-b839',
    citation:
      'Friedrich Freiherr von der Heydte, A German Parachute Regiment in Normandy, Foreign Military Studies MS # B-839. Historical Division, United States Army, Europe; English translation issued 1954. Written from memory after the war by the commander of the 6th Parachute Regiment; read in the text of a scan held by the Internet Archive.',
    kind: 'memoir',
    url: 'https://archive.org/details/fjr-6-vd-h',
  },
  {
    id: 'skl-ktb-58',
    citation:
      'War Diary, German Naval Staff, Operations Division, Part A, Volume 58, June 1944. English translation, Office of Naval Intelligence, Washington, 1948. What it says of the fighting on land is what the naval staff was told; read in the text of a scan held by the Internet Archive.',
    kind: 'primary',
    url: 'https://archive.org/details/wardiarygermann581944germ',
  },
  {
    id: 'wiki-fr-mantes-cherbourg-line',
    citation:
      'Wikipédia en français, « Ligne de Mantes-la-Jolie à Cherbourg »; read December 2026 for the opening of the line from Lisieux to Cherbourg.',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Mantes-la-Jolie_à_Cherbourg',
  },
  {
    id: 'wiki-fr-lison-lamballe-line',
    citation:
      'Wikipédia en français, « Ligne de Lison à Lamballe »; read December 2026 for the opening of the line from Lison through Saint-Lô and Coutances.',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Lison_à_Lamballe',
  },
  {
    id: 'wiki-fr-paris-granville-line',
    citation:
      'Wikipédia en français, « Ligne de Paris à Granville »; read December 2026 for the opening of the line from Argentan through Flers and Vire to Granville.',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Paris_à_Granville',
  },
  {
    id: 'wiki-fr-le-mans-mezidon-line',
    citation:
      'Wikipédia en français, « Ligne du Mans à Mézidon »; read December 2026 for the opening of the line from Argentan to Mézidon.',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_du_Mans_à_Mézidon',
  },
  {
    id: 'wiki-fr-lisieux-trouville-line',
    citation:
      'Wikipédia en français, « Ligne de Lisieux à Trouville - Deauville »; read December 2026 for the opening of the line from Lisieux to Trouville-Deauville.',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Lisieux_à_Trouville_-_Deauville',
  },
  {
    id: 'wiki-fr-mezidon-trouville-line',
    citation:
      'Wikipédia en français, « Ligne de Mézidon à Trouville - Deauville »; read December 2026 for the opening of the line from Dives to Trouville-Deauville.',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Mézidon_à_Trouville_-_Deauville',
  },
];
