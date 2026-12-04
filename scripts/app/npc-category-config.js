import {
  getCategories, addCategory, removeCategory, reorderCategory, renameCategory,
} from "../data/npc-categories.js";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

export default class NpcCategoryConfig extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "crw-npc-category-config",
    classes: ["crw-category-config"],
    tag: "form",
    window: {
      title: "crw.npc.categories.settingName",
      icon: "fas fa-layer-group",
      resizable: false,
    },
    position: {
      width: 420,
      height: "auto",
    },
    form: {
      handler: NpcCategoryConfig.#onSubmit,
      closeOnSubmit: true,
    },
    actions: {
      moveUp: NpcCategoryConfig.#onMove,
      moveDown: NpcCategoryConfig.#onMove,
      remove: NpcCategoryConfig.#onRemove,
      add: NpcCategoryConfig.#onAdd,
    },
  };

  static PARTS = {
    form: {
      template: "modules/cyberpunk-red-wizards/templates/npc-category-config.hbs",
    },
  };

  async _prepareContext() {
    const categories = getCategories();
    return {
      categories: categories.map((name, i) => ({
        name,
        isFirst: i === 0,
        isLast: i === categories.length - 1,
      })),
    };
  }

  static async #onMove(_event, target) {
    const row = target.closest(".crw-category-row");
    if (!row) return;
    const dir = target.dataset.action === "moveUp" ? "up" : "down";
    await this.#applyPendingRenames();
    const name = row.querySelector("[name='rename']").value.trim();
    await reorderCategory(name, dir);
    this.render({ force: true });
  }

  static async #onRemove(_event, target) {
    const row = target.closest(".crw-category-row");
    if (!row) return;
    await this.#applyPendingRenames();
    const name = row.querySelector("[name='rename']").value.trim();
    await removeCategory(name);
    this.render({ force: true });
  }

  static async #onAdd() {
    const input = this.element?.querySelector("[name='newCategory']");
    if (!input) return;
    await this.#applyPendingRenames();
    try {
      await addCategory(input.value);
      this.render({ force: true });
    } catch (err) {
      ui.notifications.warn(err.message);
    }
  }

  // Commit any rename inputs whose value differs from the category they
  // represent (data-name holds the original). Runs before every action and on
  // submit, so there is exactly one rename mechanism and no mid-gesture
  // re-render that could swallow a click.
  async #applyPendingRenames() {
    const rows = this.element?.querySelectorAll(".crw-category-row") ?? [];
    for (const row of rows) {
      const input = row.querySelector("[name='rename']");
      const oldName = row.dataset.name;
      const newName = input.value.trim();
      if (!newName || newName === oldName) continue;
      try {
        await renameCategory(oldName, newName);
        row.dataset.name = newName;
      } catch (err) {
        ui.notifications.warn(err.message);
        input.value = oldName;
      }
    }
  }

  static async #onSubmit(_event, _form, _formData) {
    await this.#applyPendingRenames();
  }
}
