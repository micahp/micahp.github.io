// Pixel-art scenes for Summer Fling 2 Summer Fling.
// Each scene is drawn at 192x84 and scaled up with crisp pixels. Characters are hand-drawn
// sprites with a 1px outline, in the style of the geo ppls / Legendary Picks HQ sprite.
//
// Usage: <canvas class="pix" data-scene="boxes"> then PIX.mount(rootElement).
(function () {
    'use strict';

    const CW = 192, CH = 84, FPS = 8;
    let W = CW, H = CH; // world size for the current scene (smaller when zoomed in)
    const OUT = '#0b0910';

    // ── Cast palettes ───────────────────────────────────────────────────────
    // s skin, k eyes, h hair, b beard, j jacket/top, W sleeves, w tee, g chain, r trim, o shoe,
    // p pants, P pants shade, e glasses lens, n phone, m mug
    const COMMON = { n: '#1b1b22', N: '#8fd3ff', m: '#ece6dc', M: '#b9b0a2', t: '#9aa0a8' };
    const CAST = {
        geo:    { s: '#6e4128', k: '#140c0a', h: '#16121a', b: '#16121a', j: '#1f1d26', W: '#eeeaf2', w: '#f7f5f2', g: '#f0b93a', r: '#c8372d', o: '#f4f2ee', p: '#1b1920', P: '#2a2731' },
        wren:   { s: '#c08d68', k: '#1d1210', h: '#2b1b14', b: '#2b1b14', j: '#8fae86', W: '#8fae86', w: '#a9c79f', g: '#f2e2b0', r: '#ecebe6', o: '#f4f2ee', p: '#3d5584', P: '#33486f' },
        josie:  { s: '#8d5a38', k: '#160d0a', h: '#1c1210', b: '#1c1210', j: '#e9765c', W: '#e9765c', w: '#f39a7f', g: '#f0b93a', r: '#f4f2ee', o: '#f4f2ee', p: '#2c3049', P: '#24283d' },
        daniel: { s: '#d9a882', k: '#15100e', h: '#231a16', b: '#231a16', j: '#6c7484', W: '#6c7484', w: '#7f8798', g: '#7f8798', r: '#3a3f4b', o: '#e9e7e3', p: '#8b7b5d', P: '#776a4f', e: '#a9c9e0' },
    };

    // ── Body poses (14 wide). fam = which hair overlay, hy = head offset vs that family ──
    const HEAD_F = [
        '..............',
        '..............',
        '.....ssss.....',
        '....ssssss....',
        '....skssks....',
        '....ssssss....',
        '....ssssss....',
        '.....ssss.....',
        '......ss......',
    ];
    const LEGS_F = [
        '....pppppp....',
        '....pppppp....',
        '....ppPPpp....',
        '....pp..pp....',
        '....pp..pp....',
        '....pp..pp....',
        '....pp..pp....',
        '....pp..pp....',
        '...roo..oor...',
        '...rrr..rrr...',
    ];
    const HEAD_S = [
        '..............',
        '..............',
        '......ssss....',
        '.....ssssss...',
        '.....ssssks...',
        '.....ssssss...',
        '.....sssssss..',
        '.....ssssss...',
        '......ssss....',
        '.......ss.....',
    ];
    const POSES = {
        front: { fam: 'front', hy: 0, rows: [...HEAD_F,
            '..WWjgwwgjWW..',
            '..WWjwggwjWW..',
            '..WWjwwwwjWW..',
            '..WWjwwwwjWW..',
            '..WWjwwwwjWW..',
            '..WWjwwwwjWW..',
            '..ssjrrrrjss..',
            ...LEGS_F] },
        frontUp: { fam: 'front', hy: 0, rows: [
            '..............',
            '.ss........ss.',
            '.WW..ssss..WW.',
            '.WW.ssssss.WW.',
            '.WW.skssks.WW.',
            '..WWssssssWW..',
            '..WWssssssWW..',
            '...WWssssWW...',
            '....W.ss.W....',
            '....jgwwgj....',
            '....jwggwj....',
            '....jwwwwj....',
            '....jwwwwj....',
            '....jwwwwj....',
            '....jwwwwj....',
            '....jrrrrj....',
            ...LEGS_F] },
        tray: { fam: 'front', hy: 0, rows: [...HEAD_F,
            '..WWjgwwgjWW..',
            '..WWjwggwjWW..',
            '..WWjwwwwjWW..',
            '...WWwwwwWW...',
            '..tsstttttsst.',
            '..tttttttttt..',
            '....jrrrrj....',
            ...LEGS_F] },
        sitSlump: { fam: 'front', hy: 2, rows: [
            '..............',
            '..............',
            '..............',
            '..............',
            '.....ssss.....',
            '....ssssss....',
            '....ssssss....',
            '....skssks....',
            '....ssssss....',
            '.....ssss.....',
            '..WWjgwwgjWW..',
            '..WWjwggwjWW..',
            '..WWjwwwwjWW..',
            '...WWwwwwWW...',
            '...sWWrrWWs...',
            '..pppppppppp..',
            '..pppp..pppp..',
            '..pp......pp..',
            '..pp......pp..',
            '.roo......oor.',
            '.rrr......rrr.'] },
        side: { fam: 'side', hy: 0, rows: [...HEAD_S,
            '.....jjjjw....',
            '.....jWWjw....',
            '.....jWWjw....',
            '.....jWWjw....',
            '.....jWWjw....',
            '.....jWWjw....',
            '.....rssrr....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....rooo.....',
            '.....rrrrr....'] },
        walk: { fam: 'side', hy: 0, rows: [...HEAD_S,
            '.....jjjjw....',
            '.....jjWWw....',
            '.....jjWWw....',
            '.....jjjWWw...',
            '.....jjjjWW...',
            '.....jjjjwss..',
            '.....rrrrr....',
            '.....pppp.....',
            '....pppppp....',
            '....pp..pp....',
            '...pp....pp...',
            '...pp....pp...',
            '..pp......pp..',
            '..pp......pp..',
            '..pp......pp..',
            '.rro......roo.',
            '.rrr......rrrr'] },
        sit: { fam: 'side', hy: 0, rows: [...HEAD_S,
            '.....jjjjw....',
            '.....jWWjw....',
            '.....jWWjw....',
            '.....jjWWW....',
            '.....jjjWWss..',
            '.....rpppppp..',
            '.....ppppppp..',
            '..........pp..',
            '..........pp..',
            '..........pp..',
            '..........pp..',
            '.........rooo.',
            '.........rrrrr'] },
        mug: { fam: 'side', hy: 0, rows: [...HEAD_S,
            '.....jjjjw....',
            '.....jWWjw....',
            '.....jjWWw.m..',
            '.....jjjWWsmm.',
            '.....jjjjwsmm.',
            '.....jjjjw....',
            '.....rrrrr....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....rooo.....',
            '.....rrrrr....'] },
        phone: { fam: 'side', hy: 0, rows: [
            '..............',
            '..............',
            '......ssss....',
            '.....ssssss...',
            '.....snnsks...',
            '.....snnsss...',
            '.....snnssss..',
            '.....sssssss..',
            '......Wsss....',
            '......W.ss....',
            '.....jWjjw....',
            '.....jjjjw....',
            '.....jjjjw....',
            '.....jjjjw....',
            '.....jjjjw....',
            '.....jjjjw....',
            '.....rrrrr....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....pppp.....',
            '.....rooo.....',
            '.....rrrrr....'] },
        back: { fam: 'back', hy: 0, rows: [
            '..............',
            '..............',
            '.....ssss.....',
            '....ssssss....',
            '....ssssss....',
            '....ssssss....',
            '....ssssss....',
            '.....ssss.....',
            '......ss......',
            '..WWjjjjjjWW..',
            '..WWjjjjjjWW..',
            '..WWjjjjjjWW..',
            '..WWjjjjjjWW..',
            '..WWjjjjjjWW..',
            '..ssjrrrrjss..',
            '.pppppppppppp.',
            'pppppppppppppp'] },
    };

    // ── Hair overlays per character and view ───────────────────────────────
    const HAIR = {
        geo: {
            front: [
                '......h.h.....',
                '....hhhhhh....',
                '...hhhhhhhh...',
                '...hh....hh...',
                '...h......h...',
                '...hb....bh...',
                '...hbb..bbh...',
                '...h.bbbb.h...',
                '...h......h...',
                '...h......h...',
                '...h......h...'],
            side: [
                '....h.h.h.....',
                '....hhhhhh....',
                '...hhhhhhhh...',
                '...hhhhhh.....',
                '...hhhh.......',
                '...hhhhb......',
                '...hhhbbbb....',
                '...hh.bbbb....',
                '...hh.bbb.....',
                '...hh.........',
                '...hh.........',
                '....h.........'],
            back: [
                '.....h.h......',
                '....hhhhhh....',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hh.hh.hh...',
                '...h..h..h....',
                '...h.....h....'],
        },
        wren: {
            front: [
                '..............',
                '.....hhhh.....',
                '....hhhhhh....',
                '...hhh..hhh...',
                '...hh....hh...',
                '...hh....hh...',
                '...hh....hh...',
                '...hh....hh...',
                '...hh....hh...',
                '...hh....hh...',
                '...hh....hh...',
                '....h....h....'],
            side: [
                '..............',
                '.....hhhh.....',
                '....hhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhh......',
                '...hhhhh......',
                '...hhhhh......',
                '...hhhh.......',
                '...hhhh.......',
                '...hhhh.......',
                '...hhh........',
                '...hhh........',
                '....h.........'],
            back: [
                '..............',
                '.....hhhh.....',
                '....hhhhhh....',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '...hhhhhhhh...',
                '....hhhhhh....',
                '.....hhhh.....'],
        },
        josie: {
            front: [
                '....hhhhhh....',
                '...hhhhhhhh...',
                '..hhhhhhhhhh..',
                '..hhh....hhh..',
                '..hh......hh..',
                '..hh......hh..',
                '...h......h...'],
            side: [
                '....hhhhhh....',
                '...hhhhhhhh...',
                '..hhhhhhhhhh..',
                '..hhhhhhhh....',
                '..hhhhhh......',
                '..hhhhh.......',
                '..hhhh........',
                '...hh.........'],
            back: [
                '....hhhhhh....',
                '...hhhhhhhh...',
                '..hhhhhhhhhh..',
                '..hhhhhhhhhh..',
                '..hhhhhhhhhh..',
                '..hhhhhhhhhh..',
                '..hhhhhhhhhh..',
                '...hhhhhhhh...',
                '....hhhhhh....'],
        },
        daniel: {
            front: [
                '..............',
                '..............',
                '....hhhhhh....',
                '....hh..hh....',
                '....kekkek....'],
            side: [
                '..............',
                '..............',
                '.....hhhhh....',
                '.....hhhh.....',
                '.....hh.kek...'],
            back: [
                '..............',
                '..............',
                '.....hhhh.....',
                '....hhhhhh....',
                '....hhhhhh....',
                '....hhhhhh....',
                '....hhhhhh....',
                '.....hhhh.....'],
        },
    };

    // ── Sprite building and caching ────────────────────────────────────────
    const cache = new Map();

    function grid(who, poseName) {
        const pose = POSES[poseName];
        const rows = pose.rows.map((r) => r.split(''));
        const hair = (HAIR[who] || {})[pose.fam] || [];
        hair.forEach((line, y) => {
            const ty = y + pose.hy;
            if (!rows[ty]) return;
            [...line].forEach((ch, x) => { if (ch !== '.' && x < rows[ty].length) rows[ty][x] = ch; });
        });
        return rows;
    }

    function rotateCCW(rows) {
        const h = rows.length, w = rows[0].length;
        const out = [];
        for (let x = w - 1; x >= 0; x--) {
            const line = [];
            for (let y = 0; y < h; y++) line.push(rows[y][x]);
            out.push(line);
        }
        return out;
    }

    function sprite(who, poseName, flip, lie) {
        const key = `${who}|${poseName}|${flip ? 1 : 0}|${lie ? 1 : 0}`;
        if (cache.has(key)) return cache.get(key);
        let rows = grid(who, poseName);
        if (lie) rows = rotateCCW(rows);
        if (flip) rows = rows.map((r) => [...r].reverse());
        const h = rows.length, w = rows[0].length;
        const cv = document.createElement('canvas');
        cv.width = w + 2; cv.height = h + 2;
        const c = cv.getContext('2d');
        const pal = Object.assign({}, COMMON, CAST[who]);
        const solid = (x, y) => y >= 0 && y < h && x >= 0 && x < w && rows[y][x] !== '.';
        for (let y = -1; y <= h; y++) {
            for (let x = -1; x <= w; x++) {
                if (solid(x, y)) {
                    c.fillStyle = pal[rows[y][x]] || '#f0f';
                    c.fillRect(x + 1, y + 1, 1, 1);
                } else if (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1)) {
                    c.fillStyle = OUT;
                    c.fillRect(x + 1, y + 1, 1, 1);
                }
            }
        }
        cache.set(key, cv);
        return cv;
    }

    // ── Drawing helpers (C is the current context) ─────────────────────────
    let C = null;
    const R = (x, y, w, h, c) => { C.fillStyle = c; C.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const P = (x, y, c) => R(x, y, 1, 1, c);
    // checkerboard dither of colour c over a rect
    function D(x, y, w, h, c, phase = 0) {
        C.fillStyle = c;
        x = Math.round(x); y = Math.round(y);
        for (let j = 0; j < h; j++) for (let i = (j + x + y + phase) & 1; i < w; i += 2) C.fillRect(x + i, y + j, 1, 1);
    }
    // sparse dither (1 in 4)
    function D4(x, y, w, h, c) {
        C.fillStyle = c;
        x = Math.round(x); y = Math.round(y);
        for (let j = 0; j < h; j++) for (let i = ((j & 1) * 2 + ((x + y) & 1)) % 4; i < w; i += 4) C.fillRect(x + i, y + j, 1, 1);
    }
    function disc(cx, cy, r, c) {
        for (let y = -r; y <= r; y++) {
            const half = Math.floor(Math.sqrt(r * r - y * y) + 0.3);
            R(cx - half, cy + y, half * 2 + 1, 1, c);
        }
    }
    function glow(cx, cy, r, c) { // dithered round glow
        C.fillStyle = c;
        for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
            const d = (x * x + y * y) / (r * r);
            if (d > 1) continue;
            const keep = d < 0.35 ? ((x + y) & 1) === 0 : ((x & 1) === 0 && (y & 1) === 0);
            if (keep) C.fillRect(Math.round(cx + x), Math.round(cy + y), 1, 1);
        }
    }
    function line(x0, y0, x1, y1, c) {
        x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
        const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
        const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
        let err = dx + dy;
        for (let i = 0; i < 400; i++) {
            P(x0, y0, c);
            if (x0 === x1 && y0 === y1) break;
            const e2 = 2 * err;
            if (e2 >= dy) { err += dy; x0 += sx; }
            if (e2 <= dx) { err += dx; y0 += sy; }
        }
    }
    // stepped sky: list of colours top to bottom, dithered seams
    function sky(y0, y1, cols) {
        const n = cols.length, h = (y1 - y0) / n;
        cols.forEach((c, i) => R(0, y0 + Math.round(i * h), W, Math.ceil(h) + 1, c));
        cols.forEach((c, i) => { if (i) D(0, y0 + Math.round(i * h) - 2, W, 2, c); });
    }
    function rng(seed) {
        return function () {
            seed |= 0; seed = seed + 0x6D2B79F5 | 0;
            let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
            t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    }
    function stars(n, y1, seed, t, c = '#ffffff') {
        const r = rng(seed);
        for (let i = 0; i < n; i++) {
            const x = Math.floor(r() * W), y = Math.floor(r() * y1), tw = r();
            if (Math.floor(t * 2 + tw * 7) % 7 !== 0) P(x, y, c);
        }
    }
    // put a character: cx = centre x, by = y of the bottom (feet) pixel row
    function put(who, pose, cx, by, opts = {}) {
        const s = sprite(who, pose, !!opts.flip, !!opts.lie);
        C.drawImage(s, Math.round(cx - s.width / 2), Math.round(by - s.height + 1));
        return { x: Math.round(cx - s.width / 2), y: Math.round(by - s.height + 1), w: s.width, h: s.height };
    }

    // ── 3x5 pixel font ─────────────────────────────────────────────────────
    const FONT = {
        A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111',
        F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010',
        K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010',
        P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010',
        U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010',
        Z: '111001010100111', 0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110',
        4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111',
        9: '111101111001110', ':': '000010000010000', '!': '010010010000010', '?': '110001010000010', '.': '000000000000010',
        "'": '010010000000000', '-': '000000111000000', ' ': '000000000000000', '<': '001010100010001', '3': '110001010001110',
    };
    function text(str, x, y, c) {
        [...String(str).toUpperCase()].forEach((ch, i) => {
            const g = FONT[ch] || FONT[' '];
            for (let k = 0; k < 15; k++) if (g[k] === '1') P(x + i * 4 + (k % 3), y + Math.floor(k / 3), c);
        });
    }
    function bubble(x, y, str, opts = {}) {
        const w = opts.w || str.length * 4 + 3, h = 9;
        R(x - 1, y - 1, w + 2, h + 2, OUT);
        R(x, y, w, h, '#fffdf6');
        // tail
        const tx = opts.tail === 'right' ? x + w - 4 : x + 3;
        R(tx, y + h, 2, 1, '#fffdf6'); P(tx - 1, y + h, OUT); P(tx + 2, y + h, OUT);
        P(tx + (opts.tail === 'right' ? 1 : 0), y + h + 1, OUT);
        if (opts.heart) heart(x + 2, y + 2, '#e5484d');
        else text(str, x + 2, y + 2, '#2a2230');
    }
    function heart(x, y, c) {
        ['01010', '11111', '11111', '01110', '00100'].forEach((r, j) => [...r].forEach((b, i) => { if (b === '1') P(x + i, y + j, c); }));
    }
    function note(x, y, c) {
        R(x + 2, y, 1, 4, c); P(x + 3, y, c); P(x + 3, y + 1, c); R(x, y + 3, 2, 2, c); P(x + 2, y + 4, c);
    }

    // ── Props ──────────────────────────────────────────────────────────────
    function box(x, y, w, h, tape = true) {
        R(x - 1, y - 1, w + 2, h + 2, OUT);
        R(x, y, w, h, '#b98a55');
        R(x, y, w, 2, '#d0a36c');
        R(x + w - 2, y, 2, h, '#9a6f40');
        if (tape) R(x + Math.floor(w / 2) - 1, y, 3, h, '#e7d6a8');
        R(x + 2, y + h - 4, Math.min(8, w - 6), 1, '#6b4a2a');
    }
    function car(x, y, body, opts = {}) {
        // side view, 46 wide x 15 tall, front on the right unless flip
        const glass = opts.glass || '#25304a';
        R(x - 1, y + 4, 48, 10, OUT);
        R(x + 9, y - 1, 26, 7, OUT);
        R(x, y + 5, 46, 8, body);
        R(x + 10, y, 24, 6, body);
        R(x + 12, y + 1, 9, 4, glass);
        R(x + 23, y + 1, 9, 4, glass);
        R(x, y + 9, 46, 1, 'rgba(0,0,0,.25)');
        const fx = opts.flip ? x : x + 44, bx = opts.flip ? x + 44 : x;
        R(fx, y + 6, 2, 2, '#ffe9a8');
        R(bx, y + 6, 2, 2, '#d43a3a');
        [x + 9, x + 36].forEach((wx) => { disc(wx, y + 13, 3, OUT); disc(wx, y + 13, 2, '#2a2830'); P(wx, y + 13, '#8a8794'); });
        return { fx, bx };
    }
    function turbine(x, y, h, a, c = '#d9d2df') {
        R(x, y, 1, h, c);
        for (let k = 0; k < 3; k++) {
            const ang = a + k * 2.094;
            line(x, y, x + Math.cos(ang) * 8, y + Math.sin(ang) * 8, c);
        }
        P(x, y, '#ffffff');
    }
    function bigSlide(base, top, rail) {
        // tower at left, a long slide curving down to the right
        R(16, 18, 2, 52, '#3b3f52'); R(34, 18, 2, 52, '#3b3f52');
        R(14, 16, 24, 3, '#3b3f52');
        for (let y = 24; y < 68; y += 6) R(18, y, 16, 1, '#4c5168');
        for (let i = 0; i <= 60; i++) {
            const u = i / 60;
            const px = (1 - u) * (1 - u) * 36 + 2 * (1 - u) * u * 70 + u * u * 156;
            const py = (1 - u) * (1 - u) * 20 + 2 * (1 - u) * u * 70 + u * u * 66;
            R(px, py + 2, 3, 3, base);
            R(px, py, 3, 2, top);
            P(px, py - 1, rail);
        }
    }
    function slidePoint(u) {
        return {
            x: (1 - u) * (1 - u) * 36 + 2 * (1 - u) * u * 70 + u * u * 156,
            y: (1 - u) * (1 - u) * 20 + 2 * (1 - u) * u * 70 + u * u * 66,
        };
    }
    function mini(x, y, body, head, phones) {
        // a tiny background person, 5x12
        R(x - 1, y - 1, 7, 14, OUT);
        R(x + 1, y, 3, 3, head);
        R(x, y + 3, 5, 5, body);
        R(x + 1, y + 8, 1, 4, '#2a2731'); R(x + 3, y + 8, 1, 4, '#2a2731');
        if (phones) { P(x, y + 1, phones); P(x + 4, y + 1, phones); R(x + 1, y - 1, 3, 1, phones); }
    }
    function steam(x, y, t) {
        const f = Math.floor(t * 3);
        for (let k = 0; k < 3; k++) {
            const yy = y - k * 2 - (f % 2);
            P(x + ((k + f) % 2), yy, 'rgba(255,255,255,.75)');
        }
    }
    const SKINS = ['#6e4128', '#c08d68', '#8d5a38', '#d9a882', '#4f2f1f', '#e2b48f'];
    const SHIRTS = ['#3e6fa8', '#c94f4f', '#e0b84a', '#5b9a6a', '#8b5fb0', '#d9d4c8', '#2c2c36', '#e07a3c'];

    // ── Scenes ─────────────────────────────────────────────────────────────
    const SCENES = {

        // Austin. Packing night. He sits down on the air mattress and gives up. (2x close-up)
        boxes: { zoom: 2, draw(t) {
            R(0, 0, W, 31, '#2f2735');
            for (let x = 3; x < W; x += 8) R(x, 0, 1, 31, '#33293a');
            R(0, 31, W, 11, '#4a3628'); R(0, 31, W, 1, '#5e4636');
            for (let x = 0; x < W; x += 12) R(x, 32, 1, 10, '#3b2a1f');
            // window
            R(3, 3, 20, 17, '#4d4256'); R(4, 4, 18, 15, '#141a36');
            const r = rng(7);
            for (let i = 0; i < 7; i++) { const bx = 4 + Math.floor(r() * 15), bh = 3 + Math.floor(r() * 8); R(bx, 19 - bh, 3, bh, '#0c1026'); if (Math.floor(t + i) % 5) P(bx + 1, 20 - bh, '#f3d27a'); }
            R(12, 4, 1, 15, '#4d4256');
            // bulb
            R(50, 0, 1, 5, '#111'); glow(50, 6, 16, 'rgba(255,214,150,.07)'); disc(50, 6, 1, '#ffe7a8');
            // boxes
            box(74, 17, 14, 14); box(84, 22, 12, 9); box(77, 7, 10, 10, false); box(2, 24, 12, 7); box(4, 18, 8, 6, false);
            // suitcase that won't close, clothes hanging out
            R(15, 25, 13, 7, OUT); R(16, 26, 11, 5, '#2a3550'); R(16, 26, 11, 1, '#3c4a6d');
            R(17, 24, 3, 2, '#e07a3c'); R(21, 23, 3, 3, '#f2f0ee'); R(25, 24, 2, 2, '#3e6fa8');
            // air mattress
            const cyc = t % 9;
            const lying = cyc > 4;
            const sag = lying ? 1 : 0;
            R(28, 31, 44, 7, OUT);
            R(29, 32 + sag, 42, 5 - sag, '#7088ab'); R(29, 32 + sag, 42, 1, '#93aacb');
            for (let x = 33; x < 70; x += 6) R(x, 34 + sag, 1, 3, '#5f7698');
            const breath = Math.floor(t / 1.3) % 2;
            if (!lying) {
                put('geo', 'sitSlump', 50, 35 + breath);
            } else {
                put('geo', 'side', 50, 39 + (breath ? 0 : 1), { lie: true });
            }
            // the sigh when he flops back
            if (cyc > 4 && cyc < 5.6) {
                const k = Math.floor((cyc - 4) * 5);
                D(38 - k, 20 - k, 3, 2, 'rgba(240,240,255,.85)');
            }
            if (cyc > 6) { const z = Math.floor((cyc - 6) * 2); text('Z', 46 + z, 16 - z * 2, 'rgba(255,255,255,.55)'); }
        } },

        // China Basin. Rolling a suitcase in, fog over the bay.
        bay(t) {
            sky(0, 40, ['#7f92aa', '#93a5bb', '#a9b8c8']);
            // bay bridge
            R(0, 34, W, 1, '#566479');
            [30, 78, 126].forEach((x) => { R(x, 20, 2, 15, '#566479'); line(x, 20, x + 24, 33, '#6b7a8f'); line(x + 1, 20, x - 23, 33, '#6b7a8f'); });
            // water
            R(0, 36, W, 22, '#3d5670');
            const o = Math.floor(t * 6) % 24;
            for (let y = 38; y < 58; y += 4) for (let x = -24 + ((y * 7) % 24); x < W; x += 24) R(x + o, y, 7, 1, '#57728e');
            // cranes
            [[150, 14], [172, 18]].forEach(([x, y], i) => {
                R(x, y, 3, 22, '#2b3445'); R(x - 10, y, 24, 2, '#2b3445'); line(x + 1, y, x + 12, y + 2, '#2b3445');
                if (Math.floor(t * 1.3 + i * 0.6) % 2) { P(x + 1, y - 1, '#ff4b3e'); glow(x + 1, y - 1, 3, 'rgba(255,75,62,.5)'); }
            });
            // waterfront walk
            R(0, 58, W, 26, '#9a978f');
            R(0, 58, W, 2, '#b5b1a7');
            for (let x = 0; x < W; x += 16) R(x, 60, 1, 24, '#8a8780');
            // Geo with the suitcase
            const x = ((t * 16) % 240) - 24;
            const pose = Math.floor(t * 4) % 2 ? 'walk' : 'side';
            R(x - 15, 71, 8, 10, OUT); R(x - 14, 72, 6, 8, '#2a3550'); R(x - 14, 72, 6, 1, '#3c4a6d');
            line(x - 9, 71, x - 2, 66, '#555');
            P(x - 13, 81, '#222'); P(x - 9, 81, '#222');
            put('geo', pose, x, 81);
            // fog
            for (let i = 0; i < 3; i++) {
                const fx = ((t * (6 + i * 2) + i * 80) % 300) - 100;
                for (let k = 0; k < 6; k++) D(fx + k * 3, 14 + i * 12 + k, 70 - k * 6, 2, 'rgba(232,238,244,.55)', k);
            }
        },

        // Whole Foods. Two British accents and a cart.
        aisle(t) {
            R(0, 0, W, 58, '#dcdfd5');
            const flick = Math.floor(t * FPS) % 41 < 2;
            for (let x = 8; x < W; x += 46) { R(x, 2, 30, 2, flick ? '#c9c9b8' : '#fffbe6'); glow(x + 15, 4, 10, 'rgba(255,255,230,.25)'); }
            const off = (t * 14) % 96;
            const r = rng(3);
            const items = [];
            for (let i = 0; i < 40; i++) items.push([SHIRTS[Math.floor(r() * SHIRTS.length)], 3 + Math.floor(r() * 4), 4 + Math.floor(r() * 4)]);
            [16, 30, 44].forEach((sy, row) => {
                R(0, sy, W, 2, '#8a7b65');
                let x = -off - row * 7;
                let i = row * 9;
                while (x < W) {
                    const [c, w, h] = items[i % items.length];
                    R(x, sy - h, w, h, c); R(x, sy - h, w, 1, 'rgba(255,255,255,.35)');
                    x += w + 2; i++;
                }
            });
            R(0, 58, W, 26, '#c9c5b8');
            for (let x = -((t * 14) % 16); x < W; x += 16) R(x, 58, 1, 26, '#b9b5a8');
            R(0, 70, W, 1, '#b9b5a8');
            const pose = Math.floor(t * 4) % 2 ? 'walk' : 'side';
            const pose2 = Math.floor(t * 4) % 2 ? 'side' : 'walk';
            put('wren', pose2, 70, 81);
            put('geo', pose, 90, 81);
            // cart
            R(100, 62, 26, 12, OUT);
            for (let x = 101; x < 125; x += 3) R(x, 63, 1, 10, '#a9b2bc');
            for (let y = 63; y < 73; y += 3) R(101, y, 24, 1, '#a9b2bc');
            R(96, 60, 6, 1, '#555'); line(101, 74, 106, 79, '#777');
            R(104, 64, 5, 4, '#e5484d'); R(112, 64, 6, 5, '#f2e05a'); R(118, 66, 4, 4, '#84b46b');
            [104, 122].forEach((wx) => { disc(wx, 80, 1, '#333'); });
            // accents
            const phase = Math.floor(t / 2.2) % 4;
            if (phase === 0) bubble(54, 40, 'CHEERS', { tail: 'right' });
            if (phase === 2) bubble(84, 40, 'BRILLIANT', {});
        },

        // Dolores Park. 36 questions at sunset. The J-Church goes by.
        picnic(t) {
            sky(0, 46, ['#f8c97e', '#f4a96c', '#ec8a62', '#d66c6d', '#b25a78']);
            const sy = 18 + ((t * 0.8) % 16);
            disc(150, Math.round(sy), 7, '#ffe7a8');
            glow(150, Math.round(sy), 13, 'rgba(255,231,168,.35)');
            const r = rng(11);
            for (let x = 0; x < W; x += 6) { const h = 4 + Math.floor(r() * 12); R(x, 42 - h, 6, h + 4, '#8a5470'); }
            // train
            const tx = W + 30 - ((t * 30) % 320);
            R(tx - 1, 37, 44, 9, OUT); R(tx, 38, 42, 7, '#d5d0c8'); R(tx, 42, 42, 1, '#b8312f');
            for (let k = 0; k < 6; k++) R(tx + 3 + k * 7, 39, 4, 2, '#2b3442');
            R(tx + 20, 30, 1, 7, '#333'); line(tx + 18, 30, tx + 24, 30, '#333');
            // palms
            [[22, 20], [176, 24]].forEach(([x, y]) => {
                for (let k = 0; k < 26; k++) P(x + Math.round(Math.sin(k / 8) * 2), y + k, '#3b2a3a');
                [[-8, 3], [8, 3], [-6, -2], [6, -2], [0, -4]].forEach(([dx, dy]) => line(x, y, x + dx, y + dy + 2, '#3b2a3a'));
            });
            // hill
            R(0, 46, W, 38, '#5f8b4b');
            D(0, 46, W, 3, '#77a35c');
            for (let x = 3; x < W; x += 7) P(x, 52 + (x % 5), '#6f9c57');
            // blanket
            for (let y = 66; y < 78; y++) for (let x = 56 - (y - 66); x < 132 - (y - 66); x++) {
                P(x, y, (Math.floor(x / 3) + Math.floor(y / 3)) & 1 ? '#d9482b' : '#f6e7d2');
            }
            const lean = (t % 8) > 4 ? 1 : 0;
            put('wren', 'back', 84 + lean, 72);
            put('geo', 'back', 102, 72);
            disc(66, 72, 1, '#f2e05a'); disc(70, 74, 1, '#f2e05a');
            R(118, 70, 6, 3, '#2e4f8a'); R(118, 73, 6, 1, '#f6e7d2'); R(110, 72, 6, 3, '#2e4f8a');
        },

        // Drive-in, San Jose. She leans on his shoulder.
        drivein(t) {
            R(0, 0, W, H, '#0e0f2a');
            stars(40, 30, 5, t);
            // screen
            R(36, 3, 120, 36, '#2b2b33');
            const scene = Math.floor(t / 1.5) % 4;
            const pal = [['#e9b46b', '#7a4b3a'], ['#5d8fc9', '#22314d'], ['#d86a7a', '#3c2033'], ['#9ccf8f', '#284a35']][scene];
            R(38, 5, 116, 32, pal[0]);
            R(38, 27, 116, 10, pal[1]);
            R(70 + scene * 8, 15, 6, 12, pal[1]); disc(73 + scene * 8, 13, 3, pal[1]);
            if (Math.floor(t * FPS) % 13 === 0) D(38, 5, 116, 32, 'rgba(255,255,255,.4)');
            R(94, 39, 4, 18, '#2b2b33');
            // other cars
            R(0, 56, W, 28, '#15131c');
            [[4, '#3a3550'], [150, '#40364a']].forEach(([x, c]) => { R(x, 48, 38, 10, c); R(x + 6, 42, 24, 7, c); R(x + 8, 43, 20, 5, pal[1]); });
            // heads in our rear window
            const lean = (t % 10) > 4;
            put('geo', 'back', 106, 64);
            put('wren', 'back', lean ? 92 : 88, lean ? 65 : 64);
            // our car, from behind
            R(55, 47, 82, 2, OUT);
            R(55, 47, 4, 18, '#6b2f3c'); R(133, 47, 4, 18, '#6b2f3c');
            R(55, 45, 82, 3, '#6b2f3c');
            D(59, 48, 74, 16, 'rgba(120,150,220,.12)');
            R(52, 64, 88, 20, OUT);
            R(53, 65, 86, 19, '#7a3644');
            R(53, 65, 86, 2, '#94485a');
            R(56, 69, 12, 4, '#ff4b4b'); R(124, 69, 12, 4, '#ff4b4b');
            R(84, 72, 24, 7, '#e8e4d8'); text('SF', 91, 73, '#2a2a5a');
        },

        // The sublet floor. No couch. Phone glow. (2x close-up)
        phone: { zoom: 2, draw(t) {
            R(0, 0, W, 32, '#1c1a2a');
            R(0, 32, W, 10, '#29233a');
            for (let x = 0; x < W; x += 14) R(x, 32, 1, 10, '#221d31');
            R(66, 4, 24, 16, '#3a3550'); R(67, 5, 22, 14, '#202a52');
            const r = rng(9);
            for (let i = 0; i < 6; i++) { const bx = 67 + Math.floor(r() * 19), bh = 3 + Math.floor(r() * 7); R(bx, 19 - bh, 3, bh, '#141a38'); if ((Math.floor(t) + i) % 4) P(bx + 1, 20 - bh, '#f3d27a'); }
            R(77, 5, 1, 14, '#3a3550');
            box(78, 30, 12, 8);
            R(66, 38, 6, 2, '#f2f0ee'); R(66, 38, 2, 2, '#c8372d');
            const s = put('geo', 'side', 36, 41, { lie: true });
            // phone held up over his face
            const px = s.x + 6, py = s.y - 8;
            line(s.x + 11, s.y + 5, px + 3, py + 5, '#eeeaf2');
            R(px - 1, py - 1, 8, 6, OUT); R(px, py, 6, 4, '#1b1b22');
            const ring = Math.floor(t * 3) % 2;
            R(px + 1, py + 1, 4, 2, ring ? '#8fd3ff' : '#a0f0c8');
            glow(px + 3, py + 6, 9, 'rgba(143,211,255,.3)');
            if (ring && (t % 4) < 2) { P(px + 8, py - 1, '#8fd3ff'); P(px + 9, py - 2, '#8fd3ff'); P(px - 2, py - 1, '#8fd3ff'); P(px - 3, py - 2, '#8fd3ff'); }
        } },

        // The office. A pull request that won't land. (2x close-up)
        office: { zoom: 2, draw(t) {
            R(0, 0, W, 34, '#e9e4d8');
            R(0, 2, W, 14, '#5f6b78'); R(1, 3, W - 2, 12, '#a9c6dd'); D(1, 3, W - 2, 4, '#bcd4e6');
            const r = rng(21);
            for (let x = 1; x < W - 1; x += 5) { const h = 2 + Math.floor(r() * 8); R(x, 15 - h, 4, h, '#8aa3b8'); }
            R(32, 2, 1, 14, '#5f6b78'); R(64, 2, 1, 14, '#5f6b78');
            R(0, 34, W, 8, '#8d8a85');
            // desk
            R(30, 28, 66, 2, '#c8b49a'); R(30, 30, 66, 1, '#a8937a'); R(34, 31, 1, 11, '#7a6a58');
            // monitor with code
            R(52, 8, 28, 19, OUT); R(53, 9, 26, 17, '#1d1f27'); R(54, 10, 24, 14, '#10131d');
            const sc = Math.floor(t * 4);
            const cols = ['#7ec7ff', '#f2c14e', '#c792ea', '#9ccf8f', '#f78c6c'];
            C.save(); C.beginPath(); C.rect(54, 10, 24, 14); C.clip();
            for (let i = 0; i < 8; i++) {
                const n = i + Math.floor(sc / 2), rr = rng(n * 13);
                R(55 + Math.floor(rr() * 3) * 2, 11 + i * 2 - (sc % 2), 5 + Math.floor(rr() * 12), 1, cols[n % cols.length]);
            }
            C.restore();
            R(64, 27, 4, 1, '#2a2c35');
            R(73, 10, 5, 5, '#f2e05a'); R(74, 12, 3, 1, '#8a7a2a');
            R(55, 27, 16, 1, '#4a4c57');
            R(84, 23, 4, 5, '#ece6dc'); R(88, 24, 1, 2, '#ece6dc'); R(85, 24, 2, 1, '#7a5a3a');
            steam(86, 20, t);
            // chair + Geo typing
            R(26, 34, 14, 2, '#2a2a33'); R(32, 36, 2, 5, '#2a2a33'); R(24, 20, 2, 16, '#2a2a33');
            const s = put('geo', 'sit', 38, 42);
            if (Math.floor(t * 6) % 2) P(s.x + 12, s.y + 15, '#87553a');
            if ((t % 6) > 4.5) bubble(14, 3, '...', {});
        } },

        // Tea time with Daniel. (2x close-up)
        tea: { zoom: 2, draw(t) {
            R(0, 0, W, H, '#efe7da');
            R(0, 0, W, 8, '#b88c5a');
            for (let x = 0; x < W; x += 16) { R(x, 0, 1, 8, '#9a7346'); R(x + 13, 4, 1, 2, '#e0c08a'); }
            for (let y = 10; y < 24; y += 3) R(0, y, W, 1, '#dcd4c6');
            for (let x = 0; x < W; x += 5) R(x, 10, 1, 14, '#dcd4c6');
            R(0, 24, W, 2, '#6f7d83'); R(0, 26, W, 16, '#a87e50');
            for (let x = 0; x < W; x += 16) R(x, 26, 1, 16, '#8d673d');
            R(4, 18, 7, 6, OUT); R(5, 19, 5, 5, '#cfd5da'); R(6, 17, 2, 1, '#333');
            R(80, 18, 12, 6, '#3f7a5a'); text('TEA', 80, 19, '#f6efdc');
            put('geo', 'mug', 38, 42);
            put('daniel', 'mug', 58, 42, { flip: true });
            steam(48, 24, t); steam(49, 24, t + 0.4);
            const phase = Math.floor(t / 2) % 4;
            if (phase === 0) bubble(58, 2, 'SO?', { tail: 'left' });
            if (phase === 1) bubble(22, 2, 'MAN.', { tail: 'right' });
            if (phase === 2) bubble(30, 2, '', { tail: 'right', heart: true, w: 9 });
            if (phase === 3) bubble(58, 2, 'HMM', { tail: 'left' });
        } },

        // Shoulder of the I-10. Hazards on. He calls Wren. Josie waits in the car.
        roadside(t) {
            sky(0, 48, ['#2c2350', '#4d2c60', '#8a3d68', '#d0645f', '#f2a364']);
            disc(150, 47, 9, '#ffd28a');
            R(0, 40, W, 10, '#3a2a4a');
            const r = rng(4);
            for (let x = 0; x < W; x += 4) { const h = Math.floor(r() * 8); R(x, 40 - h, 4, h, '#3a2a4a'); }
            [[18, 22, 0], [44, 26, 1], [172, 24, 2], [120, 30, 3]].forEach(([x, y, i]) => turbine(x, y, 44 - y, t * 1.6 + i, '#cfc6d8'));
            R(0, 48, W, 36, '#8a5a4a');
            D(0, 48, W, 2, '#a06a54');
            R(0, 54, W, 12, '#2e2b33'); for (let x = 4; x < W; x += 16) R(x, 59, 8, 1, '#e8d37a');
            R(0, 66, W, 2, '#d8d2c4');
            // Josie in the passenger seat
            const c = car(96, 57, '#cdd0d6', { flip: true, glass: '#3a4766' });
            C.save(); C.beginPath(); C.rect(108, 58, 9, 4); C.clip();
            put('josie', 'side', 113, 80, { flip: true });
            C.restore();
            D(108, 58, 9, 4, 'rgba(150,170,210,.35)');
            if (Math.floor(t * 2) % 2) {
                R(c.fx - 1, 62, 2, 2, '#ffb02e'); R(c.bx + 1, 62, 2, 2, '#ffb02e');
                glow(c.fx, 63, 5, 'rgba(255,176,46,.6)'); glow(c.bx + 2, 63, 5, 'rgba(255,176,46,.6)');
            }
            put('geo', 'phone', 82, 80, { flip: true });
        },

        // I-10 East. Desert going by.
        highway(t) {
            sky(0, 50, ['#3a2a5c', '#6a3a6a', '#b4556a', '#e98462', '#f6b56c']);
            disc(160, 48, 8, '#ffe0a0');
            const o1 = (t * 4) % 64;
            for (let x = -o1; x < W + 64; x += 64) {
                for (let k = 0; k < 32; k++) R(x + k, 50 - (16 - Math.abs(16 - k)) * 0.7, 1, 12, '#4a325a');
                for (let k = 0; k < 32; k++) R(x + 32 + k, 50 - (16 - Math.abs(16 - k)) * 0.4, 1, 12, '#53375e');
            }
            const o2 = (t * 14) % 60;
            for (let x = -o2; x < W + 60; x += 60) turbine(x + 20, 30, 20, t * 2 + x, '#d8cfe0');
            R(0, 50, W, 34, '#9a6a52');
            D(0, 50, W, 3, '#b07a5c');
            R(0, 60, W, 14, '#2e2b33');
            const o3 = (t * 80) % 24;
            for (let x = -o3; x < W; x += 24) R(x, 67, 10, 1, '#e8d37a');
            R(0, 74, W, 2, '#d8d2c4');
            const o4 = (t * 50) % 70;
            for (let x = -o4; x < W + 70; x += 70) { R(x + 40, 76, 2, 6, '#3d6a44'); R(x + 38, 78, 2, 2, '#3d6a44'); R(x + 42, 77, 2, 2, '#3d6a44'); }
            const b = Math.floor(t * 4) % 2;
            car(68, 52 + b, '#cdd0d6', { glass: '#3a4766' });
            C.save(); C.beginPath(); C.rect(80, 53 + b, 9, 4); C.rect(91, 53 + b, 9, 4); C.clip();
            put('josie', 'side', 85, 75 + b);
            put('geo', 'side', 95, 75 + b);
            C.restore();
            D(80, 53 + b, 9, 4, 'rgba(150,170,210,.3)'); D(91, 53 + b, 9, 4, 'rgba(150,170,210,.3)');
            if (b) { P(66, 64, '#bbb'); P(63, 63, '#bbb'); }
        },

        // Joshua Tree. The show. Josie dancing. Geo looking at the moon.
        desert(t) {
            R(0, 0, W, H, '#0b0a24');
            stars(60, 50, 12, t);
            disc(26, 12, 6, '#f3efd8'); disc(29, 10, 6, '#0b0a24');
            // stage
            R(66, 34, 60, 22, '#1a1838'); R(72, 26, 48, 10, '#1a1838'); R(80, 20, 32, 7, '#1a1838');
            for (let i = 0; i < 8; i++) P(70 + i * 7, 35, Math.floor(t * 4 + i) % 3 ? '#ff6ad5' : '#6af0ff');
            glow(96, 44, 16, 'rgba(255,106,213,.25)');
            // beams
            const cols = ['rgba(255,106,213,.22)', 'rgba(106,240,255,.22)', 'rgba(180,130,255,.22)'];
            for (let i = 0; i < 3; i++) {
                const a = -1.57 + Math.sin(t * 1.1 + i * 2) * 0.8;
                C.fillStyle = cols[i];
                C.beginPath(); C.moveTo(96, 22);
                C.lineTo(96 + Math.cos(a - 0.08) * 90, 22 + Math.sin(a - 0.08) * 90);
                C.lineTo(96 + Math.cos(a + 0.08) * 90, 22 + Math.sin(a + 0.08) * 90);
                C.fill();
            }
            // joshua tree
            R(14, 36, 3, 30, '#18132a'); line(15, 46, 7, 36, '#18132a'); line(15, 44, 24, 32, '#18132a');
            [[7, 35], [24, 31], [15, 34]].forEach(([x, y]) => { disc(x, y, 2, '#18132a'); });
            // crowd
            const r = rng(31);
            for (let i = 0; i < 26; i++) {
                const x = Math.floor(r() * W), bob = Math.floor(t * 4 + r() * 4) % 2;
                R(x, 60 + bob, 6, 24, '#140f24'); disc(x + 3, 58 + bob, 3, '#140f24');
            }
            D(0, 56, W, 10, 'rgba(180,140,120,.15)');
            const beat = Math.floor(t * 2.5) % 2;
            put('josie', beat ? 'frontUp' : 'front', 92, 86 + beat);
            put('geo', 'side', 140, 86, { flip: true });
        },

        // Palo Alto. A sunny street. The houses are smaller than you'd think.
        paloalto(t) {
            sky(0, 50, ['#7cc6f6', '#96d3f8', '#b6e2fb', '#d4effc']);
            disc(170, 12, 7, '#fff3b0');
            if (Math.floor(t * 2) % 2) { [[-11, 0], [11, 0], [0, -11], [0, 11], [-8, -8], [8, 8], [8, -8], [-8, 8]].forEach(([dx, dy]) => P(170 + dx, 12 + dy, '#fff3b0')); }
            // trees behind
            disc(64, 30, 14, '#4f8a43'); disc(56, 34, 10, '#5d9a4e'); R(63, 40, 3, 18, '#5a3e2a');
            // small houses
            [[6, '#f1d9b5', '#a0503c'], [76, '#cfe3d8', '#6d5a7a'], [138, '#f4c9c0', '#8a5a3c']].forEach(([x, wall, roof]) => {
                R(x, 38, 48, 20, OUT); R(x + 1, 39, 46, 19, wall);
                for (let k = 0; k < 10; k++) R(x - 2 + k * 2, 38 - k, 52 - k * 4, 1, roof);
                R(x + 6, 44, 10, 8, '#7fb8d8'); R(x + 10, 44, 1, 8, wall); R(x + 6, 47, 10, 1, wall);
                R(x + 30, 44, 8, 14, '#6b4a3a'); P(x + 36, 51, '#f2e05a');
            });
            // lemon tree
            disc(126, 46, 7, '#3f7a3a'); R(125, 52, 2, 6, '#5a3e2a');
            [[122, 44], [129, 47], [125, 41], [131, 43]].forEach(([x, y]) => P(x, y, '#f7e35a'));
            R(0, 58, W, 6, '#7cbf5a'); D(0, 58, W, 2, '#93cf6c');
            R(0, 64, W, 9, '#ddd6c7'); for (let x = 0; x < W; x += 14) R(x, 64, 1, 9, '#c9c1b0');
            R(0, 73, W, 2, '#b5ada0'); R(0, 75, W, 9, '#6d6b70');
            // bike
            disc(178, 68, 3, OUT); disc(170, 68, 3, OUT); disc(178, 68, 2, '#ddd6c7'); disc(170, 68, 2, '#ddd6c7'); line(170, 68, 175, 63, '#3e6fa8'); line(175, 63, 178, 68, '#3e6fa8');
            const x = ((t * 10) % 230) - 20;
            const pose = Math.floor(t * 4) % 2 ? 'walk' : 'side';
            put('wren', pose, x + 12, 72);
            put('geo', pose === 'walk' ? 'side' : 'walk', x, 72);
        },

        // The giant slide at night. Two people on a slide built for one.
        'slide-night'(t) {
            R(0, 0, W, H, '#131a38');
            stars(40, 40, 17, t);
            // ballpark lights
            [[168, 20], [182, 26]].forEach(([x, y]) => { R(x, y, 2, 30, '#2a3150'); R(x - 3, y - 3, 8, 4, '#fff6d0'); glow(x + 1, y - 1, 10, 'rgba(255,246,208,.3)'); });
            R(0, 70, W, 14, '#1d2433'); D(0, 70, W, 2, '#283048');
            bigSlide('#a8562a', '#e58a3a', '#f3b46b');
            // swing
            R(160, 46, 28, 2, '#3b3f52'); R(160, 46, 2, 26, '#3b3f52'); R(186, 46, 2, 26, '#3b3f52');
            const a = Math.sin(t * 2) * 0.5;
            const sx = 174 + Math.sin(a) * 16, sy = 48 + Math.cos(a) * 16;
            line(174, 48, sx, sy, '#8a8fa8'); R(sx - 3, sy, 6, 1, '#c26a3a');
            // the two of them
            const cyc = t % 6;
            const u = Math.min(1, cyc / 2.4);
            const e = u * u;
            const p = slidePoint(e);
            put('geo', 'sit', p.x - 4, p.y + 1);
            put('wren', 'sit', p.x + 6, p.y + 1 + (e > 0.95 ? 0 : 1));
        },

        // The playground at 6:00. He waits at the bottom of the slide.
        playground(t) {
            const T = 18, p = (t % T) / T;
            const keys = [[0, [142, 197, 240]], [0.3, [245, 190, 120]], [0.5, [214, 110, 112]], [0.68, [70, 56, 110]], [0.82, [22, 26, 62]], [1, [22, 26, 62]]];
            const ps = Math.floor(p * 24) / 24;
            let k = 0; while (k < keys.length - 2 && keys[k + 1][0] < ps) k++;
            const [p0, c0] = keys[k], [p1, c1] = keys[k + 1];
            const u = Math.min(1, Math.max(0, (ps - p0) / (p1 - p0)));
            const mix = (a, b, f) => Math.round(a + (b - a) * f);
            const top = `rgb(${mix(c0[0], c1[0], u)},${mix(c0[1], c1[1], u)},${mix(c0[2], c1[2], u)})`;
            const bot = `rgb(${mix(c0[0], c1[0], u) + 25},${mix(c0[1], c1[1], u) + 20},${mix(c0[2], c1[2], u) + 10})`;
            R(0, 0, W, 70, top); D(0, 30, W, 40, bot); R(0, 50, W, 20, bot);
            const night = ps > 0.7;
            if (night) stars(30, 40, 23, t);
            // ballpark towers
            [[150, 16], [166, 22], [182, 18]].forEach(([x, y]) => {
                R(x, y, 2, 34, '#2a3150');
                R(x - 3, y - 3, 8, 4, night ? '#fff6d0' : '#6b7088');
                if (night) glow(x + 1, y - 1, 12, 'rgba(255,246,208,.35)');
            });
            R(0, 70, W, 14, '#4a5a48'); D(0, 70, W, 2, '#5d6e58');
            bigSlide('#a8562a', '#e58a3a', '#f3b46b');
            // a dad and a kid at the swings, early on
            R(100, 46, 26, 2, '#3b3f52'); R(100, 46, 2, 25, '#3b3f52'); R(124, 46, 2, 25, '#3b3f52');
            const a = ps < 0.45 ? Math.sin(t * 2.4) * 0.5 : 0;
            const sx = 113 + Math.sin(a) * 15, sy = 48 + Math.cos(a) * 15;
            line(113, 48, sx, sy, '#8a8fa8'); R(sx - 3, sy, 6, 1, '#c26a3a');
            if (ps < 0.45) { mini(sx - 2, sy - 10, '#e0b84a', '#c08d68'); mini(92 + (a > 0 ? 1 : 0), 58, '#3e6fa8', '#d9a882'); }
            // night falls on everything but the lights
            if (ps > 0.5) { C.fillStyle = `rgba(10,12,40,${Math.min(0.45, (ps - 0.5) * 1.5)})`; C.fillRect(0, 0, W, H); }
            put('geo', 'sit', 150, 80, { flip: true });
            if (night) [[150, 16], [166, 22], [182, 18]].forEach(([x, y]) => R(x - 3, y - 3, 8, 4, '#fff6d0'));
            // fog
            if (ps > 0.35) {
                const fo = Math.min(1, (ps - 0.35) * 3);
                for (let i = 0; i < 3; i++) {
                    const fx = ((t * (5 + i * 2) + i * 70) % 300) - 100;
                    for (let k = 0; k < 5; k++) D(fx + k * 3, 30 + i * 10 + k, (60 - k * 6) * fo, 2, 'rgba(225,230,240,.45)', k);
                }
            }
            const clock = ps < 0.25 ? '6:00' : ps < 0.45 ? '6:15' : ps < 0.7 ? '6:40' : '7:30';
            R(3, 3, 19, 9, 'rgba(0,0,0,.45)');
            text(clock, 5, 5, '#fffdf6');
        },

        // A thumb scrolling. A thumb stopping.
        scroll(t) {
            R(0, 0, W, H, '#14121c');
            D(0, 60, W, 24, '#221d30');
            for (let x = -10; x < W; x += 30) line(x, 84, x + 26, 62, '#2b2540');
            glow(96, 44, 46, 'rgba(120,170,255,.06)');
            // phone
            R(73, 2, 46, 86, OUT); R(74, 3, 44, 84, '#26252d');
            R(76, 8, 40, 76, '#0d0d12');
            const step = Math.floor(t / 2.2), f = (t % 2.2) / 2.2;
            const ease = f < 0.35 ? (f / 0.35) * (f / 0.35) * (3 - 2 * (f / 0.35)) : 1;
            const off = (step + ease) * 34;
            const feed = [['#f2a364', '#d0645f'], ['#7cc6f6', '#e9d8a6'], ['#2c2350', '#ff6ad5'], ['#93cf6c', '#3f7a3a'], ['#f4c9c0', '#8a5470'], ['#1b2147', '#fff6d0']];
            C.save(); C.beginPath(); C.rect(76, 8, 40, 76); C.clip();
            for (let i = -1; i < 4; i++) {
                const n = Math.floor(off / 34) + i;
                const y = 8 + i * 34 - (off % 34);
                const [a, b] = feed[((n % feed.length) + feed.length) % feed.length];
                disc(81, y + 4, 2, b); R(86, y + 3, 16, 2, '#4a4a58');
                R(77, y + 9, 38, 22, a);
                R(77, y + 22, 38, 9, b);
                disc(77 + ((n * 11) % 30) + 4, y + 15, 3, b);
            }
            C.restore();
            // hand
            const ty = 66 - (f < 0.35 ? ease * 22 : 0);
            R(66, 30, 8, 50, OUT); R(67, 31, 7, 48, '#6e4128');
            for (let y = 34; y < 76; y += 10) R(67, y, 6, 1, '#57321e');
            R(117, 58, 8, 26, OUT); R(118, 59, 6, 25, '#6e4128');
            disc(110, Math.round(ty), 5, OUT); disc(110, Math.round(ty), 4, '#7a4a2e');
            R(107, Math.round(ty) - 3, 4, 2, '#a87a62');
            R(112, Math.round(ty), 10, 26, '#7a4a2e');
        },

        // Halloween. A hallway. Orange and purple and a fog machine. (2x close-up)
        party: { zoom: 2, draw(t) {
            const ph = Math.floor(t) % 2;
            R(0, 0, W, H, '#1a1024');
            D(0, 0, W, 33, ph ? 'rgba(255,138,42,.35)' : 'rgba(155,77,255,.35)');
            R(0, 33, W, 9, '#241830');
            // door to the party
            R(3, 6, 16, 27, OUT); R(4, 7, 14, 26, ph ? '#ff8a2a' : '#9b4dff');
            const r = rng(41);
            for (let i = 0; i < 3; i++) { const bob = Math.floor(t * 4 + i) % 2; mini(5 + Math.floor(r() * 8), 18 + bob, '#140f24', '#140f24'); }
            for (let x = 22; x < W; x += 4) { const y = 3 + Math.round(Math.sin(x / 6)); P(x, y, ['#ff8a2a', '#9b4dff', '#6af0ff', '#f2e05a'][(x / 4 + Math.floor(t * 3)) % 4 | 0]); }
            // jack-o-lantern on a side table
            R(76, 28, 16, 6, '#3a2430'); R(78, 34, 2, 6, '#3a2430'); R(88, 34, 2, 6, '#3a2430');
            disc(84, 24, 4, '#ff8a2a'); R(83, 19, 2, 2, '#3d6a44');
            const lit = Math.floor(t * 6) % 3 ? '#ffe36a' : '#ffb02e';
            P(82, 23, lit); P(86, 23, lit); R(82, 26, 5, 1, lit);
            const lean = (t % 6) > 3 ? 1 : 0;
            put('geo', 'side', 42, 41);
            put('josie', 'side', 53 - lean, 41, { flip: true });
            if (lean && (t % 6) > 4.5) heart(46, 10, '#ff6ad5');
            for (let i = 0; i < 3; i++) {
                const fx = ((t * (5 + i * 2) + i * 40) % 160) - 50;
                for (let k = 0; k < 3; k++) D(fx + k * 3, 34 + i * 2 + k, 36 - k * 6, 2, 'rgba(220,210,235,.4)', k);
            }
            if ((t % 2.6) < 0.12) { C.fillStyle = 'rgba(255,255,255,.55)'; C.fillRect(0, 0, W, H); }
        } },

        // The cafeteria. A tray. Wren, twenty feet away. Everything slows down. (2x close-up)
        cafeteria: { zoom: 2, draw(t) {
            R(0, 0, W, 34, '#ece5d4');
            for (let x = 3; x < W; x += 24) { R(x, 2, 18, 12, '#9aa5ae'); R(x + 1, 3, 16, 10, '#bfe0f5'); D(x + 1, 3, 16, 3, '#d6ecfa'); }
            R(0, 34, W, 8, '#b9b2a2'); for (let x = 0; x < W; x += 8) R(x, 34, 1, 8, '#aaa392');
            R(0, 27, W, 2, '#c49a66');
            const slow = (t % 7) > 3.5;
            const r = rng(51);
            for (let i = 0; i < 7; i++) {
                const dir = i % 2 ? 1 : -1, sp = 8 + r() * 12, base = r() * 140;
                const tt = slow ? 3.5 + ((t % 7) - 3.5) * 0.15 + Math.floor(t / 7) * 7 : t;
                const x = ((base + dir * tt * sp) % 140 + 140) % 140 - 20;
                mini(Math.round(x), 15 + (i % 2) * 2, SHIRTS[i % SHIRTS.length], SKINS[i % SKINS.length]);
            }
            put('wren', 'side', 78, 33, { flip: true });
            put('geo', 'tray', 36, 44);
            if (slow) {
                const beat = Math.floor(t * 3) % 2;
                C.fillStyle = `rgba(20,10,30,${beat ? 0.2 : 0.08})`;
                C.fillRect(0, 0, 6, H); C.fillRect(W - 6, 0, 6, H); C.fillRect(0, 0, W, 3); C.fillRect(0, H - 3, W, 3);
            }
        } },

        // Santa Cruz silent disco. Three channels, one crowd, no sound.
        disco(t) {
            R(0, 0, W, H, '#0d0a1f');
            stars(30, 30, 61, t);
            // coaster
            for (let x = 0; x < W; x += 2) {
                const y = 26 + Math.round(Math.sin(x / 14) * 8 + Math.sin(x / 5) * 2);
                P(x, y, '#2a2448');
                if (x % 8 === 0) R(x, y, 1, 60 - y, '#1c1736');
                if ((x / 2 + Math.floor(t * 10)) % 12 === 0) { P(x, y - 1, '#f2e05a'); }
            }
            R(0, 58, W, 26, '#21162c'); for (let y = 60; y < H; y += 4) R(0, y, W, 1, '#2a1d36');
            const chans = ['#ff4b5c', '#4b7bff', '#3dff9a'];
            const r = rng(71);
            for (let i = 0; i < 22; i++) {
                const x = Math.floor(r() * (W - 6)), row = Math.floor(r() * 2);
                const bob = Math.floor(t * 4 + r() * 4) % 2;
                const c = chans[i % 3];
                mini(x, 46 + row * 6 + bob, '#1a1230', '#2a1f3c', c);
                if (i % 4 === 0) glow(x + 2, 45 + row * 6 + bob, 4, 'rgba(255,255,255,.1)');
            }
            const ch = chans[Math.floor(t / 2.5) % 3];
            const bob = Math.floor(t * 4) % 2;
            const s = put('geo', 'front', 96, 90 + bob);
            R(s.x + 4, s.y + 3, 1, 4, ch); R(s.x + 11, s.y + 3, 1, 4, ch); R(s.x + 5, s.y + 1, 6, 1, ch);
            glow(s.x + 4, s.y + 5, 4, 'rgba(255,255,255,.15)');
            note(s.x + 16, s.y + 2 - Math.floor((t * 4) % 6), ch);
        },

        // Late night in Austin. Laptop glow, The Get Down, a notebook filling up. (2x close-up)
        notebook: { zoom: 2, draw(t) {
            R(0, 0, W, 30, '#16142a');
            R(0, 30, W, 12, '#221d2c');
            R(4, 3, 16, 12, '#2c2a48'); R(5, 4, 14, 10, '#0f1030'); disc(14, 7, 2, '#f3efd8');
            R(26, 1, 15, 15, '#3a2a40'); R(27, 2, 13, 13, '#d0645f'); disc(33, 6, 2, '#2a1830'); text('TGD', 28, 9, '#f6efdc');
            R(30, 28, 66, 2, '#4a3a32'); R(34, 30, 1, 12, '#3a2c26');
            const flick = ['#ffb05a', '#e04f7a', '#f2e05a', '#6af0ff'][Math.floor(t * 1.5) % 4];
            R(62, 12, 24, 16, OUT); R(63, 13, 22, 14, '#22202a'); R(64, 14, 20, 11, flick);
            R(70, 19, 3, 6, '#1a1424'); disc(71, 17, 1, '#1a1424'); R(77, 20, 2, 5, '#1a1424');
            R(60, 27, 28, 1, '#5a5866');
            glow(72, 22, 18, 'rgba(255,200,140,.07)');
            R(44, 25, 14, 3, OUT); R(45, 26, 12, 2, '#efe9d8');
            const lines = Math.floor(t * 1.2) % 6;
            for (let k = 0; k < Math.min(lines, 2); k++) R(46, 26 + k, 3 + ((k * 5 + lines) % 8), 1, '#3a3a6a');
            R(22, 34, 14, 2, '#2a2a33'); R(28, 36, 2, 5, '#2a2a33'); R(20, 20, 2, 16, '#2a2a33');
            const s = put('geo', 'sit', 34, 42);
            line(s.x + 12, s.y + 15, 46 + (Math.floor(t * 4) % 6), 26, '#6e4128');
            for (let i = 0; i < 3; i++) {
                const ph = (t * 0.5 + i / 3) % 1;
                note(48 + i * 7 + Math.round(Math.sin(ph * 6 + i) * 2), Math.round(22 - ph * 20), ['#f2c14e', '#ff6ad5', '#6af0ff'][i]);
            }
        } },

        // Pinterest. The stairs after the all hands, everybody going back up at once.
        stairs(t) {
            R(0, 0, W, H, '#e6dfd2');
            for (let x = 0; x < W; x += 24) R(x, 0, 1, H, '#dbd3c4');
            // big window, top left
            R(6, 4, 54, 28, '#8f8a80'); R(7, 5, 52, 26, '#bcd8ea'); D(7, 5, 52, 8, '#d3e6f2');
            const r0 = rng(33);
            for (let x = 7; x < 59; x += 5) { const h = 3 + Math.floor(r0() * 10); R(x, 31 - h, 4, h, '#93abc0'); }
            R(32, 5, 1, 26, '#8f8a80');
            // the staircase: 8 wide, 3 tall steps going up and to the right
            const step = (i) => ({ x: 8 + i * 8, y: 80 - i * 3 });
            for (let i = 0; i < 22; i++) {
                const { x, y } = step(i);
                R(x, y, 9, H - y, '#b3916a');
                R(x, y, 9, 1, '#d4b48a');
                R(x, y + 1, 9, 1, '#8f7050');
            }
            // railing
            line(8, 58, 184, -8, '#3b3f52'); line(8, 59, 184, -7, '#3b3f52');
            for (let i = 0; i < 22; i += 3) { const { x, y } = step(i); R(x + 4, y - 21, 1, 21, '#3b3f52'); }
            // everybody else streaming up
            const r = rng(8);
            for (let k = 0; k < 9; k++) {
                const sp = 1.2 + r() * 0.6, off = r() * 22;
                const f = (t * sp + off) % 22;
                const i = Math.floor(f), { x, y } = step(i);
                if (i > 6 && i < 13) continue;
                mini(x + 2, y - 12, SHIRTS[k % SHIRTS.length], SKINS[(k + 2) % SKINS.length]);
            }
            // the two of them, stopped on the stairs, talking
            const a = step(8), b = step(10);
            const bob = Math.floor(t * 2) % 2;
            put('geo', 'side', a.x + 4, a.y);
            put('wren', 'side', b.x + 4, b.y + (bob ? 0 : -1), { flip: true });
            const ph = Math.floor(t / 2) % 4;
            if (ph === 0) bubble(a.x - 18, a.y - 40, 'FLOWS?', { tail: 'right' });
            if (ph === 1) bubble(b.x + 8, b.y - 40, 'NOTES.', {});
            if (ph === 3) bubble(b.x + 8, b.y - 40, '', { heart: true, w: 9 });
        },

        // The red chairs. Mornings before the floor fills up. Same book, two copies. (2x close-up)
        redchairs: { zoom: 2, draw(t) {
            R(0, 0, W, 32, '#efe8da');
            // window with morning light
            R(30, 2, 36, 22, '#9a9284'); R(31, 3, 34, 20, '#f6dca6'); D(31, 3, 34, 7, '#fbead0');
            R(48, 3, 1, 20, '#9a9284'); R(31, 13, 34, 1, '#9a9284');
            for (let k = 0; k < 4; k++) D(26 + k * 2, 24 + k * 2, 44 - k * 4, 2, 'rgba(255,226,160,.35)');
            R(0, 32, W, 10, '#b4aa98'); for (let x = 0; x < W; x += 9) R(x, 32, 1, 10, '#a69d8c');
            // a plant
            R(84, 22, 6, 10, '#c4643f'); R(84, 22, 6, 1, '#d97c55');
            for (let k = 0; k < 5; k++) line(87, 22, 81 + k * 3, 10 + (k % 2) * 3, '#5a8a4d');
            // two red chairs, facing each other a little
            const chair = (x, flip) => {
                const bx = flip ? x + 12 : x - 2;
                R(bx - 1, 16, 6, 18, OUT); R(bx, 17, 4, 16, '#b2302f'); R(bx, 17, 4, 1, '#d4524a');
                R(x - 3, 28, 22, 7, OUT); R(x - 2, 29, 20, 5, '#c93a35'); R(x - 2, 29, 20, 1, '#e0605a');
                R(x - 1, 35, 2, 6, '#3a2a26'); R(x + 14, 35, 2, 6, '#3a2a26');
            };
            chair(12, false); chair(64, true);
            const sw = put('wren', 'sit', 20, 41);
            const sg = put('geo', 'sit', 70, 41, { flip: true });
            // books
            const turnW = (t % 5) < 0.4, turnG = ((t + 2.5) % 5) < 0.4;
            R(sw.x + 11, sw.y + 12, 5, 5, OUT); R(sw.x + 12, sw.y + 13, 3, 3, turnW ? '#f6f0e0' : '#4b7a6a');
            R(sg.x - 2, sg.y + 12, 5, 5, OUT); R(sg.x - 1, sg.y + 13, 3, 3, turnG ? '#f6f0e0' : '#4b7a6a');
            // coffee on the floor between them, and the morning
            R(44, 37, 4, 4, '#f2eee6'); R(44, 37, 4, 1, '#6a4a32'); steam(45, 34, t);
            if ((t % 8) > 6.5) bubble(36, 2, 'HA', { tail: 'left' });
        } },

        // Havana. The Malecón at sunset. A notebook. The same question over and over.
        havana(t) {
            sky(0, 44, ['#3b2f6a', '#7a3f78', '#c8586a', '#f08a5c', '#ffc27a']);
            const sy = 30 + ((t * 0.6) % 14);
            disc(132, Math.round(sy), 8, '#ffe3a0'); glow(132, Math.round(sy), 14, 'rgba(255,220,150,.3)');
            R(0, 42, W, 18, '#2f5a78');
            const o = Math.floor(t * 5) % 20;
            for (let y = 44; y < 60; y += 3) for (let x = -20 + ((y * 5) % 20); x < W; x += 20) R(x + o, y, 6, 1, y < 50 ? '#f0a070' : '#4d7a98');
            R(120, 44, 24, 1, '#ffd890');
            // seawall
            R(0, 60, W, 6, '#cfc3ad'); R(0, 60, W, 1, '#e6dccb'); for (let x = 0; x < W; x += 12) R(x, 61, 1, 5, '#b8ac96');
            R(0, 66, W, 18, '#3c3a40'); for (let x = 6 - Math.floor(t * 4) % 16; x < W; x += 16) R(x, 75, 8, 1, '#d9cf9a');
            // an old car going by
            const cx = W + 40 - ((t * 22) % 300);
            car(Math.round(cx), 64, '#4bb3a6', { flip: true, glass: '#1f2a3a' });
            // Geo on the wall, notebook in his lap
            const s = put('geo', 'sit', 60, 67);
            R(s.x + 10, s.y + 11, 5, 3, OUT); R(s.x + 11, s.y + 12, 3, 1, '#f2eee2');
            // a man down the wall with a guitar
            mini(150, 48, '#e9e3d2', '#6e4128');
            line(150, 55, 157, 52, '#8a5a32');
            if (Math.floor(t * 2) % 2) note(160, 40 - Math.floor((t * 3) % 6), '#ffe3a0');
            if ((t % 6) > 4) bubble(38, 10, 'DO I?', { tail: 'right' });
        },

        // SF, 2019. Walking an hour to the old office. Painted houses, hills, the bay at the end.
        sfwalk(t) {
            sky(0, 40, ['#9fb4c9', '#b5c5d4', '#cbd6df']);
            // far skyline
            const r = rng(77);
            for (let x = 0; x < W; x += 7) { const h = 4 + Math.floor(r() * 16); R(x, 40 - h, 6, h, '#8495a8'); }
            R(120, 8, 3, 32, '#8495a8'); R(119, 6, 5, 3, '#8495a8');
            // fog drifting
            for (let i = 0; i < 2; i++) { const fx = ((t * (5 + i * 3) + i * 120) % 320) - 100; for (let k = 0; k < 5; k++) D(fx + k * 3, 10 + i * 10 + k, 80 - k * 8, 2, 'rgba(240,244,248,.6)', k); }
            // row of painted houses, scrolling
            const cols = ['#e8a3b4', '#9cc7d8', '#f2d48a', '#b5d6a7', '#d7b6e0', '#f0b48a'];
            const off = (t * 10) % 28;
            for (let i = -1; i < 9; i++) {
                const x = Math.round(i * 28 - off), c = cols[((i + Math.floor(t * 10 / 28)) % 6 + 6) % 6];
                R(x, 30, 26, 36, OUT); R(x + 1, 31, 24, 35, c);
                for (let k = 0; k < 13; k++) R(x + 13 - k, 22 + k, k * 2 + 1, 1, k === 0 ? OUT : c);
                line(x, 31, x + 13, 21, OUT); line(x + 26, 31, x + 13, 21, OUT);
                R(x + 4, 36, 6, 8, '#f6f2ea'); R(x + 5, 37, 4, 6, '#3c4a5e'); R(x + 16, 36, 6, 8, '#f6f2ea'); R(x + 17, 37, 4, 6, '#3c4a5e');
                R(x + 10, 52, 6, 14, '#f6f2ea'); R(x + 11, 53, 4, 13, '#6b4a3a');
                R(x + 2, 48, 22, 1, '#f6f2ea');
            }
            // sidewalk
            R(0, 66, W, 18, '#a8a49b'); R(0, 66, W, 1, '#c2beb4');
            for (let x = -Math.round(off); x < W; x += 14) R(x, 67, 1, 17, '#96928a');
            // Geo walking, no jacket on his mind, hands in his pockets
            const pose = Math.floor(t * 4) % 2 ? 'walk' : 'side';
            put('geo', pose, 84, 80);
            if ((t % 7) > 5) bubble(96, 40, '4TH & KING', {});
        },

        // Just the beat.
        wave(t) {
            R(0, 0, W, H, '#15121c');
            const n = 24, bw = 5, gap = 3, x0 = Math.floor((W - n * (bw + gap)) / 2);
            const cols = ['#ff8a6b', '#ffc06b', '#f2a3b3'];
            for (let i = 0; i < n; i++) {
                const v = Math.abs(Math.sin(t * 2.1 + i * 0.55) * 0.6 + Math.sin(t * 3.7 + i * 1.3) * 0.4);
                const h = 4 + Math.round(v * 30) * 2;
                const x = x0 + i * (bw + gap);
                const c = cols[i % 3];
                R(x, 42 - h / 2, bw, h, c);
                R(x, 42 - h / 2, bw, 1, '#ffffff');
                D(x, 42 + h / 2 + 2, bw, Math.round(h / 4), c);
            }
        },
    };

    // ── Mounting and the animation loop ────────────────────────────────────
    const live = new Set();
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
        entries.forEach((en) => { en.target._pixOn = en.isIntersecting; });
    }, { rootMargin: '80px' }) : null;

    function draw(cv, t) {
        const sc = SCENES[cv.dataset.scene] || SCENES.wave;
        const fn = typeof sc === 'function' ? sc : sc.draw;
        const z = sc.zoom || 1;
        W = CW / z; H = CH / z;
        C = cv._ctx;
        C.setTransform(1, 0, 0, 1, 0, 0);
        C.clearRect(0, 0, CW, CH);
        C.setTransform(z, 0, 0, z, 0, 0);
        C.imageSmoothingEnabled = false;
        try { fn(t); } catch (err) { console.error('pix scene', cv.dataset.scene, err); }
    }

    function mount(root) {
        (root || document).querySelectorAll('canvas.pix:not([data-pix])').forEach((cv) => {
            cv.dataset.pix = '1';
            cv.width = CW; cv.height = CH;
            cv._ctx = cv.getContext('2d');
            cv._ctx.imageSmoothingEnabled = false;
            cv._t0 = performance.now() / 1000 - Math.random() * 2;
            cv._pixOn = true;
            draw(cv, reduced ? 3.2 : 0);
            if (!reduced) { live.add(cv); if (io) io.observe(cv); }
        });
    }

    let last = -1;
    function tick(now) {
        const frame = Math.floor(now / (1000 / FPS));
        if (frame !== last) {
            last = frame;
            live.forEach((cv) => {
                if (!cv.isConnected) { live.delete(cv); if (io) io.unobserve(cv); return; }
                if (!cv._pixOn) return;
                draw(cv, Math.floor((now / 1000 - cv._t0) * FPS) / FPS);
            });
        }
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    window.PIX = { mount, has: (name) => !!SCENES[name], scenes: Object.keys(SCENES), W: CW, H: CH, _draw: draw };
})();
