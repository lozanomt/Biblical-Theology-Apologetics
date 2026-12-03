const { Plugin, MarkdownView, Notice } = require("obsidian");
const { ViewPlugin } = require("@codemirror/view");

const marker = /^%%table-sizing (\{.*\})%%\s*$/;
const divider = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;
const prefix = line => (line.match(/^(?:[ \t]*>[ \t]?)*[ \t]*/) || [""])[0];
const bare = line => line.slice(prefix(line).length);

function locate(text, line) {
  const lines = text.split("\n");
  const isHeader = i => i >= 0 && i + 1 < lines.length &&
    bare(lines[i]).includes("|") && divider.test(bare(lines[i + 1]));
  let start = Math.min(line, lines.length - 1);
  while (start >= 0 && !isHeader(start)) {
    if (!bare(lines[start]).includes("|")) return null;
    start--;
  }
  if (start < 0) return null;
  let end = start + 1;
  while (end + 1 < lines.length && bare(lines[end + 1]).includes("|") &&
         !isHeader(end + 1)) end++;
  let meta = end + 1;
  while (meta < lines.length && !bare(lines[meta]).trim()) meta++;
  let anchor = end;
  if (meta < lines.length && /^\^[\w-]+\s*$/.test(bare(lines[meta]))) {
    anchor = meta++;
    while (meta < lines.length && !bare(lines[meta]).trim()) meta++;
  }
  const match = meta < lines.length && bare(lines[meta]).match(marker);
  let sizes = {};
  if (match) {
    try { sizes = JSON.parse(match[1]); } catch { return null; }
  }
  return { start, end, anchor, meta: match ? meta : null, lines, sizes,
    body: lines.slice(start, end + 1).join("\n") };
}

function dimension(el, axis, value) {
  const column = axis === "width";
  const prop = column ? "--ts-width" : "--ts-height";
  el.classList.toggle(column ? "ts-sized-column" : "ts-sized-row", !!value);
  if (value) el.style.setProperty(prop, value + "px");
  else el.style.removeProperty(prop);
}

function paint(table, sizes) {
  for (const row of table.rows) {
    dimension(row, "height", sizes.height?.[row.rowIndex]);
    for (const cell of row.cells)
      dimension(cell, "width", sizes.width?.[cell.cellIndex]);
  }
}

