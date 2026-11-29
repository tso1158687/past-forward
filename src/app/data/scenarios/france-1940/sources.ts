import { HistoricalSource } from '../../../core/history/historical-event';

/**
 * Every source the chapter refers to. What each was used for, and which passages were checked, is
 * recorded in the france-*.md documents of docs/research/.
 */
export const FRANCE_SOURCES: readonly HistoricalSource[] = [
  {
    id: 'halder',
    citation:
      'Franz Halder, The Halder War Journal (U.S. Army translation), vol. IV, daily entries for May–June 1940.',
    kind: 'primary',
    url: 'https://archive.org/details/HalderWarJournal',
  },
  {
    id: 'ellis',
    citation:
      'L. F. Ellis, The War in France and Flanders 1939–1940 (History of the Second World War, United Kingdom Military Series), London: HMSO, 1953; with its maps and its supplement on the German campaign.',
    kind: 'official-history',
    url: 'https://ibiblio.org/hyperwar/UN/UK/UK-NWE-Flanders/index.html',
  },
  {
    id: 'doorman',
    citation:
      'P. L. G. Doorman, Military Operations in the Netherlands from 10th–17th May, 1940, based upon material in the possession of the Netherlands Department of War in London, 1944.',
    kind: 'official-history',
    url: 'https://www.ibiblio.org/hyperwar/UN/Netherlands/Ops-1940/index.html',
  },
  {
    id: 'belgium-account',
    citation:
      'Belgian Ministry of Foreign Affairs, Belgium: The Official Account of What Happened 1939–1940, London, 1941.',
    kind: 'official-history',
    url: 'https://www.ibiblio.org/hyperwar/UN/Belgium/Belgium_1939-40/index.html',
  },
  {
    id: 'ramsay',
    citation:
      'B. H. Ramsay, despatch on the evacuation of the Allied armies from Dunkirk and neighbouring beaches, Supplement to The London Gazette, no. 38017, 17 July 1947, pp. 3295–3318.',
    kind: 'primary',
    url: 'https://www.ibiblio.org/hyperwar/UN/UK/LondonGazette/38017.pdf',
  },
  {
    id: 'usma-atlas',
    citation:
      'United States Military Academy, Department of History, World War II: Europe and the Mediterranean, maps 11–13, “Campaign in the West, 1940”.',
    kind: 'scholarly',
    url: 'https://commons.wikimedia.org/wiki/File:16May-21May_Battle_of_Belgium.PNG',
  },
  {
    id: 'war-over-holland',
    citation:
      'War over Holland (waroverholland.nl), “May 1940: the Dutch struggle”, pages on 13 and 14 May and on the capitulation of 15 May.',
    kind: 'secondary',
    url: 'https://www.waroverholland.nl/',
  },
  {
    id: 'warhistory-meuse',
    citation:
      'War History (warhistory.org), “Sedan – 13 May: The Germans Cross the Meuse” and “Sickle Cut through France III”, excerpts retold from published books.',
    kind: 'secondary',
    url: 'https://warhistory.org/2015/11/26/sedan-13-may-the-germans-cross-the-meuse/',
  },
  {
    id: 'wiki-hannut',
    citation: 'Wikipedia, “Battle of Hannut” and “Battle of Gembloux (1940)”.',
    kind: 'reference',
    url: 'https://en.wikipedia.org/wiki/Battle_of_Hannut',
  },
  {
    id: 'wiki-sedan',
    citation: 'Wikipedia, “Battle of Sedan (1940)”.',
    kind: 'reference',
    url: 'https://en.wikipedia.org/wiki/Battle_of_Sedan_(1940)',
  },
  {
    id: 'wiki-dinant',
    citation: 'Wikipédia, « Bataille de Dinant (1940) ».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Bataille_de_Dinant_(1940)',
  },
  {
    id: 'wiki-montcornet',
    citation: 'Wikipedia, “Battle of Montcornet”.',
    kind: 'reference',
    url: 'https://en.wikipedia.org/wiki/Battle_of_Montcornet',
  },
  {
    id: 'wiki-lille',
    citation: 'Wikipedia, “Siege of Lille (1940)”.',
    kind: 'reference',
    url: 'https://en.wikipedia.org/wiki/Siege_of_Lille_(1940)',
  },
  {
    id: 'wiki-fr-paris-lille',
    citation: 'Wikipedia (fr), «Ligne de Paris-Nord à Lille».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Paris-Nord_%C3%A0_Lille',
  },
  {
    id: 'wiki-fr-paris-lille-paris-brussels',
    citation: 'Wikipedia (fr), «Ligne de Paris-Nord à Lille».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Paris-Nord_%C3%A0_Lille',
  },
  {
    id: 'wiki-fr-creil-jeumont',
    citation: 'Wikipedia (fr), «Ligne de Creil à Jeumont».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Creil_%C3%A0_Jeumont',
  },
  {
    id: 'wiki-fr-ligne-130a',
    citation: 'Wikipedia (fr), «Ligne 130A (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_130A_(Infrabel)',
  },
  {
    id: 'wiki-fr-ligne-124',
    citation: 'Wikipedia (fr), «Ligne 124 (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_124_(Infrabel)',
  },
  {
    id: 'wiki-fr-longueau-boulogne',
    citation: 'Wikipedia (fr), «Ligne de Longueau à Boulogne-Ville».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Longueau_%C3%A0_Boulogne-Ville',
  },
  {
    id: 'wiki-fr-boulogne-calais',
    citation: 'Wikipedia (fr), «Ligne de Boulogne-Ville à Calais-Maritime».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Boulogne-Ville_%C3%A0_Calais-Maritime',
  },
  {
    id: 'wiki-fr-coudekerque-fontinettes',
    citation: 'Wikipedia (fr), «Ligne de Coudekerque-Branche aux Fontinettes».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Coudekerque-Branche_aux_Fontinettes',
  },
  {
    id: 'wiki-fr-lille-fontinettes',
    citation: 'Wikipedia (fr), «Ligne de Lille aux Fontinettes».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Lille_aux_Fontinettes',
  },
  {
    id: 'wiki-fr-boulogne-calais-lille-calais',
    citation: 'Wikipedia (fr), «Ligne de Boulogne-Ville à Calais-Maritime».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Boulogne-Ville_%C3%A0_Calais-Maritime',
  },
  {
    id: 'wiki-fr-ligne-25',
    citation: 'Wikipedia (fr), «Ligne 25 (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_25_(Infrabel)',
  },
  {
    id: 'wiki-nl-spoorlijn-12',
    citation: 'Wikipedia (nl), «Spoorlijn 12 Antwerpen - Lage Zwaluwe».',
    kind: 'reference',
    url: 'https://nl.wikipedia.org/wiki/Spoorlijn_12_Antwerpen_-_Lage_Zwaluwe',
  },
  {
    id: 'wiki-nl-breda-rotterdam',
    citation: 'Wikipedia (nl), «Spoorlijn Breda - Rotterdam».',
    kind: 'reference',
    url: 'https://nl.wikipedia.org/wiki/Spoorlijn_Breda_-_Rotterdam',
  },
  {
    id: 'wiki-nl-oude-lijn',
    citation: 'Wikipedia (nl), «Spoorlijn Amsterdam - Rotterdam».',
    kind: 'reference',
    url: 'https://nl.wikipedia.org/wiki/Spoorlijn_Amsterdam_-_Rotterdam',
  },
  {
    id: 'wiki-fr-ligne-36',
    citation: 'Wikipedia (fr), «Ligne 36 (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_36_(Infrabel)',
  },
  {
    id: 'wiki-fr-ligne-37',
    citation: 'Wikipedia (fr), «Ligne 37 (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_37_(Infrabel)',
  },
  {
    id: 'wiki-de-koeln-aachen',
    citation: 'Wikipedia (de), «Schnellfahrstrecke Köln–Aachen».',
    kind: 'reference',
    url: 'https://de.wikipedia.org/wiki/Schnellfahrstrecke_K%C3%B6ln%E2%80%93Aachen',
  },
  {
    id: 'wiki-de-rheinische-eisenbahn',
    citation: 'Wikipedia (de), «Rheinische Eisenbahn-Gesellschaft».',
    kind: 'reference',
    url: 'https://de.wikipedia.org/wiki/Rheinische_Eisenbahn-Gesellschaft',
  },
  {
    id: 'wiki-fr-ligne-161',
    citation: 'Wikipedia (fr), «Ligne 161 (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_161_(Infrabel)',
  },
  {
    id: 'wiki-fr-ligne-162',
    citation: 'Wikipedia (fr), «Ligne 162 (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_162_(Infrabel)',
  },
  {
    id: 'wiki-fr-paris-strasbourg',
    citation: 'Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville',
  },
  {
    id: 'wiki-fr-soissons-givet',
    citation: 'Wikipedia (fr), «Ligne de Soissons à Givet».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Soissons_%C3%A0_Givet',
  },
  {
    id: 'wiki-fr-mohon-thionville',
    citation: 'Wikipedia (fr), «Ligne de Mohon à Thionville».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Mohon_%C3%A0_Thionville',
  },
  {
    id: 'wiki-fr-epernay-reims',
    citation: "Wikipedia (fr), «Ligne d'Épernay à Reims».",
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_d%27%C3%89pernay_%C3%A0_Reims',
  },
  {
    id: 'wiki-fr-paris-strasbourg-paris-nancy',
    citation: 'Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville',
  },
  {
    id: 'wiki-de-linke-rheinstrecke',
    citation: 'Wikipedia (de), «Linke Rheinstrecke».',
    kind: 'reference',
    url: 'https://de.wikipedia.org/wiki/Linke_Rheinstrecke',
  },
  {
    id: 'wiki-nl-amsterdam-elten',
    citation: 'Wikipedia (nl), «Spoorlijn Amsterdam - Elten».',
    kind: 'reference',
    url: 'https://nl.wikipedia.org/wiki/Spoorlijn_Amsterdam_-_Elten',
  },
  {
    id: 'wiki-fr-ligne-50',
    citation: 'Wikipedia (fr), «Ligne 50 (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_50_(Infrabel)',
  },
  {
    id: 'wiki-fr-ligne-50a',
    citation: 'Wikipedia (fr), «Ligne 50A (Infrabel)».',
    kind: 'reference',
    url: 'https://fr.wikipedia.org/wiki/Ligne_50A_(Infrabel)',
  },
];
