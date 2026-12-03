// Presentation adaptation of Jareika’s TTRPG Tools - Player Screen pop-out workflow.
const { Plugin, ItemView, Component, FuzzySuggestModal, MarkdownRenderer, Menu, Notice,
    TFile, parseLinktext, resolveSubpath, getFrontMatterInfo } = require('obsidian');

const EDITOR_UI = ".markdown-source-view,.cm-editor,.cm-content,.CodeMirror,.cm-cursorLayer,textarea,input:not([type=\"checkbox\"]),[contenteditable=\"true\"],[contenteditable=\"plaintext-only\"]";
const TYPE = 'presentation-audience';

class NotePicker extends FuzzySuggestModal {
    constructor(plugin) {
        super(plugin.app);
        this.plugin = plugin;
        this.setPlaceholder('Choose a note to present…');
    }
    getItems() { return this.app.vault.getMarkdownFiles(); }
    getItemText(file) { return file.path; }
    onChooseItem(file) { this.plugin.send(file.path, ''); }
}

class Audience extends ItemView {
    getViewType() { return TYPE; }
    getDisplayText() { return 'Presentation screen'; }
    getIcon() { return 'presentation'; }
    async onOpen() {
        this.contentEl.addClass('ps-audience');
        this.contentEl.setText('Ready to present');
    }
    clear() {
        this.plugin.closeAudienceGraph();
        if (this.page) this.removeChild(this.page);
        this.page = null;
        this.contentEl.empty();
    }
    async onClose() { this.plugin.closed(this); }
}

function resolveTarget(app, raw, source) {
    const {path, subpath} = parseLinktext(raw.replace(/^\[\[|\]\]$/g, '').split('|')[0]);
    const file = path ? app.metadataCache.getFirstLinkpathDest(path, source)
                      : app.vault.getAbstractFileByPath(source);
    if (!(file instanceof TFile) || file.extension !== 'md')
        throw Error('Choose a link to a Markdown note.');
    return {file, subpath};
}

