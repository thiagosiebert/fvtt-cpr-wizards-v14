// scripts/utils/compendium.js
// Generic CPR compendium lookups by item name, with bilingual EN <-> pt-BR
// resolution so English template references seamlessly resolve against
// localized Brazilian Portuguese cyberpunk-red-core compendia (and vice versa).

const MODULE_PATH = "modules/cyberpunk-red-wizards";

let enToPtMap = null;
let ptToEnMap = null;
let mapLoadPromise = null;

export async function preloadCompendiumMap() {
  if (enToPtMap) return enToPtMap;
  if (!mapLoadPromise) {
    mapLoadPromise = (async () => {
      try {
        if (typeof fetch !== "function") {
          enToPtMap = {};
          ptToEnMap = {};
          return enToPtMap;
        }
        const resp = await fetch(`${MODULE_PATH}/data/pt-br-compendium-map.json`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        enToPtMap = data ?? {};
        ptToEnMap = {};
        for (const [en, pt] of Object.entries(enToPtMap)) {
          if (!ptToEnMap[pt]) ptToEnMap[pt] = en;
        }
      } catch (err) {
        console.warn("CRW | Failed to load pt-BR compendium map:", err);
        enToPtMap = {};
        ptToEnMap = {};
      }
      return enToPtMap;
    })();
  }
  return mapLoadPromise;
}

export function localizeCompendiumName(name) {
  if (!name || typeof name !== "string") return name;
  if (globalThis.game?.i18n?.lang !== "pt-BR") return name;
  return enToPtMap?.[name] ?? name;
}

export async function fetchCompendiumItem(packName, itemName) {
  const pack = game.packs.get(`cyberpunk-red-core.${packName}`);
  if (!pack) {
    console.warn(`Pack not found: cyberpunk-red-core.${packName}`);
    return null;
  }
  const index = await pack.getIndex();

  // 1. Exact match
  let entry = index.find(e => e.name === itemName);

  // 2. Bilingual EN <-> pt-BR mapped match
  if (!entry) {
    await preloadCompendiumMap();
    const candidates = [];
    const mappedPt = enToPtMap?.[itemName];
    if (mappedPt) candidates.push(mappedPt);
    const mappedEn = ptToEnMap?.[itemName];
    if (mappedEn) candidates.push(mappedEn);

    for (const candidate of candidates) {
      entry = index.find(e => e.name === candidate);
      if (entry) break;
    }

    // 3. Case-insensitive fallback across original and mapped names
    if (!entry) {
      const lowerSet = new Set([itemName, ...candidates].map(n => n.toLowerCase()));
      entry = index.find(e => typeof e.name === "string" && lowerSet.has(e.name.toLowerCase()));
    }
  }

  if (!entry) {
    console.warn(`Item "${itemName}" not found in pack ${packName}`);
    return null;
  }
  return pack.getDocument(entry._id);
}

export async function fetchCompendiumItems(packName) {
  const pack = game.packs.get(`cyberpunk-red-core.${packName}`);
  if (!pack) {
    console.warn(`Pack not found: cyberpunk-red-core.${packName}`);
    return [];
  }
  return pack.getDocuments();
}
