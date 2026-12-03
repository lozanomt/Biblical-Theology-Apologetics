const { Plugin, TFile, Notice, FuzzySuggestModal } = require("obsidian");

class GraphNotePicker extends FuzzySuggestModal {
    constructor(app, choose) {
        super(app);
        this.choose = choose;
        this.setPlaceholder("Choose a note for its local graph");
    }
    getItems() { return this.app.vault.getMarkdownFiles(); }
    getItemText(file) { return file.path; }
    onChooseItem(file) { this.choose(file); }
}

module.exports = class LocalGraphLinks extends Plugin {
    onload() {
        this.installWikilinks();
        const pick = choose => new GraphNotePicker(this.app, choose).open();
        this.addCommand({
            id: "insert-graph-link", name: "Insert local graph link",
            editorCallback: (editor, view) => pick(file =>
                editor.replaceSelection(this.wikilink(file, false, view.file?.path || "")))
        });
        this.addCommand({
            id: "present-graph", name: "Present a local graph",
            callback: () => pick(file => this.run(() => this.open({file: file.path, screen: "audience"})))
        });
        this.registerObsidianProtocolHandler("local-graph", params => {
            this.app.workspace.onLayoutReady(() => this.run(() => this.open(params)));
        });
        this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
            if (!(file instanceof TFile) || file.extension !== "md") return;
            for (const audience of [false, true]) {
                const title = audience ? "Copy audience graph link" : "Copy local graph link";
                menu.addItem(item => item.setTitle(title).setIcon("link").onClick(() =>
                    this.run(() => this.copy(file, audience))));
            }
        }));
    }

    async run(action) {
        try { await action(); }
        catch (error) { new Notice("Local Graph Links: " + error.message); }
    }

    wikilink(file, audience, source) {
        const path = source ? this.app.metadataCache.fileToLinktext(file, source, true) : file.path.slice(0, -3);
        return "[[" + path + (audience ? "#graph-audience|" : "#graph|") + file.basename + "]]";
    }

    async copy(file, audience) {
        await navigator.clipboard.writeText(this.wikilink(file, audience));
        new Notice("Copied graph link.");
    }

    parseGraphLink(raw) {
        if (typeof raw !== "string") return null;
        const target = raw.replace(/^\[\[|\]\]$/g, "").split("|", 1)[0].trim();
        const match = /^([^#]*)#graph(-audience)?$/i.exec(target);
        return match && {note: match[1], screen: match[2] ? "audience" : "workspace"};
    }

    openGraphLink(ref, source, screen = ref.screen) {
        const file = ref.note ? this.app.metadataCache.getFirstLinkpathDest(ref.note, source)
            : this.app.vault.getAbstractFileByPath(source);
        if (!file) throw Error("Graph note not found: " + (ref.note || source));
        return this.open({file: file.path, screen});
    }

    installWikilinks() {
        const workspace = this.app.workspace;
        const previous = workspace.openLinkText;
        let enabled = true;
        const wrapped = (raw, source, ...args) => {
            const ref = enabled && this.parseGraphLink(raw);
            return ref ? this.run(() => this.openGraphLink(ref, source))
                : previous.call(workspace, raw, source, ...args);
        };
        workspace.openLinkText = wrapped;
        this.register(() => {
            enabled = false;
            if (workspace.openLinkText === wrapped) workspace.openLinkText = previous;
        });
        // Reading view and Canvas can follow rendered anchors directly.
        const watched = new WeakSet();
        const watch = win => {
            if (watched.has(win)) return;
            watched.add(win);
            this.registerDomEvent(win, "click", event => {
                if (event.button !== 0 || event.defaultPrevented) return;
                const anchor = event.target.closest?.("a.internal-link");
                const ref = this.parseGraphLink(anchor?.getAttribute("data-href") || anchor?.getAttribute("href"));
                if (!ref) return;
                const presenter = this.app.plugins.getPlugin("presentation-screen");
                if (presenter && (event.altKey || anchor.closest(".ps-audience"))) return;
                let source = workspace.getActiveFile()?.path || "";
                workspace.iterateAllLeaves(leaf => {
                    if (leaf.view.file && leaf.view.containerEl.contains(anchor)) source = leaf.view.file.path;
                });
                const embed = anchor.closest(".internal-embed[src]");
                const embeddedPath = embed?.getAttribute("src")?.split("#")[0];
                if (embeddedPath) source = this.app.metadataCache.getFirstLinkpathDest(embeddedPath, source)?.path || source;
                event.preventDefault();
                event.stopImmediatePropagation();
                void this.run(() => this.openGraphLink(ref, source));
            }, true);
        };
        watch(window);
        workspace.iterateAllLeaves(leaf => watch(leaf.view.containerEl.ownerDocument.defaultView));
        this.registerEvent(workspace.on("window-open", (_, win) => watch(win)));
    }

    async open({file: path, screen = "workspace"}) {
        const file = this.app.vault.getAbstractFileByPath(path || "");
        if (!(file instanceof TFile) || file.extension !== "md") throw Error("Note not found: " + (path || ""));
        if (!this.app.viewRegistry.getViewCreatorByType("localgraph")) throw Error("Enable the Graph view core plugin.");
        if (screen === "audience") {
            const presenter = this.app.plugins.getPlugin("presentation-screen");
            if (!presenter?.presentGraph) throw Error("Enable the updated Presentation Screen plugin.");
            return presenter.presentGraph(file);
        }
        if (screen !== "workspace") throw Error("Unknown graph destination: " + screen);
        const leaf = this.app.workspace.getLeaf("tab");
        try {
            await this.loadGraph(leaf, file);
            await this.app.workspace.revealLeaf(leaf);
        } catch (error) {
            leaf.detach();
            throw error;
        }
    }

    async loadGraph(leaf, file, options) {
        // A pinned local graph keeps its center when the presenter changes notes.
        leaf.setPinned(true);
        await leaf.setViewState({
            type: "localgraph",
            active: false,
            state: {file: file.path, options: {...options, close: true}},
        });
        if (leaf.view.getViewType() !== "localgraph" || leaf.view.file?.path !== file.path)
            throw Error("Could not open the graph for " + file.basename);
    }
};
