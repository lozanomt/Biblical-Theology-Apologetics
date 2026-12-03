"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sourcePosition = sourcePosition;
exports.maskCode = maskCode;
exports.buildVerseIndex = buildVerseIndex;
exports.parseVerseLink = parseVerseLink;
exports.findLinkAtCaret = findLinkAtCaret;
exports.wrapReadingMarkers = wrapReadingMarkers;
exports.findRenderedVerse = findRenderedVerse;
const obsidian_1 = require("obsidian");
/** Convert offset to zero-based Obsidian editor coordinates (CRLF-safe). */
function sourcePosition(text, offset) {
    let line = 0;
    let lastBreak = -1;
    for (let i = 0; i < offset; i++) {
        if (text[i] === '\n') {
            line++;
            lastBreak = i;
        }
    }
    return { line, ch: offset - lastBreak - 1 };
}
/**
 * Mask fenced and inline code without modifying character offsets or line breaks.
 * This is intentionally a narrow parser for the supplied Bible format.
 */
function maskCode(text) {
    const chars = text.split('');
    let offset = 0;
    let fence = null;
    // Iterate physical lines, preserving both LF and CRLF source offsets.
    for (const fullLine of text.match(/[^\n]*(?:\n|$)/g) ?? []) {
        if (!fullLine)
            continue;
        const line = fullLine.replace(/\r?\n$/, '');
        const openClose = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
        let isFenceLine = false;
        if (fence) {
            isFenceLine = true;
            const closing = new RegExp('^ {0,3}' + (fence.char === '`' ? '`' : '~') + '{' + fence.count + ',}\\s*$');
            if (closing.test(line))
                fence = null;
        }
        else if (openClose) {
            fence = { char: openClose[1][0], count: openClose[1].length };
            isFenceLine = true;
        }
        if (isFenceLine) {
            for (let i = offset; i < offset + line.length; i++)
                chars[i] = ' ';
        }
        else {
            // Backtick code spans (same-line). Preserve character indices.
            const inline = /(`+)(.*?)\1/g;
            for (const match of line.matchAll(inline)) {
                const start = offset + (match.index ?? 0);
                for (let i = start; i < start + match[0].length; i++)
                    chars[i] = ' ';
            }
        }
        offset += fullLine.length;
    }
    return chars.join('');
}
function indexPassage(source) {
    const safe = maskCode(source);
    const locations = new Map();
    const duplicates = new Set();
    const lineStarts = [0];
    for (let i = 0; i < source.length; i++)
        if (source[i] === '\n')
            lineStarts.push(i + 1);
    const fastPosition = (offset) => {
        let lo = 0, hi = lineStarts.length;
        while (lo + 1 < hi) {
            const mid = (lo + hi) >>> 1;
            if (lineStarts[mid] <= offset)
                lo = mid;
            else
                hi = mid;
        }
        return { line: lo, ch: offset - lineStarts[lo] };
    };
    const verses = [];
    const tokens = [];
    for (const m of safe.matchAll(/^[ \t]{0,3}\*\*([1-9]\d{0,2})\*\*(?=\s|<sup>|$)/gm)) {
        tokens.push({
            kind: 'chapter',
            offset: m.index ?? 0,
            number: Number(m[1])
        });
    }
    for (const m of safe.matchAll(/<sup>\s*([1-9]\d{0,2})\s*<\/sup>/gi)) {
        tokens.push({ kind: 'verse', offset: m.index ?? 0, number: Number(m[1]) });
    }
    tokens.sort((a, b) => a.offset - b.offset || (a.kind === 'chapter' ? -1 : 1));
    let currentChapter = null;
    for (const token of tokens) {
        if (token.kind === 'chapter')
            currentChapter = token.number;
        else
            verses.push({ verse: token.number, offset: token.offset, chapter: currentChapter });
    }
    // Restrict each marker to a preceding <sup>N</sup>. The nearest matching
    // superscript supplies the *start* of the verse rather than its end marker.
    let previousMarkerEnd = -1;
    let cursor = 0;
    for (const m of safe.matchAll(/(?<![\w\\^])\^([1-9]\d{0,2})-([1-9]\d{0,2})(?![\w-])/g)) {
        const markerOffset = m.index ?? 0;
        const chapter = Number(m[1]);
        const verse = Number(m[2]);
        const id = `${chapter}-${verse}`;
        let target;
        while (cursor < verses.length && verses[cursor].offset < markerOffset) {
            const v = verses[cursor++];
            if (v.offset > previousMarkerEnd && v.verse === verse && (v.chapter === null || v.chapter === chapter)) target = v;
        }
        previousMarkerEnd = markerOffset + m[0].length - 1;
        if (!target)
            continue; // Do not manufacture anchors for malformed text.
        if (locations.has(id)) {
            locations.delete(id);
            duplicates.add(id);
            continue;
        }
        if (duplicates.has(id))
            continue;
        const position = fastPosition(target.offset);
        locations.set(id, {
            id, chapter, verse, markerOffset, startOffset: target.offset,
            line: position.line, ch: position.ch,
        });
    }
    return { locations, duplicates };
}
/** Accepts both raw internal link targets and complete [[wiki links]]. */
function buildVerseIndex(source, preferred = "ESV") {
    const cards = parseCards(source, maskCode);
    if (!cards.length) {
        const index = indexPassage(source);
        const translation = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)?.[1]
            .match(/^translation:\s*([A-Z][A-Z0-9]*)\s*$/mi)?.[1]?.toUpperCase();
        if (translation) {
            for (const [id, verse] of [...index.locations]) index.locations.set(id + translation, verse);
            for (const id of [...index.duplicates]) index.duplicates.add(id + translation);
        }
        return {...index, cards};
    }
    const defaultCode = cards.find(card => card.code === preferred)?.code || cards[0].code;
    const locations = new Map(), duplicates = new Set();
    for (const card of cards) {
        const inner = indexPassage(source.slice(card.body, card.end));
        const firstLine = sourcePosition(source, card.body).line;
        card.verses = inner.locations;
        for (const [id, verse] of card.verses) {
            verse.startOffset += card.body;
            verse.markerOffset += card.body;
            verse.line += firstLine;
            verse.code = card.code;
            locations.set(id + card.code, verse);
            if (card.code === defaultCode) locations.set(id, verse);
        }
        for (const id of inner.duplicates) {
            duplicates.add(id + card.code);
            if (card.code === defaultCode) duplicates.add(id);
        }
    }
    return {cards, locations, duplicates, defaultCode};
}
function parseVerseLink(input) {
    let raw = input.trim();
    if (raw.startsWith('[[') && raw.endsWith(']]'))
        raw = raw.slice(2, -2);
    raw = raw.split('|', 1)[0].trim();
    const delimiter = raw.lastIndexOf('#^');
    if (delimiter < 0)
        return null;
    const id = raw.slice(delimiter + 2).toUpperCase();
    if (!/^[1-9]\d{0,2}-[1-9]\d{0,2}(?:[A-Z][A-Z0-9]*)?$/.test(id))
        return null;
    const note = raw.slice(0, delimiter).trim();
    if (note.includes('#'))
        return null;
    return { note, id };
}
/** Find a verse wikilink underneath the caret in an editor line. */
function findLinkAtCaret(line, ch) {
    for (const match of line.matchAll(/\[\[([^\]\r\n]+)\]\]/g)) {
        const begin = match.index ?? 0;
        if (ch >= begin && ch <= begin + match[0].length) {
            return parseVerseLink(match[1]);
        }
    }
    return null;
}
const DEFAULT_SETTINGS = { hideInReading: true, flashDestination: true, opacity: 0, defaultTranslation: "ESV" };
/** Markers are text-only; wrapping them changes the DOM, never the source file. */
function wrapReadingMarkers(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
        const node = walker.currentNode;
        const parent = node.parentElement;
        if (!parent || parent.closest('pre,code,a,script,style,.ivn-marker,.cm-editor'))
            continue;
        if (node.nodeValue?.includes('^'))
            textNodes.push(node);
    }
    let count = 0;
    for (const node of textNodes) {
        const value = node.nodeValue ?? '';
        const matches = [...value.matchAll(/(?<![\w\\^])\^([1-9]\d{0,2})-([1-9]\d{0,2})(?![\w-])/g)];
        if (!matches.length)
            continue;
        const fragment = document.createDocumentFragment();
        let offset = 0;
        for (const match of matches) {
            const start = match.index ?? 0;
            fragment.appendChild(document.createTextNode(value.slice(offset, start)));
            const marker = document.createElement('span');
            marker.className = 'ivn-marker';
            marker.dataset.ivnMarker = `${Number(match[1])}-${Number(match[2])}`;
            marker.textContent = match[0];
            fragment.appendChild(marker);
            count++;
            offset = start + match[0].length;
        }
        fragment.appendChild(document.createTextNode(value.slice(offset)));
        node.parentNode?.replaceChild(fragment, node);
    }
    return count;
}
/** Locate the verse's preceding superscript in the rendered document. */
function findRenderedVerse(root, id) {
    const markers = root.querySelectorAll('.ivn-marker[data-ivn-marker]');
    const marker = [...markers].find(el => el.dataset.ivnMarker === id);
    const [chapterText, verseText] = id.split('-');
    // Prefer exact proximity to the original inline marker when rendered.
    if (marker) {
        let nearestSup = null;
        for (const sup of root.querySelectorAll('sup')) {
            if ((sup.textContent ?? '').trim() !== verseText)
                continue;
            if (sup.compareDocumentPosition(marker) & Node.DOCUMENT_POSITION_FOLLOWING)
                nearestSup = sup;
        }
        if (nearestSup)
            return nearestSup;
    }
    // Obsidian sometimes recognizes a terminal ^id as a *native* block ID and
    // removes it from Reading View. Fall back to chapter numbers and superscripts
    // so that the LAST verse in each paragraph remains navigable.
    const tokens = [...root.querySelectorAll('strong, sup')];
    let chapter = null;
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        const value = (token.textContent ?? '').trim();
        if (token.tagName.toUpperCase() === 'STRONG' && /^[1-9]\d{0,2}$/.test(value)) {
            const nextSup = tokens.slice(i + 1).find(el => el.tagName.toUpperCase() === 'SUP');
            if ((nextSup?.textContent ?? '').trim() === '1')
                chapter = Number(value);
        }
        else if (token.tagName.toUpperCase() === 'SUP' && chapter === Number(chapterText) && value === verseText) {
            return token;
        }
    }
    return marker ?? null;
}
const { Component, MarkdownRenderer, Notice } = require("obsidian");

function parseCards(source, maskCode) {
    if (!source.includes(":::bible-translation")) return [];
    const safe = maskCode(source);
    const cards = [];
    let open;
    for (const m of safe.matchAll(/^:::(?:bible-translation[ \t]+([a-z][a-z0-9]*))?[ \t]*\r?$/gim)) {
        if (m[1]) {
            if (open) throw Error("Close the preceding translation card with ::: on its own line.");
            const code = m[1].toUpperCase();
            if (cards.some(card => card.code === code)) throw Error("Duplicate translation card: " + code);
            open = { code, start: m.index, body: m.index + m[0].length + 1 };
        } else if (open) {
            cards.push({ ...open, end: m.index, after: m.index + m[0].length });
            open = null;
        }
    }
    if (open) throw Error("Missing closing ::: for " + open.code);
    return cards;
}

function currentVerse(reader) {
    const scroller = reader.host.closest(".ps-audience") || reader.host;
    if (reader.lastJump && Math.abs(reader.lastJump.scrollTop - scroller.scrollTop) < 1)
        return reader.lastJump.verse;
    const top = reader.bar.getBoundingClientRect().bottom;
    const verses = reader.body.querySelectorAll("sup[data-ivn-id]");
    let low = 0, high = verses.length;
    while (low < high) {
        const mid = (low + high) >>> 1;
        if (verses[mid].getBoundingClientRect().bottom < top) low = mid + 1;
        else high = mid;
    }
    return verses[Math.min(low, verses.length - 1)]?.dataset.ivnId;
}

class CardReader extends Component {
    onload() { this.plugin.activeCards.add(this); }
    onunload() { this.plugin.activeCards.delete(this); }
    constructor(plugin, host, path, source, index) {
        super();
        Object.assign(this, { plugin, host, path, source, index });
        this.codes = index.cards.map(c => c.code);
        this.bar = host.createDiv({ cls: "ivn-card-toolbar" });
        this.select = this.bar.createEl("select", { cls: "dropdown", attr: { "aria-label": "Book translation" } });
        for (const code of this.codes) {
            const option = this.select.createEl("option", { text: code });
            option.value = code;
        }
        this.select.onchange = () => {
            void this.show(this.select.value, currentVerse(this)).catch(e => new Notice(String(e)));
        };
        const numberSelect = (name) => {
            const label = this.bar.createEl("label", { cls: "ivn-reference-field" });
            label.createEl("span", { text: name });
            return label.createEl("select", { cls: "dropdown" });
        };
        this.chapterSelect = numberSelect("Chapter");
        this.verseSelect = numberSelect("Verse");
        this.chapterSelect.onchange = () => this.setChapter(this.chapterSelect.value);
        this.go = this.bar.createEl("button", { text: "Go", attr: { type: "button" } });
        this.go.onclick = () => {
            const verse = this.chapterSelect.value + "-" + this.verseSelect.value;
            void this.show(this.code, verse).catch(e => new Notice(String(e)));
        };
        this.content = host.createDiv();
        this.body = this.content;
    }
    setChapter(chapter) {
        this.chapterSelect.value = chapter;
        this.verseSelect.empty();
        for (const verse of this.chapters.get(chapter) || []) {
            this.verseSelect.createEl("option", { text: String(verse), value: String(verse) });
        }
    }
    setNavigation(card) {
        this.chapters = new Map();
        for (const { chapter, verse } of card.verses.values()) {
            const key = String(chapter);
            if (!this.chapters.has(key)) this.chapters.set(key, []);
            this.chapters.get(key).push(verse);
        }
        this.chapterSelect.empty();
        for (const chapter of this.chapters.keys()) {
            this.chapterSelect.createEl("option", { text: chapter, value: chapter });
        }
        this.setChapter(this.chapterSelect.value);
        this.chapterSelect.disabled = this.verseSelect.disabled = this.go.disabled = !this.chapters.size;
    }
    async show(code = this.index.defaultCode, verse) {
        const card = this.index.cards.find(c => c.code === code) || this.index.cards[0];
        code = card.code;
        this.select.value = code;
        if (this.code !== code || !this.rendering) {
            this.lastJump = null;
            this.code = code;
            this.setNavigation(card);
            if (this.page) this.removeChild(this.page);
            this.page = this.addChild(new Component());
            this.content.empty();
            this.rendering = this.render(card, this.page);
        }
        const rendering = this.rendering;
        await rendering;
        if (rendering !== this.rendering || !verse || !code) return;
        const target = this.body.querySelector('sup[data-ivn-id="' + verse + '"]');
        if (!target) { new Notice("Verse " + verse + " is unavailable in " + code); return; }
        const [chapter, number] = verse.split("-");
        if (this.chapterSelect.value !== chapter) this.setChapter(chapter);
        this.verseSelect.value = number;
        target.scrollIntoView({block: "center"});
        const scroller = this.host.closest(".ps-audience") || this.host;
        this.lastJump = { verse, scrollTop: scroller.scrollTop };
        if (this.plugin.settings.flashDestination) {
            target.classList.add("ivn-destination");
            setTimeout(() => target.classList.remove("ivn-destination"), 1600);
        }
        return target;
    }
    async render(card, page) {
        let start = this.plugin.frontMatterEnd(this.source);
        const doc = this.content.createDiv();
        // Keep lesson links and other Markdown outside the card boundaries.
        for (const section of this.index.cards) {
            const before = this.source.slice(start, section.start).trim();
            if (before) await MarkdownRenderer.render(this.plugin.app, before, doc.createDiv(), this.path, page);
            if (section === card) {
                const body = doc.createDiv({ cls: "ivn-book-card" });
                if (this.page === page) this.body = body;
                body.createEl("h3", { text: card.code });
                let pos = card.body;
                const parts = [];
                for (const v of card.verses.values()) {
                    parts.push(this.source.slice(pos, v.startOffset), '<sup data-ivn-id="' + v.id + '">');
                    pos = v.startOffset + 5;
                }
                parts.push(this.source.slice(pos, card.end));
                await MarkdownRenderer.render(this.plugin.app, parts.join(""), body, this.path, page);
            }
            start = section.after;
        }
        const tail = this.source.slice(start).trim();
        if (tail) await MarkdownRenderer.render(this.plugin.app, tail, doc.createDiv(), this.path, page);
    }
}



class InlineVerseNavigation extends obsidian_1.Plugin {
    constructor() {
        super(...arguments);
        this.settings = { ...DEFAULT_SETTINGS };
        this.priorOpenLinkText = null;
        this.wrappedOpenLinkText = null;
        this.navigationSequence = 0;
        this.indexCache = new Map();
        this.readers = new Map();
        this.activeCards = new Set();
    }
    async onload() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
        document.body.classList.toggle('ivn-show-markers', !this.settings.hideInReading);
        this.addSettingTab(new InlineVerseSettingTab(this.app, this));
        this.frontMatterEnd = text => obsidian_1.getFrontMatterInfo(text).contentStart;
        this.applyOpacity();
        const schedule = () => {
            clearTimeout(this.refreshTimer);
            this.refreshTimer = setTimeout(() => this.syncViews(), 40);
        };
        this.app.workspace.onLayoutReady(schedule);
        for (const event of ["layout-change", "file-open", "active-leaf-change"]) {
            this.registerEvent(this.app.workspace.on(event, schedule));
        }
        this.registerEvent(this.app.vault.on("modify", schedule));
        this.registerMarkdownPostProcessor(element => {
            wrapReadingMarkers(element);
            if (element.closest(".markdown-reading-view") && element.textContent.includes(":::bible-translation")) schedule();
        });
        // A public method, but overriding it is an integration shim rather than a
        // documented extension hook. Remove it on unload and keep this scoped.
        const workspace = this.app.workspace;
        const original = workspace.openLinkText;
        const wrapped = async (linktext, sourcePath, newLeaf, openViewState) => {
            const ref = parseVerseLink(linktext);
            if (!ref)
                return original.call(workspace, linktext, sourcePath, newLeaf, openViewState);
            const path = ref.note || sourcePath;
            const file = this.app.metadataCache.getFirstLinkpathDest(path, sourcePath);
            if (!(file instanceof obsidian_1.TFile) || file.extension !== 'md') {
                return original.call(workspace, linktext, sourcePath, newLeaf, openViewState);
            }
            const sequence = ++this.navigationSequence;
            // Open the NOTE, not its unresolved native block fragment.
            await original.call(workspace, path, sourcePath, newLeaf, openViewState);
            if (sequence !== this.navigationSequence)
                return;
            await this.navigateToVerse(file, ref.id, sequence);
        };
        workspace.openLinkText = wrapped;
        this.priorOpenLinkText = original;
        this.wrappedOpenLinkText = wrapped;
        // Reading View: capture normal internal anchor clicks for clients/plugins
        // that don't go through Workspace.openLinkText.
        this.registerDomEvent(document, 'click', (event) => {
            if (event.defaultPrevented || event.button !== 0)
                return;
            const target = event.target;
            if (!(target instanceof Element))
                return;
            const anchor = target.closest('a.internal-link[data-href],a.internal-link[href]');
            if (!anchor)
                return;
            if ((event.altKey || anchor.closest('.ps-note')) && this.app.plugins.getPlugin("presentation-screen")) return;
            if (anchor.closest('.cm-editor') && !(event.metaKey || event.ctrlKey))
                return;
            const link = anchor.dataset.href || anchor.getAttribute('href') || '';
            const ref = parseVerseLink(link);
            if (!ref)
                return;
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            const note = this.findContainingViewSource(anchor) || this.app.workspace.getActiveFile()?.path || '';
            void this.app.workspace.openLinkText(`${ref.note}#^${ref.id}`, note, event.ctrlKey || event.metaKey)
                .catch(error => new obsidian_1.Notice(`Inline Verse Navigation: ${String(error)}`));
        }, { capture: true });
        this.registerEvent(this.app.vault.on('modify', file => this.indexCache.delete(file.path)));
        this.registerEvent(this.app.vault.on('delete', file => this.indexCache.delete(file.path)));
        this.registerEvent(this.app.vault.on('rename', (file, oldPath) => {
            this.indexCache.delete(file.path);
            this.indexCache.delete(oldPath);
        }));
        this.addCommand({
            id: 'follow-verse-link-at-cursor',
            name: 'Follow inline verse link at cursor',
            editorCallback: (editor, context) => {
                const cursor = editor.getCursor();
                const ref = findLinkAtCaret(editor.getLine(cursor.line), cursor.ch);
                if (!ref) {
                    new obsidian_1.Notice('Place the cursor inside a [[Note#^chapter-verse]] link.');
                    return;
                }
                const sourcePath = context.file?.path || '';
                void this.app.workspace.openLinkText(`${ref.note}#^${ref.id}`, sourcePath)
                    .catch(error => new obsidian_1.Notice(`Inline Verse Navigation: ${String(error)}`));
            },
        });
    }
    onunload() {
        this.navigationSequence++;
        if (this.priorOpenLinkText && this.app.workspace.openLinkText === this.wrappedOpenLinkText) {
            this.app.workspace.openLinkText = this.priorOpenLinkText;
        }
        this.indexCache.clear();
        this.stopped = true;
        clearTimeout(this.refreshTimer);
        for (const view of this.readers.keys()) this.detachReader(view);
        document.body.style.removeProperty("--ivn-opacity");
        document.body.classList.remove('ivn-show-markers');
    }
    async saveSettings() { await this.saveData(this.settings); }
    applyOpacity() {
        document.body.style.setProperty("--ivn-opacity", this.settings.opacity + "%");
        for (const reader of this.activeCards) reader.host.style.setProperty("--ivn-opacity", this.settings.opacity + "%");
    }
    detachReader(view) {
        const state = this.readers.get(view);
        if (!state) return;
        this.removeChild(state.reader);
        state.reader.host.remove();
        state.native.classList.remove("ivn-native-hidden");
        this.readers.delete(view);
    }
    syncViews() {
        if (this.stopped) return;
        const views = new Set(this.app.workspace.getLeavesOfType("markdown").map(l => l.view));
        for (const view of this.readers.keys()) if (!views.has(view)) this.detachReader(view);
        for (const view of views) {
            if (!(view instanceof obsidian_1.MarkdownView)) continue;
            if (view.getMode() !== "preview" || !view.file) { this.detachReader(view); continue; }
            void this.syncReader(view).catch(e => new Notice(String(e)));
        }
    }
    async syncReader(view) {
        const file = view.file;
        const native = view.contentEl.querySelector(".markdown-reading-view");
        if (!file || !native) return;
        const key = file.path + ":" + file.stat.mtime;
        const existing = this.readers.get(view);
        if (existing?.key === key && existing.native === native) return existing.reader;
        const text = await this.app.vault.cachedRead(file);
        if (this.stopped || view.file !== file || view.getMode() !== "preview" || !native.isConnected || key !== file.path + ":" + file.stat.mtime) return;
        const ready = this.readers.get(view);
        if (ready?.key === key && ready.native === native) return ready.reader;
        this.detachReader(view);
        if (!text.includes(":::bible-translation")) return;
        const index = buildVerseIndex(text, this.settings.defaultTranslation);
        if (!index.cards.length) return;
        const host = native.ownerDocument.createElement("div");
        host.className = "ivn-reader markdown-preview-view markdown-rendered";
        native.after(host);
        native.classList.add("ivn-native-hidden");
        const reader = this.addChild(new CardReader(this, host, file.path, text, index));
        this.readers.set(view, {key, reader, native});
        this.applyOpacity();
        await reader.show();
        return reader;
    }
    async presentBook(text, path, host, page, subpath, preferred) {
        if (!text.includes(":::bible-translation")) return false;
        const index = buildVerseIndex(text, this.settings.defaultTranslation);
        const ref = subpath && parseVerseLink(subpath);
        if (!index.cards.length) return false;
        if (subpath && !ref) return false;
        const verse = ref && index.locations.get(ref.id);
        if (subpath && !verse) throw Error("Destination unavailable: " + subpath);
        const reader = page.addChild(new CardReader(this, host, path, text, index));
        host.style.setProperty("--ivn-opacity", this.settings.opacity + "%");
        await reader.show(verse?.code || preferred);
        if (verse) reader.body.querySelector('sup[data-ivn-id="' + verse.id + '"]')?.classList.add("ps-destination");
        return true;
    }
    findContainingViewSource(element) {
        for (const leaf of this.app.workspace.getLeavesOfType('markdown')) {
            if (leaf.view instanceof obsidian_1.MarkdownView && leaf.view.containerEl.contains(element)) {
                return leaf.view.file?.path ?? null;
            }
        }
        return null;
    }
    findDestinationView(file) {
        const active = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
        if (active?.file?.path === file.path)
            return active;
        for (const leaf of this.app.workspace.getLeavesOfType('markdown')) {
            if (leaf.view instanceof obsidian_1.MarkdownView && leaf.view.file?.path === file.path)
                return leaf.view;
        }
        return null;
    }
    async indexFor(file, view) {
        if (view.getMode() === 'source')
            return buildVerseIndex(view.editor.getValue(), this.settings.defaultTranslation);
        const cached = this.indexCache.get(file.path);
        if (cached && cached.mtime === file.stat.mtime && cached.preferred === this.settings.defaultTranslation)
            return cached.index;
        const content = await this.app.vault.cachedRead(file);
        const preferred = this.settings.defaultTranslation;
        const index = buildVerseIndex(content, preferred);
        this.indexCache.set(file.path, { mtime: file.stat.mtime, preferred, index });
        return index;
    }
    async navigateToVerse(file, id, sequence) {
        const view = this.findDestinationView(file);
        if (!view) {
            new obsidian_1.Notice(`Could not locate an open view for ${file.basename}.`);
            return;
        }
        const index = await this.indexFor(file, view);
        if (sequence !== this.navigationSequence)
            return;
        if (index.duplicates.has(id)) {
            new obsidian_1.Notice(`Ambiguous inline verse marker: ^${id}.`);
            return;
        }
        const verse = index.locations.get(id);
        if (!verse) {
            new obsidian_1.Notice(`Verse marker ^${id} not found in ${file.basename}.`);
            return;
        }
        if (view.getMode() === 'source') {
            const location = { line: verse.line, ch: verse.ch };
            view.editor.setCursor(location);
            view.editor.scrollIntoView({ from: location, to: location }, true);
            return;
        }
        if (verse.code) {
            const reader = await this.syncReader(view);
            if (sequence === this.navigationSequence && reader) await reader.show(verse.code, verse.id);
            return;
        }
        const success = await this.scrollReadingView(view, verse.id, sequence);
        if (!success && sequence === this.navigationSequence) {
            new obsidian_1.Notice(`Could not locate rendered verse ^${id}; try editing mode.`);
        }
    }
    async scrollReadingView(view, id, sequence) {
        const root = view.containerEl.querySelector('.markdown-preview-view') || view.containerEl;
        return new Promise(resolve => {
            let done = false;
            let observer = null;
            let timeout = null;
            const finish = (value) => {
                if (done)
                    return;
                done = true;
                observer?.disconnect();
                if (timeout !== null)
                    window.clearTimeout(timeout);
                resolve(value);
            };
            const tryScroll = () => {
                if (sequence !== this.navigationSequence || !root.isConnected) {
                    finish(false);
                    return;
                }
                const target = findRenderedVerse(root, id);
                if (!target)
                    return;
                requestAnimationFrame(() => {
                    if (sequence !== this.navigationSequence) {
                        finish(false);
                        return;
                    }
                    target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'auto' });
                    if (this.settings.flashDestination) {
                        target.classList.add('ivn-destination');
                        window.setTimeout(() => target.classList.remove('ivn-destination'), 1600);
                    }
                    finish(true);
                });
            };
            observer = new MutationObserver(tryScroll);
            observer.observe(root, { childList: true, subtree: true });
            timeout = window.setTimeout(() => finish(false), 5000);
            tryScroll();
        });
    }
}
exports.default = InlineVerseNavigation;
class InlineVerseSettingTab extends obsidian_1.PluginSettingTab {
    constructor(app, plugin) {
        super(app, plugin);
        this.plugin = plugin;
    }
    display() {
        const { containerEl } = this;
        containerEl.empty();
        new obsidian_1.Setting(containerEl).setName("Default translation")
            .setDesc("Enter a card code such as ESV, NIV, or HEIOT. Opening a book or following a verse link without a translation uses this card. If the book lacks that card, its first card opens.")
            .addText(text => {
                text.setValue(this.plugin.settings.defaultTranslation);
                text.inputEl.addEventListener("change", async () => {
                    const code = text.getValue().trim().toUpperCase() || DEFAULT_SETTINGS.defaultTranslation;
                    if (!/^[A-Z][A-Z0-9]*$/.test(code)) {
                        new Notice("Enter a translation code starting with a letter and containing only letters or digits.");
                        text.setValue(this.plugin.settings.defaultTranslation);
                        return;
                    }
                    text.setValue(code);
                    this.plugin.settings.defaultTranslation = code;
                    await this.plugin.saveSettings();
                });
            });
        new obsidian_1.Setting(containerEl).setName("Card background opacity")
            .setDesc("0% gives the card a fully transparent background.")
            .addSlider(s => s.setLimits(0, 100, 1).setDynamicTooltip().setValue(this.plugin.settings.opacity)
                .onChange(value => {
                    this.plugin.settings.opacity = value;
                    this.plugin.applyOpacity();
                    void this.plugin.saveSettings();
                }));
        new obsidian_1.Setting(containerEl)
            .setName('Hide verse markers in Reading View')
            .setDesc('Only hides visually. Verse markers remain unchanged in the Markdown source.')
            .addToggle(t => t.setValue(this.plugin.settings.hideInReading).onChange(async (value) => {
            this.plugin.settings.hideInReading = value;
            await this.plugin.saveSettings();
            document.body.classList.toggle('ivn-show-markers', !value);
        }));
        new obsidian_1.Setting(containerEl)
            .setName('Highlight destination')
            .setDesc('Briefly highlight the verse number after navigating in Reading View.')
            .addToggle(t => t.setValue(this.plugin.settings.flashDestination).onChange(async (value) => {
            this.plugin.settings.flashDestination = value;
            await this.plugin.saveSettings();
        }));
    }
}
