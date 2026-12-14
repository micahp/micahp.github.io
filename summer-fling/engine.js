(() => {
    const STORY = window.STORY;
    const TRACKS = window.TRACKS;
    const ENDINGS = window.ENDINGS;
    const FIRST_SCENE = 'cold-open';
    const LIVE_API = 'https://gppls-daily-api.innovativehype.xyz';
    const SAVE_KEY = 'sf2sf.save.v2';
    const PREFS_KEY = 'sf2sf.prefs.v1';
    const ENDINGS_KEY = 'sf2sf.endings.v1';

    // ── Storage (never let a blocked localStorage break the game) ──────────────
    const store = {
        get(key, fallback) {
            try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
            catch { return fallback; }
        },
        set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } },
        del(key) { try { localStorage.removeItem(key); } catch { /* ignore */ } },
    };

    const prefs = Object.assign({ autoplay: true, api: '', overrides: {}, volume: 0.8 }, store.get(PREFS_KEY, {}));
    const savePrefs = () => store.set(PREFS_KEY, prefs);

    // Where the gppls-daily-api server lives. Same origin when this page is served by it.
    function apiBase() {
        const fromUrl = new URLSearchParams(location.search).get('api');
        const local = ['localhost', '127.0.0.1'].includes(location.hostname);
        const base = fromUrl || prefs.api || (location.protocol === 'file:' ? 'http://localhost:3000' : local ? '' : LIVE_API);
        return base.replace(/\/+$/, '');
    }

    // ── Soundtrack: match tracks to files on the server ───────────────────────
    let library = [];        // filenames from /audio-files
    let libraryError = null;
    const resolved = {};     // trackId -> filename

    const norm = (s) => ` ${s.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, ' ').trim()} `;

    function resolveTracks() {
        const auto = {};
        // gppls daily <n>.mp3 files, by day number (mp3 preferred over wav)
        const byDay = {};
        for (const file of library) {
            const m = /gppls daily (\d+)\.(mp3|wav)$/i.exec(file);
            if (m && (!byDay[m[1]] || /mp3$/i.test(file))) byDay[m[1]] = file;
        }
        for (const id of Object.keys(TRACKS)) if (TRACKS[id].day && byDay[TRACKS[id].day]) auto[id] = byDay[TRACKS[id].day];
        for (const file of library) {
            const n = norm(file);
            const hits = Object.keys(TRACKS).filter((id) =>
                (TRACKS[id].match || []).some((m) => n.includes(norm(m))));
            // Album-prefixed names ("summer fling - 36 questions") shouldn't all count as "Summer Fling".
            const pick = hits.length > 1 ? hits.filter((id) => id !== 'summerFling') : hits;
            for (const id of pick) if (!auto[id]) auto[id] = file;
        }
        for (const id of Object.keys(TRACKS)) {
            const override = prefs.overrides[id];
            const fixed = TRACKS[id].file;
            resolved[id] = (override && library.includes(override) && override)
                || (fixed && (library.length === 0 || library.includes(fixed)) && fixed)
                || auto[id] || null;
        }
    }

    async function loadLibrary() {
        try {
            const res = await fetch(`${apiBase()}/audio-files`);
            if (!res.ok) throw new Error(`server said ${res.status}`);
            library = await res.json();
            libraryError = null;
        } catch (err) {
            library = [];
            libraryError = err.message || String(err);
        }
        resolveTracks();
        refreshCues();
        renderSoundtrackPanel();
    }

    const trackUrl = (id) => resolved[id] && `${apiBase()}/audio/${encodeURIComponent(resolved[id])}`;

    // ── Audio player ──────────────────────────────────────────────────────────
    const audio = new Audio();
    audio.preload = 'auto';
    audio.volume = prefs.volume;
    let nowTrack = null;
    let fadeTimer = null;

    const el = (id) => document.getElementById(id);

    function fadeTo(target, ms, done) {
        clearInterval(fadeTimer);
        const start = audio.volume;
        const steps = Math.max(1, Math.round(ms / 30));
        let i = 0;
        fadeTimer = setInterval(() => {
            i += 1;
            audio.volume = Math.max(0, Math.min(1, start + (target - start) * (i / steps)));
            if (i >= steps) { clearInterval(fadeTimer); if (done) done(); }
        }, 30);
    }

    function playTrack(id) {
        const url = trackUrl(id);
        if (!url) return false;
        if (nowTrack === id && !audio.paused) return true;
        const start = () => {
            nowTrack = id;
            audio.src = url;
            audio.volume = 0;
            audio.play().then(() => fadeTo(prefs.volume, 900)).catch(() => updateBar());
            updateBar();
        };
        if (!audio.paused && audio.src) fadeTo(0, 500, start); else start();
        return true;
    }

    function togglePlay() {
        if (!audio.src) return;
        if (audio.paused) audio.play().then(() => fadeTo(prefs.volume, 300)).catch(() => {});
        else audio.pause();
    }

    const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');

    function updateBar() {
        const bar = el('nowPlaying');
        bar.hidden = !nowTrack;
        if (!nowTrack) return;
        el('npTitle').textContent = TRACKS[nowTrack].title;
        el('npToggle').textContent = audio.paused ? '▶' : '❚❚';
        el('npToggle').setAttribute('aria-label', audio.paused ? 'Play' : 'Pause');
        el('npTime').textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
        el('npProgress').style.width = audio.duration ? `${(audio.currentTime / audio.duration) * 100}%` : '0%';
        document.querySelectorAll('.cue').forEach((c) => {
            c.classList.toggle('playing', c.dataset.track === nowTrack && !audio.paused);
        });
    }

    ['play', 'pause', 'timeupdate', 'loadedmetadata', 'ended'].forEach((e) => audio.addEventListener(e, updateBar));

    // ── State ─────────────────────────────────────────────────────────────────
    let state;    // { f: flags+numbers, log: [{ id, snap, choice }] }

    const fresh = () => ({ f: JSON.parse(JSON.stringify(window.START_STATE)), log: [] });
    const save = () => store.set(SAVE_KEY, state);

    function applyEffects(f, item) {
        for (const [k, v] of Object.entries(item.fx || {})) f[k] = (f[k] || 0) + v;
        for (const k of item.set || []) f[k] = true;
    }

    // ── Rendering ─────────────────────────────────────────────────────────────
    const script = () => el('script');
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function loopMarkup(style) {
        const n = (count, cls) => Array.from({ length: count }, (_, i) => `<i class="${cls}" style="--i:${i}"></i>`).join('');
        switch (style) {
            case 'boxes': return `${n(3, 'box')}<i class="tape"></i>`;
            case 'bay': return `<i class="water"></i>${n(3, 'crane')}${n(3, 'fog')}`;
            case 'aisle': return `${n(5, 'shelf')}<i class="flicker"></i>`;
            case 'picnic': return `<i class="sun"></i><i class="hill"></i><i class="blanket"></i>${n(3, 'palm')}<i class="train"></i>`;
            case 'drivein': return `<i class="screen"></i>${n(4, 'car')}`;
            case 'phone': return `<i class="handset"></i>${n(3, 'ring')}`;
            case 'highway': return `<i class="sunset"></i>${n(3, 'turbine')}<i class="road"></i>${n(6, 'lane')}`;
            case 'desert': return `${Array.from({ length: 14 }, (_, i) => `<i class="star" style="--i:${i};top:${(i * 37) % 50 + 4}%"></i>`).join('')}<i class="moon"></i>${n(4, 'beam')}<i class="dune"></i><i class="jtree"></i>`;
            case 'dinner': return `<i class="lamp"></i><i class="glow"></i><i class="table"></i>${n(5, 'dish')}`;
            case 'playground': return `<i class="slide"></i><i class="swingset"></i><i class="swing"></i>`;
            case 'scroll': return `<i class="device"></i><i class="feed">${n(8, 'post')}</i>`;
            case 'party': return `${n(3, 'strobe')}${n(4, 'fogp')}<i class="pumpkin"></i>`;
            case 'cafeteria': return `<i class="belt"></i>${n(4, 'tray')}`;
            case 'disco': return `${n(3, 'chan')}${n(14, 'dancer')}<i class="pier"></i>`;
            case 'wave': return n(32, 'bar');
            default: return '';
        }
    }

    function cueMarkup(b) {
        const track = TRACKS[b.track];
        const title = track ? track.title : b.track;
        return `<div class="cue" data-track="${esc(b.track)}">
            <button class="cue-play" type="button"><span class="cue-icon" aria-hidden="true">▶</span>
                <span class="cue-label">PLAY</span> <span class="cue-title">${esc(title)}</span></button>
            ${b.note ? `<div class="cue-note">${esc(b.note)}</div>` : ''}
            <div class="cue-missing">Not in the library yet ·
                <a href="${window.SOUNDCLOUD.season1}" target="_blank" rel="noopener">listen on SoundCloud</a> ·
                <button type="button" class="link open-soundtrack">pick a file</button></div>
        </div>`;
    }

    function blockMarkup(b, f) {
        switch (b.t) {
            case 'slug': return `<p class="slug">${esc(b.text)}</p>`;
            case 'act': return `<p class="action">${esc(b.text)}</p>`;
            case 'prose': return `<p class="prose">${esc(b.text)}</p>`;
            case 'break': return '<p class="section-break">* * *</p>';
            case 'say': return `<div class="dialogue"><p class="who">${esc(b.who)}</p>${b.paren ? `<p class="paren">${esc(b.paren)}</p>` : ''}<p class="line">${esc(b.text)}</p></div>`;
            case 'cut': return `<p class="transition">${esc(b.text)}</p>`;
            case 'card': return `<div class="title-card"><h2>${esc(b.title)}</h2>${b.sub ? `<p>${esc(b.sub)}</p>` : ''}</div>`;
            case 'sms': return `<div class="sms ${b.dir === 'out' ? 'out' : 'in'}"><span class="sms-who">${esc(b.who)}</span><span class="sms-text">${esc(b.text)}</span></div>`;
            case 'journal': return `<div class="journal"><p class="journal-date">${esc(b.date)}</p>${b.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>`;
            case 'cue': return cueMarkup(b);
            case 'gif':
                return `<figure class="gif">${b.file
                    ? `<img src="gifs/${encodeURIComponent(b.file)}" alt="${esc(b.caption)}">`
                    : window.PIX && window.PIX.has(b.style)
                        ? `<canvas class="pix" data-scene="${esc(b.style)}" width="192" height="84" role="img" aria-label="${esc(b.caption)}"></canvas>`
                        : `<div class="loop loop-${esc(b.style)}" aria-hidden="true">${loopMarkup(b.style)}</div>`}
                    <figcaption>${esc(b.caption)}</figcaption></figure>`;
            case 'when': return b.test(f) ? b.blocks.map((x) => blockMarkup(x, f)).join('') : '';
            default: return '';
        }
    }

    function cuesIn(blocks, f) {
        const out = [];
        for (const b of blocks) {
            if (b.t === 'cue') out.push(b.track);
            if (b.t === 'when' && b.test(f)) out.push(...cuesIn(b.blocks, f));
        }
        return out;
    }

    function refreshCues() {
        document.querySelectorAll('.cue').forEach((c) => {
            c.classList.toggle('missing', !resolved[c.dataset.track]);
        });
        updateBar();
    }

    // Draw one scene. `entry.choice` is set when the reader already chose (replaying a save).
    function renderScene(entry, live) {
        const node = STORY[entry.id];
        const f = entry.snap;
        const section = document.createElement('section');
        section.className = 'scene';
        section.dataset.id = entry.id;
        if (node.act) section.dataset.act = node.act;

        const html = node.blocks.map((b) => blockMarkup(b, f)).join('');
        section.innerHTML = `<div class="blocks">${html}</div>`;
        // Stagger the blocks in so it reads like it's being typed out.
        [...section.querySelector('.blocks').children].forEach((child, i) => {
            child.style.setProperty('--d', live ? `${Math.min(i * 90, 1800)}ms` : '0ms');
        });

        const footer = document.createElement('div');
        footer.className = 'scene-footer';
        section.appendChild(footer);

        if (entry.choice !== undefined && entry.choice !== null) {
            section.dataset.done = '1';
            footer.innerHTML = entry.choiceLabel ? `<p class="chosen">▸ ${esc(entry.choiceLabel)}</p>` : '';
        } else if (node.choices) {
            const options = node.choices
                .map((c, i) => ({ c, i }))
                .filter(({ c }) => !c.if || c.if(f));
            footer.innerHTML = `<p class="decide">WHAT DO YOU DO?</p><div class="choices">${options.map(({ c, i }) => `
                <button class="choice" type="button" data-i="${i}">
                    <span class="choice-label">${esc(c.label)}</span>
                    ${c.hint ? `<span class="choice-hint">${esc(c.hint)}</span>` : ''}
                </button>`).join('')}</div>`;
            footer.querySelectorAll('.choice').forEach((btn) => btn.addEventListener('click', () => choose(entry, Number(btn.dataset.i))));
        } else if (node.credits) {
            footer.innerHTML = creditsMarkup();
            footer.querySelector('.restart').addEventListener('click', restart);
            footer.querySelector('.print').addEventListener('click', () => window.print());
        } else if (node.next) {
            footer.innerHTML = '<button class="continue" type="button">CONTINUE</button>';
            footer.querySelector('.continue').addEventListener('click', () => advance(entry));
        }

        script().appendChild(section);
        if (window.PIX) window.PIX.mount(section);
        refreshCues();
        return section;
    }

    function creditsMarkup() {
        const unlocked = store.get(ENDINGS_KEY, []);
        const heard = new Set();
        state.log.forEach((e) => cuesIn(STORY[e.id].blocks, e.snap).forEach((t) => heard.add(t)));
        const decisions = state.log.filter((e) => e.choiceLabel).length;
        return `<div class="credits">
            <p>${decisions} decisions · ${heard.size} songs in your cut · ${unlocked.length} of ${Object.keys(ENDINGS).length} endings found</p>
            <ul class="ending-list">${Object.entries(ENDINGS).map(([id, e]) => `
                <li class="${unlocked.includes(id) ? 'got' : ''}">${unlocked.includes(id) ? esc(e.title) : '? ? ?'}
                    <span>${unlocked.includes(id) ? esc(e.note) : 'locked'}</span></li>`).join('')}</ul>
            <div class="credit-actions">
                <button class="continue restart" type="button">START OVER</button>
                <button class="continue ghost print" type="button">PRINT YOUR SCREENPLAY</button>
            </div></div>`;
    }

    // ── Moving through the story ──────────────────────────────────────────────
    function enter(id, live) {
        const node = STORY[id];
        if (!node) { console.error('Missing scene', id); return; }
        const f = JSON.parse(JSON.stringify(state.log.length ? state.log[state.log.length - 1].after : state.f));
        applyEffects(f, node); // some scenes change state just by happening
        const entry = { id, snap: f, choice: null };
        state.log.push(entry);
        if (node.ending) {
            const got = store.get(ENDINGS_KEY, []);
            if (!got.includes(id)) store.set(ENDINGS_KEY, got.concat(id));
        }
        // A scene with no blocks is just routing.
        if (!node.blocks.length && node.next) {
            entry.after = f;
            entry.choice = -1;
            const nextId = typeof node.next === 'function' ? node.next(f) : node.next;
            enter(nextId, live);
            return;
        }
        entry.after = f;
        save();
        const section = renderScene(entry, live);
        updateChrome();
        if (live) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const first = cuesIn(node.blocks, f)[0];
            if (first && prefs.autoplay) playTrack(first);
        }
    }

    function lockFooter(entry, label) {
        const section = [...document.querySelectorAll('.scene')].find((s) => s.dataset.id === entry.id && !s.dataset.done);
        if (!section) return;
        section.dataset.done = '1';
        section.querySelector('.scene-footer').innerHTML = label ? `<p class="chosen">▸ ${esc(label)}</p>` : '';
    }

    function choose(entry, index) {
        const node = STORY[entry.id];
        const c = node.choices[index];
        const after = JSON.parse(JSON.stringify(entry.snap));
        applyEffects(after, c);
        entry.choice = index;
        entry.choiceLabel = c.label;
        entry.after = after;
        lockFooter(entry, c.label);
        enter(c.to, true);
    }

    function advance(entry) {
        const node = STORY[entry.id];
        entry.choice = -1;
        lockFooter(entry, '');
        enter(typeof node.next === 'function' ? node.next(entry.after) : node.next, true);
    }

    // Rebuild the page from a saved run.
    function replay(saved) {
        script().innerHTML = '';
        state = { f: saved.f, log: saved.log };
        state.log.forEach((entry) => {
            if (STORY[entry.id].blocks.length) renderScene(entry, false);
        });
        updateChrome();
    }

    function begin() {
        el('titleScreen').hidden = true;
        el('game').hidden = false;
        const saved = store.get(SAVE_KEY, null);
        if (saved && saved.log && saved.log.length && saved.log.every((e) => STORY[e.id])) {
            replay(saved);
            const last = document.querySelector('.scene:last-of-type');
            if (last) last.scrollIntoView({ block: 'start' });
        } else {
            state = fresh();
            script().innerHTML = '';
            enter(FIRST_SCENE, true);
            window.scrollTo(0, 0);
        }
    }

    function restart() {
        store.del(SAVE_KEY);
        audio.pause();
        state = fresh();
        script().innerHTML = '';
        enter(FIRST_SCENE, true);
        window.scrollTo({ top: 0 });
    }

    function updateChrome() {
        const last = state.log[state.log.length - 1];
        let actName = '';
        for (const e of state.log) if (STORY[e.id].act) actName = STORY[e.id].act;
        el('actLabel').textContent = actName;
        if (last) document.title = `${actName ? `${actName} · ` : ''}Summer Fling 2 Summer Fling`;
    }

    // ── Title screen + soundtrack panel ───────────────────────────────────────
    function renderTitle() {
        const saved = store.get(SAVE_KEY, null);
        const hasSave = saved && saved.log && saved.log.length > 1;
        el('beginBtn').textContent = hasSave ? 'CONTINUE YOUR SCREENPLAY' : 'BEGIN';
        el('newBtn').hidden = !hasSave;
        const unlocked = store.get(ENDINGS_KEY, []);
        el('titleEndings').textContent = unlocked.length
            ? `${unlocked.length} of ${Object.keys(ENDINGS).length} endings found`
            : `${Object.keys(ENDINGS).length} endings`;
        el('autoplay').checked = prefs.autoplay;
    }

    function renderSoundtrackPanel() {
        const status = el('libStatus');
        if (!status) return;
        const found = Object.values(resolved).filter(Boolean).length;
        status.textContent = libraryError
            ? `Couldn't reach ${apiBase() || 'this server'}/audio-files (${libraryError}). Cues will link to SoundCloud.`
            : `${library.length} songs on the server · ${found} of ${Object.keys(TRACKS).length} cues matched.`;
        el('apiInput').value = prefs.api;
        el('apiInput').placeholder = apiBase() || location.origin;
        const opts = ['<option value="">(none)</option>'].concat(library.map((f) => `<option>${esc(f)}</option>`)).join('');
        el('trackRows').innerHTML = Object.entries(TRACKS).map(([id, t]) => `
            <label class="track-row ${resolved[id] ? 'ok' : ''}">
                <span>${esc(t.title)}</span>
                <select data-id="${id}" ${library.length ? '' : 'disabled'}>${opts}</select>
            </label>`).join('');
        el('trackRows').querySelectorAll('select').forEach((s) => {
            s.value = resolved[s.dataset.id] || '';
            s.addEventListener('change', () => {
                prefs.overrides[s.dataset.id] = s.value;
                savePrefs();
                resolveTracks();
                refreshCues();
                s.closest('.track-row').classList.toggle('ok', !!resolved[s.dataset.id]);
                renderSoundtrackPanel();
            });
        });
    }

    function openSoundtrack() { renderSoundtrackPanel(); el('soundtrack').showModal(); }

    // ── Wire it up ────────────────────────────────────────────────────────────
    document.addEventListener('DOMContentLoaded', () => {
        renderTitle();
        loadLibrary();

        el('beginBtn').addEventListener('click', begin);
        el('newBtn').addEventListener('click', () => { store.del(SAVE_KEY); begin(); });
        el('autoplay').addEventListener('change', (e) => { prefs.autoplay = e.target.checked; savePrefs(); });
        el('restartBtn').addEventListener('click', () => { restart(); });
        el('homeBtn').addEventListener('click', () => { el('game').hidden = true; el('titleScreen').hidden = false; renderTitle(); window.scrollTo(0, 0); });
        document.querySelectorAll('.soundtrack-btn').forEach((b) => b.addEventListener('click', openSoundtrack));
        el('closeSoundtrack').addEventListener('click', () => el('soundtrack').close());
        el('apiSave').addEventListener('click', () => { prefs.api = el('apiInput').value.trim(); savePrefs(); loadLibrary(); });

        // Cue buttons live inside scenes that come and go, so listen at the top.
        document.addEventListener('click', (e) => {
            const play = e.target.closest('.cue-play');
            if (play) {
                const id = play.closest('.cue').dataset.track;
                if (nowTrack === id && audio.src) togglePlay();
                else if (!playTrack(id)) openSoundtrack();
            }
            if (e.target.closest('.open-soundtrack')) openSoundtrack();
        });

        el('npToggle').addEventListener('click', togglePlay);
        el('npSeek').addEventListener('click', (e) => {
            if (!audio.duration) return;
            const r = e.currentTarget.getBoundingClientRect();
            audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
        });
        el('npVolume').value = Math.round(prefs.volume * 100);
        el('npVolume').addEventListener('input', (e) => {
            prefs.volume = e.target.value / 100;
            clearInterval(fadeTimer);
            audio.volume = prefs.volume;
            savePrefs();
        });
    });
})();
