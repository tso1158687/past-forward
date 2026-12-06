import { MilitaryUnit } from '../../../core/history/scenario';

/**
 * No Chinese unit is shown. The sources read name a Chinese unit by number or commander together
 * with a place and a date at most once each: the China Handbook has General Sung Hsi-lien's
 * troops at Fuchinshan until it was evacuated on 11 September, and the US consul's telegram has
 * the Kwangsi troops under Li Tsung-jen withdrawing from the Dabie Mountains; neither gives a
 * second dated place. The Japanese records name Chinese commanders (Tang Enbo, Hu Zongnan, Sun
 * Lianzhong) only as the opposing force's estimated strength, with no day-by-day place. The search
 * and what it found are in docs/research/wuhan-unit-positions.md.
 */
export const CHINESE_UNITS: readonly MilitaryUnit[] = [];
