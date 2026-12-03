const { Plugin, Setting, Notice } = require("obsidian");

module.exports = class CanvasExportAppearance extends Plugin {
  async onload() {
    const saved = await this.loadData();
    this.options = {
      hideGrid: saved?.hideGrid === true,
      color: /^#[0-9a-f]{6}$/i.test(saved?.color) ? saved.color : null,
    };
    this.documents = new Map();
    const workspace = this.app.workspace;
    const watch = (doc) => {
      if (this.documents.has(doc)) return;
      const observer = new doc.defaultView.MutationObserver((records) => {
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (node.matches?.(".modal-container")) this.extendDialog(node);
          }
        }
      });
      observer.observe(doc.body, { childList: true });
      this.documents.set(doc, observer);
    };
    watch(document);
    workspace.iterateAllLeaves((leaf) => watch(leaf.view.containerEl.ownerDocument));
    this.registerEvent(workspace.on("window-open", (_, win) => watch(win.document)));
    this.registerEvent(workspace.on("window-close", (_, win) => {
      this.documents.get(win.document)?.disconnect();
      this.documents.delete(win.document);
    }));
  }

  extendDialog(container) {
    // Match the native frame selector by its stable option values in any locale.
    const content = container.querySelector(".modal.mod-narrow .modal-content");
    const frame = content?.querySelector("select");
    if (frame?.options.length !== 2 || frame.options[0].value !== "full" ||
        frame.options[1].value !== "viewport" || content.querySelector(".canvas-export-option")) return;
    const actions = content.querySelector(".modal-button-container");
    const save = actions?.querySelector("button.mod-cta");
    const view = this.app.workspace.activeLeaf?.view;
    const wrapper = view?.canvas?.wrapperEl;
    if (!save || !wrapper || view.getViewType() !== "canvas") return;

    const options = { ...this.options };
    const row = (name) => {
      const setting = new Setting(content).setName(name);
      setting.settingEl.classList.add("canvas-export-option");
      actions.before(setting.settingEl);
      return setting;
    };
    row("Hide grid dots").addToggle((toggle) =>
      toggle.setValue(options.hideGrid).onChange((value) => { options.hideGrid = value; }));

    const background = row("Background color");
    const doc = wrapper.ownerDocument;
    const context = doc.createElement("canvas").getContext("2d");
    context.fillStyle = doc.defaultView.getComputedStyle(wrapper).backgroundColor;
    const themeColor = /^#[0-9a-f]{6}$/i.test(context.fillStyle) ? context.fillStyle : "#ffffff";
    const picker = background.controlEl.createEl("input", { type: "color" });
    picker.setAttribute("aria-label", "Export background color");
    picker.value = options.color ?? themeColor;
    background.setDesc(options.color || "Using canvas background");
    picker.addEventListener("input", () => {
      options.color = picker.value;
      background.setDesc(picker.value);
    });

    // The full export moves this same wrapper into the document body to capture tiles.
    // Both capture modes set is-screenshotting, which scopes the CSS to the PNG.
    const apply = () => {
      wrapper.toggleAttribute("data-export-hide-grid", options.hideGrid);
      wrapper.toggleAttribute("data-export-custom-background", Boolean(options.color));
      wrapper.style.setProperty("--canvas-export-picked-color", options.color || "");
      this.options = options;
      this.saveData(options).catch(() => new Notice("Could not remember the export settings."));
    };
    save.addEventListener("click", apply, { capture: true, once: true });
    container._canvasExportDetach = () => save.removeEventListener("click", apply, true);
  }

  onunload() {
    for (const [doc, observer] of this.documents || []) {
      observer.disconnect();
      for (const container of doc.querySelectorAll(".modal-container")) {
        container._canvasExportDetach?.();
        delete container._canvasExportDetach;
      }
      for (const row of doc.querySelectorAll(".canvas-export-option")) row.remove();
      for (const wrapper of doc.querySelectorAll(".canvas-wrapper")) {
        wrapper.removeAttribute("data-export-hide-grid");
        wrapper.removeAttribute("data-export-custom-background");
        wrapper.style.removeProperty("--canvas-export-picked-color");
      }
    }
  }
};