// Canvas text cards may render without a Markdown postprocessor section.
function cardTableLine(table, card, text) {
  const tables = [...card.querySelectorAll("table")].filter(t =>
    !t.closest(".internal-embed") && !t.parentElement.closest("table"));
  let remaining = tables.indexOf(table);
  if (remaining < 0) return -1;
  const lines = text.split("\n");
  let fence;
  for (let i = 0; i + 1 < lines.length; i++) {
    const line = bare(lines[i]);
    const run = line.match(/^(`{3,}|~{3,})/);
    if (run) {
      if (!fence) fence = run[1];
      else if (run[1].startsWith(fence) && !line.slice(run[1].length).trim()) fence = null;
      continue;
    }
    if (fence || !line.includes("|") || !divider.test(bare(lines[i + 1]))) continue;
    if (remaining-- === 0) return i;
    i++;
  }
  return -1;
}

function applyChange(text, change) {
  const lines = text.split("\n");
  const old = lines[change.line];
  lines[change.line] = old.slice(0, change.ch) + change.insert + old.slice(change.last);
  return lines.join("\n");
}

module.exports = class TableSizing extends Plugin {
  onload() {
    this.locations = new WeakMap();
    this.cards = new WeakMap();
    const plugin = this;
    this.registerEditorExtension(ViewPlugin.fromClass(class {
      constructor(view) { this.view = view; this.refresh(); }
      update(update) {
        if (update.docChanged || update.viewportChanged || update.geometryChanged) this.refresh();
      }
      refresh() {
        if (this.frame) return;
        this.frame = this.view.dom.ownerDocument.defaultView.requestAnimationFrame(() => {
          this.frame = 0;
          const doc = this.view.state.doc;
          let text;
          for (const table of this.view.contentDOM.querySelectorAll(".cm-table-widget table")) {
            const card = table.closest(".canvas-node");
            if ((!card && table.closest(".internal-embed")) || table.closest(".cm-content") !== this.view.contentDOM) continue;
            const line = () => {
              const pos = this.view.posAtDOM(table.closest(".cm-table-widget"));
              return this.view.state.doc.lineAt(pos).number - 1;
            };
            const view = plugin.app.workspace.getLeavesOfType("markdown")
              .map(leaf => leaf.view).find(v => v.editor?.cm === this.view);
            if (card && !view?.file) {
              plugin.locations.set(table, { cm: this.view, line });
            } else if (view?.file) {
              plugin.locations.set(table, { path: view.file.path, line, editor: view.editor });
            } else continue;
            text ??= doc.toString();
            const info = locate(text, line());
            if (info) paint(table, info.sizes);
          }
        });
      }
      destroy() { this.view.dom.ownerDocument.defaultView.cancelAnimationFrame(this.frame); }
    }));
    this.registerMarkdownPostProcessor((el, ctx) => {
      for (const table of el.querySelectorAll("table")) {
        if (table.closest(".internal-embed") && !el.closest(".internal-embed")) continue;
        const section = ctx.getSectionInfo(table);
        if (!section) continue;
        const info = locate(section.text, section.lineStart);
        if (!info) continue;
        this.locations.set(table, { path: ctx.sourcePath, line: () =>
          ctx.getSectionInfo(table)?.lineStart ?? section.lineStart });
        paint(table, info.sizes);
      }
    });
    const bind = doc => {
      this.registerDomEvent(doc, "pointermove", e => this.hover(e), true);
      this.registerDomEvent(doc.defaultView, "pointerdown", e => this.begin(e), true);
      const sync = table => {
        if (!table.closest(".canvas-node")) return;
        const loc = this.cardLocation(table);
        if (!loc) return;
        const info = locate(loc.node.getData().text, loc.line());
        if (info) paint(table, info.sizes);
      };
      const observer = new doc.defaultView.MutationObserver(changes => {
        for (const change of changes) for (const el of change.addedNodes) {
          if (el.nodeType !== 1) continue;
          if (el.matches("table")) sync(el);
          else for (const table of el.querySelectorAll("table")) sync(table);
        }
      });
      observer.observe(doc.body, { childList: true, subtree: true });
      this.register(() => observer.disconnect());
      this.app.workspace.onLayoutReady(() => doc.querySelectorAll(".canvas-node table").forEach(sync));
      this.registerDomEvent(doc, "pointerout", e => {
        if (this.edge && !this.edge.cell.contains(e.relatedTarget)) this.clearEdge();
      }, true);
    };
    bind(document);
    this.app.workspace.iterateAllLeaves(leaf => {
      const doc = leaf.view.containerEl.ownerDocument;
      if (doc !== document && !this.boundDocs?.has(doc)) {
        (this.boundDocs ??= new WeakSet()).add(doc); bind(doc);
      }
    });
    this.registerEvent(this.app.workspace.on("window-open", (_, win) => bind(win.document)));
  }

  clearEdge() {
    this.edge?.cell.classList.remove("ts-column-edge", "ts-row-edge");
    this.edge = null;
  }

  cardLocation(table) {
    const card = table.closest(".canvas-node");
    if (!card || table.closest(".internal-embed, .cm-table-widget")) return null;
    let entry = this.cards.get(card);
    if (!entry) {
      for (const leaf of this.app.workspace.getLeavesOfType("canvas")) {
        const canvas = leaf.view.canvas;
        if (!canvas || !leaf.view.containerEl.contains(card)) continue;
        const node = [...canvas.nodes.values()].find(n => n.nodeEl === card);
        if (!node || node.getData().type !== "text") return null;
        entry = { canvas, node };
        this.cards.set(card, entry);
        break;
      }
    }
    if (!entry || entry.canvas.readonly) return null;
    const line = () => cardTableLine(table, card, entry.node.getData().text);
    return line() < 0 ? null : { ...entry, line };
  }

  hover(e) {
    if (this.cancelDrag) return;
    let cell = e.target.closest?.("td, th");
    // A Canvas interaction overlay can receive the event instead of the cell.
    const card = !cell && e.target.closest?.(".canvas-node");
    if (card) {
      cell = [...card.querySelectorAll("th, td")].find(el => {
        const r = el.getBoundingClientRect();
        return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      });
    }
    const table = cell?.closest("table");
    const rect = cell?.getBoundingClientRect();
    let axis = rect && (Math.abs(rect.right - e.clientX) <= 6 ? "width" :
      Math.abs(rect.bottom - e.clientY) <= 6 ? "height" : null);
    if (!axis && rect && cell.cellIndex > 0 && Math.abs(rect.left - e.clientX) <= 6) {
      cell = cell.previousElementSibling;
      axis = "width";
    } else if (!axis && rect && cell.parentElement.rowIndex > 0 && Math.abs(rect.top - e.clientY) <= 6) {
      cell = table.rows[cell.parentElement.rowIndex - 1].cells[cell.cellIndex];
      if (cell) axis = "height";
    }
    if (cell === this.edge?.cell && axis === this.edge?.axis) return;
    this.clearEdge();
    if (!axis) return;
    const location = this.cardLocation(table) ?? this.locations.get(table);
    if (!location || location.path?.endsWith(".canvas")) return;
    cell.classList.add(axis === "width" ? "ts-column-edge" : "ts-row-edge");
    this.edge = { cell, table, axis, location };
  }

  begin(e) {
    if (e.button !== 0 || !e.isPrimary || this.cancelDrag) return;
    this.hover(e);
    if (!this.edge) return;
    const { cell, table, axis, location } = this.edge;
    const originLine = location.line();
    const row = cell.parentElement;
    const column = axis === "width";
    const index = column ? cell.cellIndex : row.rowIndex;
    const target = column ? cell : row;
    const base = target.getBoundingClientRect()[axis];
    const scale = base / (column ? target.offsetWidth : target.offsetHeight) || 1;
    const coordinate = column ? "clientX" : "clientY";
    const win = cell.ownerDocument.defaultView;
    const file = location.path && this.app.vault.getAbstractFileByPath(location.path);
    if (!file && !location.node && !location.cm) return;
    const snapshot = location.cm?.state.doc.toString() ?? location.node?.getData().text ??
      location.editor?.getValue() ?? this.app.vault.cachedRead(file);
    e.preventDefault();
    e.stopImmediatePropagation();
    let value;
    const preview = size => {
      if (column) {
        for (const r of table.rows) if (r.cells[index]) dimension(r.cells[index], axis, size);
      } else dimension(row, axis, size);
    };
    const previous = (column ? cell : row).style.getPropertyValue(column ? "--ts-width" : "--ts-height");
    const move = event => {
      if (event.pointerId !== e.pointerId) return;
      value = Math.round(Math.max(column ? 24 : 16, (base + event[coordinate] - e[coordinate]) / scale));
      preview(value);
    };
    const cancel = () => {
      win.removeEventListener("pointermove", move, true);
      win.removeEventListener("pointerup", finish, true);
      win.removeEventListener("pointercancel", cancel, true);
      win.removeEventListener("blur", cancel);
      this.cancelDrag = null;
      this.clearEdge();
      preview(parseFloat(previous));
    };
    const finish = async event => {
      if (event.pointerId !== e.pointerId) return;
      cancel();
      if (value === undefined || Math.abs(event[coordinate] - e[coordinate]) < 2) return;
      try {
        const original = locate(await snapshot, originLine);
        const edit = text => {
          const info = locate(text, location.line());
          if (!info || info.body !== original?.body) throw Error("The table changed. Try resizing again.");
          (info.sizes[axis] ??= {})[index] = value;
          const indent = prefix(info.lines[info.start]);
          const tag = indent + "%%table-sizing " + JSON.stringify(info.sizes) + "%%";
          const line = info.meta ?? info.anchor;
          const ch = info.meta === null ? info.lines[line].replace(/\r$/, "").length : 0;
          const last = info.lines[line].replace(/\r$/, "").length;
          const nl = text.includes("\r\n") ? "\r\n" : "\n";
          return { line, ch, last, insert: info.meta === null ? nl + indent.trimEnd() + nl + tag : tag };
        };
        const editor = this.app.workspace.getLeavesOfType("markdown").map(l => l.view)
          .find(v => v instanceof MarkdownView && v.file === file && v.getMode() === "source")?.editor;
        if (location.cm) {
          const cm = location.cm;
          const change = edit(cm.state.doc.toString());
          const from = cm.state.doc.line(change.line + 1).from;
          cm.dispatch({ changes: { from: from + change.ch, to: from + change.last, insert: change.insert } });
        } else if (location.node) {
          const data = location.node.getData();
          const text = applyChange(data.text, edit(data.text));
          location.node.setData({ ...data, text });
          location.canvas.requestSave();
        } else if (editor) {
          const change = edit(editor.getValue());
          editor.replaceRange(change.insert, { line: change.line, ch: change.ch },
            { line: change.line, ch: change.last });
        } else {
          await this.app.vault.process(file, text => {
            return applyChange(text, edit(text));
          });
        }
        preview(value);
      } catch (error) { new Notice("Table Sizing: " + error.message); }
    };
    this.cancelDrag = cancel;
    win.addEventListener("pointermove", move, true);
    win.addEventListener("pointerup", finish, true);
    win.addEventListener("pointercancel", cancel, true);
    win.addEventListener("blur", cancel);
  }

  onunload() {
    this.cancelDrag?.();
    this.clearEdge();
    this.app.workspace.iterateAllLeaves(leaf => {
      for (const el of leaf.view.containerEl.querySelectorAll(".ts-sized-row, .ts-sized-column"))
        dimension(el, el.classList.contains("ts-sized-row") ? "height" : "width", null);
    });
  }
};
