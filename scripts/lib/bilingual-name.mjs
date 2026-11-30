// Форматирование двуязычного названия для компендиумов: «перевод / оригинал».
//
// Позволяет искать сущности в компендиумах (включая PF2e Compendium Browser, который
// фильтрует индекс строго по полю `name`) одновременно по русскому и английскому
// названиям. Без Node-импортов: файл исполняет и Foundry (scripts/init.js), и тесты.

/**
 * Возвращает «перевод / оригинал» для переведённого имени или исходный перевод без дубля.
 *
 * - Если перевода нет (не строка) — `undefined`, чтобы Babele оставил оригинал нетронутым.
 * - Если оригинала нет, перевод пуст, совпадает с оригиналом без учёта регистра или уже
 *   оканчивается на ` / <оригинал>` — возвращает перевод как есть (идемпотентно, без
 *   дублей вида «Aakriti / Aakriti»).
 */
export function formatBilingualName(original, translation) {
  if (typeof translation !== "string") return undefined;
  if (typeof original !== "string") return translation;
  const translated = translation.trim();
  const source = original.trim();
  if (!translated || !source) return translation;
  const translatedLower = translated.toLowerCase();
  const sourceLower = source.toLowerCase();
  if (translatedLower === sourceLower) return translation;
  if (translatedLower.endsWith(` / ${sourceLower}`)) return translation;
  return `${translated} / ${source}`;
}
