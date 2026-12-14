// SUMMER FLING 2 SUMMER FLING (aka The Love Lockdown Chronicles)
// A choose-your-own-adventure screenplay with a soundtrack. Part book, part screenplay.
//
// The story is split into chapter files (story-1.js to story-5.js). This file holds the helpers,
// the starting state and the list of endings. Each chapter file adds its scenes to STORY.
//
// How the script is written
// -------------------------
// Each scene is an entry in STORY. A scene has `blocks` and either `next` (a CONTINUE button)
// or `choices` (a decision point).
//
//   prose('...')                      book-style narration
//   brk()                             a section break (* * *)
//   slug('INT. PLACE - TIME')         scene heading
//   act('...')                        screenplay action
//   say('NAME', 'line', '(paren)')    dialogue, optional parenthetical
//   vo('line')                        GEO's voice-over
//   journal('7/30/16', 'line', ...)   a page from the journal
//   cue('trackId', 'note')            "press play" music cue (ids are in soundtrack.js)
//   gif('scene', 'caption')           a pixel-art loop (scenes are in pixels.js)
//   sms('who', 'text', 'in'|'out')    a text message bubble
//   card('TITLE', 'subtitle')         title card
//   cut('CUT TO:')                    transition
//   when(f => test, ...blocks)        only shown if the test passes
//
// `f` is the story state: numbers (honest, open, strings, trust, grind) and true/false flags.
// A choice's `fx` adds to numbers and `set` turns flags on.
//
// Sources
// -------
// The spine of this comes from geo ppls's notes (2/11/24, October 2020, June 2022) and his
// journals from 2016 to 2019. Journal pages are quoted close to how they were written. Dialogue
// is written. The meeting on the stairs is staged from his memory of it; what they said is
// invented. Names of real people other than Daniel have been changed or left out.
//
// Cast
// ----
// GEO     A college junior from Texas. Makes a to-do list for everything and does about half.
//         Stoic until somebody asks him not to be. Can't say no.
// JOSIE   Grew up in California, went to high school in Killeen. Warm and direct, doesn't do
//         bits. A rough childhood left her reading into everything and always worried she did
//         something wrong. Believes they could "grow together."
// WREN    A design intern that summer. Sounds like a California girl, was never one of the mean
//         ones. INTJ: she plans things, asks real questions, wants him to say what he feels.
// DANIEL  A coworker at Pinterest he talks design with at tea time.
// MOM     Geo's mom.

const slug = (t) => ({ t: 'slug', text: t });
const act = (t) => ({ t: 'act', text: t });
const prose = (t) => ({ t: 'prose', text: t });
const brk = () => ({ t: 'break' });
const say = (who, text, paren) => ({ t: 'say', who, text, paren });
const vo = (text) => ({ t: 'say', who: 'GEO (V.O.)', text });
const journal = (date, ...lines) => ({ t: 'journal', date, lines });
const cue = (track, note) => ({ t: 'cue', track, note });
const gif = (style, caption, file) => ({ t: 'gif', style, caption, file });
const sms = (who, text, dir = 'in') => ({ t: 'sms', who, text, dir });
const card = (title, sub) => ({ t: 'card', title, sub });
const cut = (text = 'CUT TO:') => ({ t: 'cut', text });
const when = (test, ...blocks) => ({ t: 'when', test, blocks });

window.START_STATE = {
    honest: 0,   // telling people the truth
    open: 0,     // letting yourself feel things instead of staying stoic
    strings: 0,  // how tied you still are to Josie
    trust: 0,    // how much Wren trusts you
    grind: 0,    // doing the work instead of giving in to the vices
};

window.ENDINGS = {
    'end-good-ones':   { title: 'The Good Ones Go And The Bad Ones Stay', note: 'the one where the habits stay' },
    'end-ehyeah':      { title: 'Ehyeah', note: 'the one where you held on' },
    'end-run-away':    { title: 'Run Away From Austin', note: 'the one where you leave' },
    'end-not-in-one':  { title: 'How To Not Be In A Relationship', note: 'the one where nobody stays' },
};

window.STORY = {};
