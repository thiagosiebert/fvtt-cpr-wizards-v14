import { MODULE_ID } from "../constants.js";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

const PACK_GROUPS = [
  { key: "group:core", prefix: "cyberpunk-red-core.core_", labelKey: "crw.store.groups.core", fallback: "Core Rulebook" },
  { key: "group:blackChrome", prefix: "cyberpunk-red-core.black-chrome_", labelKey: "crw.store.groups.blackChrome", fallback: "Black Chrome" },
];

function classifyPack(packId) {
  for (const group of PACK_GROUPS) {
    if (packId.startsWith(group.prefix)) return group.key;
  }
  if (packId.startsWith("cyberpunk-red-core.dlc_")) return "dlc";
  return null;
}

export function isPackExcluded(packId, excluded) {
  if (excluded[packId]) return true;
  const group = classifyPack(packId);
  if (group && group !== "dlc" && excluded[group]) return true;
  return false;
}

export default class StorePackConfig extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "crw-store-pack-config",
    classes: ["crw-store-pack-config"],
    tag: "form",
    window: {
      title: "crw.store.settings.excludedPacks",
      icon: "fas fa-boxes-stacked",
      resizable: false,
    },
    position: {
      width: 450,
      height: "auto",
    },
    form: {
      handler: StorePackConfig.#onSubmit,
      closeOnSubmit: true,
    },
  };

  static PARTS = {
    form: {
      template: "modules/cyberpunk-red-wizards/templates/store-pack-config.hbs",
    },
  };

  async _prepareContext() {
    const excluded = game.settings.get(MODULE_ID, "storeExcludedPacks");

    const groups = PACK_GROUPS.map(g => {
      const loc = game.i18n.localize(g.labelKey);
      return {
        key: g.key,
        label: loc && loc !== g.labelKey ? loc : g.fallback,
        excluded: !!excluded[g.key],
      };
    });

    const dlcPacks = [];
    for (const pack of game.packs) {
      if (pack.metadata.type !== "Item") continue;
      if (classifyPack(pack.metadata.id) !== "dlc") continue;
      dlcPacks.push({
        id: pack.metadata.id,
        label: pack.metadata.label,
        excluded: !!excluded[pack.metadata.id],
      });
    }
    dlcPacks.sort((a, b) => a.label.localeCompare(b.label));

    return { groups, dlcPacks, hasDlc: dlcPacks.length > 0 };
  }

  static async #onSubmit(_event, form, _formData) {
    const excluded = {};
    for (const input of form.querySelectorAll("input[type='checkbox'][name]")) {
      if (input.checked) excluded[input.name] = true;
    }
    await game.settings.set(MODULE_ID, "storeExcludedPacks", excluded);
  }
}
