import { HistoricalRailway } from '../../../core/history/scenario';

/**
 * Main railways open in October 1941. Which lines these are, when each opened and on what
 * evidence, and how today's course was traced, is recorded in docs/research/vyazma-railways.md.
 * The `id` is the id of the line in public/map/vyazma-1941/railways.json.
 */
const railway = (
  id: string,
  name: string,
  englishName: string,
  openedBy: number,
): HistoricalRailway => ({
  id,
  name: { 'zh-TW': name, en: englishName },
  openedBy,
  sourceIds: [`wiki-ru-rail-${id}`],
});

export const VYAZMA_RAILWAYS: readonly HistoricalRailway[] = [
  railway(
    'moscow-smolensk-orsha',
    '莫斯科—維亞濟馬—斯摩稜斯克—奧爾沙鐵路（莫斯科—布列斯特線）',
    'Moscow–Vyazma–Smolensk–Orsha railway (Moscow–Brest line)',
    1871,
  ),
  railway(
    'moscow-bryansk',
    '莫斯科—小雅羅斯拉韋茨—卡盧加—蘇希尼奇—布良斯克鐵路',
    'Moscow–Maloyaroslavets–Kaluga–Sukhinichi–Bryansk railway',
    1899,
  ),
  railway(
    'moscow-kursk',
    '莫斯科—圖拉—姆岑斯克—奧廖爾—庫爾斯克鐵路',
    'Moscow–Tula–Mtsensk–Oryol–Kursk railway',
    1868,
  ),
  railway(
    'moscow-velikie-luki',
    '莫斯科—沃洛科拉姆斯克—勒熱夫—大盧基鐵路（莫斯科—溫道線）',
    'Moscow–Volokolamsk–Rzhev–Velikiye Luki railway (Moscow–Windau line)',
    1901,
  ),
  railway(
    'moscow-tver',
    '莫斯科—克林—加里寧—利霍斯拉夫爾鐵路（莫斯科—列寧格勒線）',
    'Moscow–Klin–Kalinin–Likhoslavl railway (Moscow–Leningrad line)',
    1851,
  ),
  railway(
    'likhoslavl-vyazma',
    '利霍斯拉夫爾—托爾若克—勒熱夫—瑟喬夫卡—維亞濟馬鐵路',
    'Likhoslavl–Torzhok–Rzhev–Sychyovka–Vyazma railway',
    1888,
  ),
  railway(
    'vyazma-tula',
    '維亞濟馬—卡盧加—阿列克辛—圖拉鐵路',
    'Vyazma–Kaluga–Aleksin–Tula railway',
    1874,
  ),
  railway(
    'smolensk-orel',
    '斯摩稜斯克—羅斯拉夫爾—布良斯克—奧廖爾鐵路',
    'Smolensk–Roslavl–Bryansk–Oryol railway',
    1868,
  ),
  railway('bryansk-gomel', '布良斯克—烏涅恰—戈梅利鐵路', 'Bryansk–Unecha–Gomel railway', 1887),
  railway('bryansk-lgov', '布良斯克—納夫利亞—利戈夫鐵路', 'Bryansk–Navlya–Lgov railway', 1897),
  railway('kursk-lgov', '庫爾斯克—利戈夫鐵路', 'Kursk–Lgov railway', 1868),
  railway(
    'vyazma-bryansk',
    '維亞濟馬—基洛夫—柳季諾沃—布良斯克鐵路',
    'Vyazma–Kirov–Lyudinovo–Bryansk railway',
    1931,
  ),
  railway(
    'smolensk-sukhinichi',
    '斯摩稜斯克—葉利尼亞—斯帕斯—傑緬斯克—蘇希尼奇鐵路',
    'Smolensk–Yelnya–Spas-Demensk–Sukhinichi railway',
    1899,
  ),
];
