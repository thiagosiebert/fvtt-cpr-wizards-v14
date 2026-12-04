// scripts/utils/skill-i18n.js
// Resolves localized display names for Cyberpunk RED skills using the core
// system's flat CPR.global.itemType.skill.* localization keys while keeping
// canonical English item names intact for actor creation & updates.

const SPECIAL_SKILL_KEYS = {
  "Conceal/Reveal Object": "CPR.global.itemType.skill.concealOrRevealObject",
  "Electronics/Security Tech": "CPR.global.itemType.skill.electronicsAndSecurityTech",
  "Language (Streetslang)": "CPR.global.itemType.skill.languageStreetslang",
  "Local Expert": "CPR.global.itemType.skill.skillType.localExpert",
  "Martial Arts": "CPR.global.itemType.skill.skillType.martialArt",
  "Paint/Draw/Sculpt": "CPR.global.itemType.skill.paintOrDrawOrSculpt",
  "Photography/Film": "CPR.global.itemType.skill.photographyAndFilm",
  "Play Instrument": "CPR.global.itemType.skill.skillType.playInstrument",
  "Resist Torture/Drugs": "CPR.global.itemType.skill.resistTortureOrDrugs",
  "Science": "CPR.global.itemType.skill.skillType.science",
  "Wardrobe & Style": "CPR.global.itemType.skill.wardrobeAndStyle",
};

function toCamelCaseKey(name) {
  const words = String(name)
    .replace(/[()&/]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
  if (!words.length) return "";
  return words
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join("");
}

function tryLocalize(key) {
  const i18n = globalThis.game?.i18n;
  if (!i18n?.localize) return null;
  const val = i18n.localize(key);
  return val && val !== key ? val : null;
}

export function localizeSkillName(skillName) {
  if (!skillName || typeof skillName !== "string") return skillName;
  if (globalThis.game?.i18n?.lang === "en") return skillName;

  const specialKey = SPECIAL_SKILL_KEYS[skillName];
  if (specialKey) {
    const localized = tryLocalize(specialKey);
    if (localized) return localized;
  }

  const directKey = `CPR.global.itemType.skill.${toCamelCaseKey(skillName)}`;
  const direct = tryLocalize(directKey);
  if (direct) return direct;

  // Handle parameterized skills such as "Language (English)" or "Martial Arts (Karate)"
  const parenMatch = skillName.match(/^([^(]+?)\s*\((.+)\)$/);
  if (parenMatch) {
    const base = parenMatch[1].trim();
    const spec = parenMatch[2].trim();
    const baseLocalized = localizeSkillName(base);
    if (baseLocalized !== base) return `${baseLocalized} (${spec})`;
  }

  return skillName;
}