function anchoredSource(app, file, source, subpath) {
    if (!subpath) return source;
    const marker = '<span class="ps-destination"></span>';
    const reference = /^#\^(\d+-\d+)([a-z][a-z0-9]*)?$/i.exec(subpath);
    if (reference) {
        const translation = app.metadataCache.getFileCache(file)?.frontmatter?.translation;
        if (reference[2] && reference[2].toUpperCase() !== String(translation).toUpperCase())
            throw Error('Translation unavailable in ' + file.basename + ': ' + reference[2]);
        const verse = buildVerseIndex(source).locations.get(reference[1]);
        if (verse) return source.slice(0, verse.startOffset) + marker + source.slice(verse.startOffset);
    }
    const cache = app.metadataCache.getFileCache(file);
    const hit = cache && resolveSubpath(cache, subpath);
    if (!hit) throw Error('Destination not found in ' + file.basename + ': ' + subpath);
    const pos = hit.list?.position || hit.current?.position || hit.block?.position || hit.start;
    const offset = pos.start?.offset ?? pos.offset;
    // Put the marker after structural Markdown prefixes so headings and list items still render.
    const rest = source.slice(offset);
    const prefix = /^(?:[ \t]*>[ \t]?)*(?:[ \t]*(?:#{1,6}|[-*+]|\d+[.)])[ \t]+)?/.exec(rest)[0];
    if (/^[ \t]*(?:`{3,}|~{3,}|\|)/.test(rest))
        return source.slice(0,offset) + marker + '\n\n' + rest;
    const at = offset + prefix.length;
    return source.slice(0,at) + marker + source.slice(at);
}

function linkAtCursor(editor) {
    const {line,ch} = editor.getCursor();
    const links = editor.getLine(line).matchAll(/\[\[([^\]]+)\]\]|\[[^\]]*\]\(([^)]+)\)/g);
    for (const m of links) if (ch >= m.index && ch <= m.index + m[0].length) {
        return m[1] || m[2];
    }
    return null;
}

class Presentation extends Plugin {
    onload() {
        this.serial = 0;
        this.history = [];
        this.historyIndex = -1;
        this.graphLeaves = new WeakSet();
        this.registerView(TYPE, leaf => {
            const view = new Audience(leaf);
            view.plugin = this;
            return view;
        });
        const actions = new Map();
        const command = (id, name, callback, hotkeys) => {
            actions.set(id, {name, callback});
            this.addCommand({id,name,callback,hotkeys});
        };
        command('open','Open audience window', () => this.run(() => this.screen(true)));
        const pick = () => new NotePicker(this).open();
        command('choose','Choose note to present',pick);
        this.addRibbonIcon('presentation','Choose note to present',pick);
        command('push','Present current note', () => {
            const file = this.sourceLeaf()?.view.file;
            if (file) this.send(file.path,'');
            else new Notice('Open a note to present.');
        });
        this.addCommand({id:'present-link',name:'Present link under cursor',editorCallback:(editor,view)=>{
            const target = linkAtCursor(editor);
            if (target) return this.send(target, view.file?.path || '');
            new Notice('Place the cursor in a note link.');
        }});
        command('mirror','Share current view live', () => this.run(() => this.mirror()));
        const audience = () => this.app.workspace.getLeavesOfType(TYPE)[0]?.view.contentEl;
        for (const [name, direction] of [['down',1],['up',-1]]) {
            command('page-'+name,'Scroll audience note '+name, () => {
                const el = audience();
                if (el && !this.mirroring) el.scrollBy({top:direction*el.clientHeight*0.8,behavior:'smooth'});
            });
        }
        command('stop','Blank audience screen', () => this.blank());
        command('back','Show previous presentation item', () => this.navigate(-1),
            [{modifiers:['Alt'], key:','}]);
        command('forward','Show next presentation item', () => this.navigate(1),
            [{modifiers:['Alt'], key:'.'}]);
        const menus = new WeakSet();
        const presentationMenu = (menu, file, link, sourcePath) => {
            if (menus.has(menu)) return;
            menus.add(menu);
            menu.addItem(item => {
                item.setTitle('Presentation').setIcon('presentation');
                const populate = list => {
                    const add = (title, callback) => list.addItem(i => i.setTitle(title).onClick(callback));
                    if (link) add('Present linked location', () => this.send(link, sourcePath));
                    if (file?.extension === 'md') add('Present note', () => this.send(file.path, ''));
                    for (const id of ['choose','open','mirror','back','forward','page-up','page-down','stop']) {
                        const {name, callback} = actions.get(id);
                        add(name, callback);
                    }
                };
                if (typeof item.setSubmenu === 'function') populate(item.setSubmenu());
                else item.onClick(evt => {
                    const options = new Menu();
                    populate(options);
                    options.showAtMouseEvent(evt);
                });
            });
        };
        this.registerEvent(this.app.workspace.on('file-menu', (menu,file) => {
            if (file.extension === 'md' || file.extension === 'canvas') presentationMenu(menu,file);
        }));
        this.registerEvent(this.app.workspace.on('editor-menu', (menu,editor,view) => {
            presentationMenu(menu,view.file,linkAtCursor(editor),view.file?.path || '');
        }));
        this.registerEvent(this.app.workspace.on('active-leaf-change',leaf=>{
            if(leaf?.view.file && !this.graphLeaves.has(leaf) && leaf.view.getViewType() !== TYPE) this.lastSource = leaf;
        }));
        const listen = doc => {
            if (this.docs.has(doc)) return;
            this.docs.add(doc);
            const linkSource = (link, inAudience) => {
                let source = this.currentPath;
                if(!inAudience) this.app.workspace.iterateAllLeaves(leaf=>{
                    if(leaf.view.file && leaf.view.containerEl.contains(link)) source=leaf.view.file.path;
                });
                const embed = link.closest('.internal-embed[src]');
                if(embed) source=this.app.metadataCache.getFirstLinkpathDest(parseLinktext(embed.getAttribute('src')).path,source||'')?.path || source;
                return source || '';
            };
            this.registerDomEvent(doc.defaultView,'contextmenu',event => {
                const target = event.target;
                const pane = target.closest?.('.ps-audience, .markdown-reading-view, .canvas-wrapper, .markdown-preview-view');
                if (!pane) return;
                const audience = pane.closest('.ps-audience');
                const link = target.closest('a.internal-link');
                let file = this.sourceLeaf()?.view.file;
                this.app.workspace.iterateAllLeaves(leaf => {
                    if (leaf.view.file && leaf.view.containerEl.contains(target)) file = leaf.view.file;
                });
                if (audience) file = this.app.vault.getAbstractFileByPath(this.currentPath || '');
                const raw = link?.getAttribute('data-href') || link?.getAttribute('href');
                const source = raw ? linkSource(link, audience) : undefined;
                presentationMenu(Menu.forEvent(event), file, raw, source);
            }, {capture:true, passive:true});
            this.registerDomEvent(doc.defaultView,'click',event=>{
                const link = event.target.closest?.('a.internal-link');
                if (!link || event.button !== 0) return;
                const inAudience = link.closest('.ps-audience');
                if (!inAudience && !event.altKey) return;
                if (inAudience && this.mirroring) return;
                const raw = link.getAttribute('data-href') || link.getAttribute('href');
                if (!raw) return;
                event.preventDefault();
                event.stopImmediatePropagation();
                this.send(raw,linkSource(link,inAudience));
            },true);
        };
        this.docs = new WeakSet();
        listen(document);
        this.app.workspace.iterateAllLeaves(l=>listen(l.view.containerEl.ownerDocument));
        this.registerEvent(this.app.workspace.on('window-open',(_,win)=>listen(win.document)));
    }
    async run(fn) {
        try { return await fn(); } catch (err) { new Notice('Presentation screen: ' + err.message); console.error(err); }
    }
    sourceLeaf() {
        const active=this.app.workspace.activeLeaf;
        return active?.view.file && !this.graphLeaves.has(active) ? active : this.lastSource?.view.containerEl.isConnected ? this.lastSource : null;
    }
    async screen(reveal=false) {
        if(!this.opening) this.opening=(async()=>{
            const workspace=this.app.workspace;
            if(workspace.activeLeaf?.view.file && !this.graphLeaves.has(workspace.activeLeaf)) this.lastSource=workspace.activeLeaf;
            let leaf=workspace.getLeavesOfType(TYPE)[0];
            if(!leaf) {
                leaf=workspace.openPopoutLeaf();
                await leaf.setViewState({type:TYPE,active:true,state:{}});
            }
            if(leaf.isDeferred) await leaf.loadIfDeferred();
            return leaf;
        })().finally(()=>{this.opening=null;});
        const leaf=await this.opening;
        if(reveal) await this.app.workspace.revealLeaf(this.audienceGraph?.containerEl.isConnected ? this.audienceGraph : leaf);
        return leaf.view;
    }
    stopMirror() {
        if(this.cleanupMirror) this.cleanupMirror();
        this.cleanupMirror=null;
        this.mirroring=false;
    }
    remember(entry, index) {
        if (index !== undefined) {
            this.historyIndex = index;
            return;
        }
        const current = this.history[this.historyIndex];
        if (current?.type === entry.type && current.target === entry.target) return;
        this.history.splice(this.historyIndex + 1, Infinity, entry);
        this.historyIndex = this.history.length - 1;
    }
    navigate(direction) {
        const index = this.historyIndex + direction;
        const entry = this.history[index];
        if (!entry) {
            new Notice(direction < 0 ? 'No previous presentation item.' : 'No next presentation item.');
            return;
        }
        if (entry.type === 'live') return this.run(() => this.mirror(index));
        if (entry.type === 'blank') return this.blank(index);
        if (entry.type === 'graph') return this.run(() =>
            this.presentGraph(this.app.vault.getAbstractFileByPath(entry.target), index));
        return this.send(entry.target, '', index);
    }
    closeAudienceGraph() {
        const graph = this.audienceGraph;
        this.audienceGraph = null;
        if (graph?.containerEl.isConnected) {
            const entry = this.history[this.historyIndex];
            if (entry?.type === 'graph') entry.options = graph.getViewState().state?.options;
            const audience = this.app.workspace.getLeavesOfType(TYPE)[0];
            if (audience?.parent === graph.parent) graph.parent.selectTab(audience);
            graph.detach();
        }
    }
    async presentGraph(file, index) {
        if (!(file instanceof TFile) || file.extension !== 'md') throw Error('Graph note is unavailable.');
        const links = this.app.plugins.getPlugin('local-graph-links');
        if (!links) throw Error('Enable Local Graph Links.');
        const seq = ++this.serial;
        const workspace = this.app.workspace;
        const presenter = this.sourceLeaf();
        const audience = await this.screen();
        if (seq !== this.serial) return;
        const tabs = audience.leaf.parent;
        const graph = workspace.createLeafInParent(tabs, tabs.children.indexOf(audience.leaf) + 1);
        this.graphLeaves.add(graph);
        try {
            await links.loadGraph(graph, file, this.history[index]?.options);
            if (seq !== this.serial || !audience.contentEl.isConnected) return;
            this.stopMirror();
            audience.clear();
            this.audienceGraph = graph;
            this.currentPath = file.path;
            this.remember({type:'graph', target:file.path}, index);
            // Keep keyboard control in the lesson while selecting the graph in the pop-out.
            if (presenter?.view.containerEl.isConnected && presenter.parent !== tabs)
                workspace.setActiveLeaf(presenter, {focus:true});
            tabs.selectTab(graph);
        } finally {
            if (this.audienceGraph !== graph && graph.containerEl.isConnected) graph.detach();
        }
    }
    send(raw,source,index) {
        const graphs = this.app.plugins.getPlugin('local-graph-links');
        const ref = graphs?.parseGraphLink?.(raw);
        if (ref) return this.run(() => graphs.openGraphLink(ref, source, 'audience'));
        const seq=++this.serial;
        return this.run(async()=>{
            const {file,subpath}=resolveTarget(this.app,raw,source);
            const sourceText=await this.app.vault.cachedRead(file);
            if(seq!==this.serial) return;
            const view=await this.screen();
            if(seq!==this.serial) return;
            const page=new Component();
            view.addChild(page);
            const body=view.contentEl.ownerDocument.createElement('article');
            body.className='ps-note markdown-preview-view markdown-rendered';
            try {
                const navigation=this.app.plugins.getPlugin('inline-verse-navigation');
                const rendered=await navigation?.presentBook?.(sourceText,file.path,body,page,subpath);
                if (!rendered) {
                    const content=anchoredSource(this.app,file,sourceText,subpath);
                    await MarkdownRenderer.render(this.app,content.slice(getFrontMatterInfo(content).contentStart),body,file.path,page);
                }
                if(seq!==this.serial || !view.contentEl.isConnected) return;
                const target=body.querySelector('.ps-destination');
                if(subpath && !target) throw Error('Could not display ' + subpath);
                this.stopMirror();
                view.clear();
                view.page=page;
                view.contentEl.append(body);
                view.contentEl.scrollTop=0;
                target?.scrollIntoView({block:'center'});
                this.currentPath=file.path;
                this.remember({type:'note', target:file.path+subpath}, index);
            } finally { if(view.page!==page) view.removeChild(page); }
        });
    }
    async mirror(index) {
        const leaf = this.sourceLeaf();
        if (!leaf) throw Error('Open the note or canvas you want to share.');
        const seq = ++this.serial;
        const audience = await this.screen();
        if (seq !== this.serial) return;
        this.stopMirror();
        audience.clear();
        this.mirroring = true;
        this.remember({type:'live'}, index);
        const panel = audience.contentEl;
        let running = true, busy = false, dirty = true;
        let lastSource, lastPath, lastText, lastTranslation, observer, pairs = [];

        const refresh = async () => {
            const current = this.sourceLeaf()?.view;
            const source = current?.contentEl;
            if (!source?.isConnected || !source.clientWidth || !source.clientHeight) return;
            const file = current.file;
            const type = current.getViewType();
            const changed = lastSource !== source || file?.path !== lastPath;
            if (changed) {
                observer?.disconnect();
                lastSource = source;
                lastPath = file?.path;
                lastText = undefined;
                pairs = [];
                dirty = true;
                audience.clear();
                if (type !== 'markdown') {
                    observer = new MutationObserver(() => { dirty = true; });
                    observer.observe(source, {subtree:true, childList:true, attributes:true, characterData:true});
                }
            }
            const stillCurrent = () => running && this.sourceLeaf()?.view === current && current.file === file;
            if (type === 'markdown') {
                const text = current.getMode() === 'source' ? current.editor.getValue() : current.getViewData();
                const navigation=this.app.plugins.getPlugin('inline-verse-navigation');
                const translation=navigation?.readers?.get(current)?.reader.code;
                if (text !== lastText || translation !== lastTranslation) {
                    const body = panel.ownerDocument.createElement('article');
                    body.className = 'ps-note markdown-preview-view markdown-rendered';
                    await this.renderMirror(audience, body, stillCurrent, async page => {
                        if (!await navigation?.presentBook?.(text,file.path,body,page,"",translation))
                            await MarkdownRenderer.render(this.app, text.slice(getFrontMatterInfo(text).contentStart), body, file.path, page);
                    });
                    if (!stillCurrent()) return;
                    lastText = text;
                    lastTranslation = translation;
                    this.currentPath = file.path;
                }
                const scroller = navigation?.readers?.get(current)?.reader.host || source.querySelector(current.getMode() === 'source' ? '.cm-scroller' : '.markdown-preview-view');
                if (scroller) {
                    const range = scroller.scrollHeight - scroller.clientHeight;
                    panel.scrollTop = range > 0 ? scroller.scrollTop / range * (panel.scrollHeight - panel.clientHeight) : 0;
                }
                return;
            }
            if (!['canvas','pdf','image','audio','video'].includes(type)) {
                panel.setText('This view has no presentation preview.');
                return;
            }
            if (dirty) {
                dirty = false;
                const frame = panel.ownerDocument.createElement('div');
                frame.className = 'ps-frame';
                const clone = source.cloneNode(true);
                clone.inert = true;
                frame.append(clone);
                const originals = Array.from(source.querySelectorAll('*'));
                const copies = Array.from(clone.querySelectorAll('*'));
                const matched = new Map(originals.map((el,i) => [el,copies[i]]));
                const cards = [];
                if (type === 'canvas') {
                    for (const node of current.canvas?.nodes?.values() || []) {
                        const container = node.contentEl || node.nodeEl?.querySelector('.canvas-node-content');
                        const copy = matched.get(container);
                        if (!copy || !container.querySelector(EDITOR_UI)) continue;
                        const data = node.getData?.() || node;
                        const textFile = data.type === 'file' && this.app.vault.getAbstractFileByPath(data.file);
                        const liveEditor = node.child?.editor || node.editor;
                        const text = liveEditor?.getValue?.() ?? data.text;
                        copy.replaceChildren();
                        const body = copy.createDiv({cls:'markdown-preview-view markdown-rendered'});
                        cards.push({body, text, textFile});
                    }
                }
                for (const editor of clone.querySelectorAll(EDITOR_UI + ',iframe,webview,.canvas-node-label[contenteditable=true],.canvas-controls,.canvas-card-menu,.canvas-selection,.canvas-node-resizer,.canvas-node-connection-point')) editor.remove();
                await this.renderMirror(audience, frame, stillCurrent, async page => {
                    for (const {body,text,textFile} of cards) {
                        const md = text ?? (textFile?.extension === 'md' ? await this.app.vault.cachedRead(textFile) : '');
                        await MarkdownRenderer.render(this.app,md.slice(getFrontMatterInfo(md).contentStart),body,textFile?.path || file.path,page);
                    }
                });
                if (!stillCurrent()) return;
                pairs = [[source,clone], ...Array.from(matched).filter(([,copy]) => clone.contains(copy))];
            }
            const clone = panel.querySelector('.ps-frame > .view-content');
            if (!clone) return;
            Object.assign(clone.style,{width:source.clientWidth+'px',height:source.clientHeight+'px',transformOrigin:'top left',transform:'scale('+Math.min(panel.clientWidth/source.clientWidth,panel.clientHeight/source.clientHeight)+')'});
            for (const [el,copy] of pairs) {
                if (copy.scrollTop !== el.scrollTop) copy.scrollTop = el.scrollTop;
                if (copy.scrollLeft !== el.scrollLeft) copy.scrollLeft = el.scrollLeft;
                if (el.tagName === 'CANVAS' && el.width && el.height) copy.getContext('2d')?.drawImage(el,0,0);
            }
        };
        const tick = async () => {
            if (busy || !running) return;
            busy = true;
            try { await refresh(); }
            catch (error) {
                if (running) { this.blank(); new Notice('Could not render the audience preview.'); console.error(error); }
            } finally { busy = false; }
        };
        const timer = setInterval(tick,160);
        this.cleanupMirror = () => { running = false; clearInterval(timer); observer?.disconnect(); pairs = []; };
        await tick();
    }
    async renderMirror(audience, element, stillCurrent, render) {
        const page = new Component();
        audience.addChild(page);
        try {
            await render(page);
            if (!stillCurrent()) return;
            audience.clear();
            audience.page = page;
            audience.contentEl.append(element);
        } finally {
            if (audience.page !== page) audience.removeChild(page);
        }
    }
    blank(index) {
        ++this.serial;
        this.stopMirror();
        const screens = this.app.workspace.getLeavesOfType(TYPE);
        screens.forEach(l=>l.view.clear?.());
        if (screens.length) this.remember({type:'blank'}, index);
    }
    closed() {
        ++this.serial;
        this.closeAudienceGraph();
        this.stopMirror();
        this.history = [];
        this.historyIndex = -1;
    }
    onunload() { this.blank(); this.app.workspace.detachLeavesOfType(TYPE); }
}
module.exports=Presentation;

// Verse lookup adapted from the vault’s inline-verse-navigation plugin.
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
function buildVerseIndex(source) {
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
    for (const m of safe.matchAll(/(?<![\w\\^])\^([1-9]\d{0,2})-([1-9]\d{0,2})(?![\w-])/g)) {
        const markerOffset = m.index ?? 0;
        const chapter = Number(m[1]);
        const verse = Number(m[2]);
        const id = `${chapter}-${verse}`;
        const candidates = verses.filter(v => v.offset > previousMarkerEnd &&
            v.offset < markerOffset &&
            v.verse === verse &&
            (v.chapter === null || v.chapter === chapter));
        const target = candidates[candidates.length - 1];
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
