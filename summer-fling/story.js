// SUMMER FLING 2 SUMMER FLING (aka The Love Lockdown Chronicles)
// A choose-your-own-adventure screenplay with a soundtrack.
//
// How the script is written
// -------------------------
// Each scene is an entry in STORY. A scene has `blocks` (the screenplay) and either
// `next` (a CONTINUE button) or `choices` (a decision point).
//
//   slug('INT. PLACE - TIME')         scene heading
//   act('...')                        action / description
//   say('NAME', 'line', '(paren)')    dialogue, optional parenthetical
//   vo('line')                        GEO's voice-over
//   journal('7/30/16', 'line', ...)   a page from the journal
//   cue('trackId', 'note')            "press play" music cue (ids are in soundtrack.js)
//   gif('style', 'caption', 'file')   a looping visual; drop a real gif in
//                                     public/summer-fling/gifs/ and pass its name as `file`
//   sms('who', 'text', 'in'|'out')    a text message bubble
//   card('TITLE', 'subtitle')         title card
//   cut('CUT TO:')                    transition
//   when(f => test, ...blocks)        only shown if the test passes
//
// `f` is the story state: numbers (honest, open, strings, trust, grind) and true/false flags.
// A choice's `fx` adds to numbers and `set` turns flags on.
//
// Voice
// -----
// GEO's voice-over is written in the register of the 2016 journals: plain, first person,
// thinking out loud, coaching himself, making lists, going off on tangents. He figures things
// out while he talks and often doesn't act on them.
// JOSIE grew up in California but went to high school in Killeen. Warm and direct, doesn't do
// bits. A kid with a rough childhood: she reads into everything and is always worried she did
// something wrong. She wants to stay close, believes they could "grow together," and will back
// whatever he says he wants.
// WREN is a designer. She sounds like a California girl but was never one of the mean ones.
// INTJ: she plans things, asks real questions, pushes him to say what he feels, and is generous
// until she isn't.
//
// What is true and what is made up: the shape of the summer, the 36 questions, the book, the
// picnic, Whole Foods, the drive-in, the silent disco, the ball game, the Joshua Tree call, the
// return offer, church, the brownies, ending the arrangement, telling Wren, the Halloween kiss,
// the cafeteria and the playground come from the notes and journals. Daniel is a real coworker from
// the journals. The rooftop party is invented. Dialogue is written.

const slug = (t) => ({ t: 'slug', text: t });
const act = (t) => ({ t: 'act', text: t });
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
    'end-good-ones':   { title: 'The Good Ones Go And The Bad Ones Stay', note: 'the true story' },
    'end-ehyeah':      { title: 'Ehyeah', note: 'the one where you held on' },
    'end-run-away':    { title: 'Run Away From Austin', note: 'the one where you leave' },
    'end-not-in-one':  { title: 'How To Not Be In A Relationship', note: 'the one where nobody stays' },
};

window.STORY = {

// ─────────────────────────────────────────────────────────── ACT I ──

'cold-open': {
    act: 'Cold Open',
    blocks: [
        slug(`INT. GEO'S APARTMENT - AUSTIN, TX - NIGHT`),
        gif('boxes', `half-packed boxes. an air mattress. too tired to finish.`),
        act(`Boxes everywhere. An air mattress with no sheets on it. A closet full of empty hangers.`),
        act(`GEO, a college junior who makes a to-do list for everything and does about half of it, drops onto the air mattress. It sighs under him. So does he. His suitcase still won't close.`),
        act(`JOSIE sits on the counter with a pan of brownies she made for his trip. She's already eaten the corner piece.`),
        say('JOSIE', `I can't believe you're really going.`),
        say('GEO', `It's ten weeks. I'll be back before school starts.`),
        say('JOSIE', `Ten weeks is a long time.`),
        act(`He gets up, sits on the suitcase, and the zipper finally closes.`),
        act(`They've been "open" since the spring. They haven't really talked about what that means.`),
        say('JOSIE', `So... should I wait for you?`, `(not looking at him)`),
    ],
    choices: [
        { label: `"Don't wait on me."`, hint: `Honest. It hurts now instead of later.`, fx: { honest: 1 }, set: ['saidNo'], to: 'cold-open-no' },
        { label: `"We stay open. Same as always."`, hint: `Sounds honest. Works like a loophole.`, fx: { strings: 1 }, set: ['saidOpen'], to: 'cold-open-open' },
        { label: `"...Yeah. Wait for me."`, hint: `Easy to say. Harder to mean.`, fx: { strings: 2, honest: -1 }, set: ['saidYes'], to: 'cold-open-yes' },
    ],
},

'cold-open-no': {
    blocks: [
        say('GEO', `Don't wait on me. I don't want you putting your whole summer on hold for me.`),
        say('JOSIE', `I wasn't putting it on hold. I just asked.`),
        say('JOSIE', `Did I do something?`),
        say('GEO', `No. You didn't do anything. I just don't want to make you a promise I can't keep.`),
        act(`She puts the foil back over the brownies and presses it down all the way around.`),
        say('JOSIE', `Okay. Still taking these, though.`),
        act(`She hands him the pan.`),
        cut('SMASH CUT TO:'),
    ],
    next: 'title',
},

'cold-open-open': {
    blocks: [
        say('GEO', `We stay open. Same as always. Nothing has to change.`),
        say('JOSIE', `Okay. But you tell me things. That's the rule. I don't want to be finding stuff out and wondering what I did.`),
        say('GEO', `Yeah. For sure.`),
        act(`He means it, the way you mean something you haven't been tested on yet.`),
        vo(`"Open" was the word we used so we didn't have to pick a better one.`),
        cut('SMASH CUT TO:'),
    ],
    next: 'title',
},

'cold-open-yes': {
    blocks: [
        say('GEO', `Yeah. Wait for me.`),
        act(`She smiles big. He smiles back, a second late.`),
        say('JOSIE', `Okay. I'm holding you to that.`),
        vo(`I said it because it was easier than the truth. Which is kind of the whole story.`),
        cut('SMASH CUT TO:'),
    ],
    next: 'title',
},

'title': {
    blocks: [
        card('SUMMER FLING 2 SUMMER FLING', 'aka The Love Lockdown Chronicles'),
        cue('summerFling', `Press play. Let it ride under the next few scenes.`),
        vo(`I don't know why I can't just be okay with a summer fling.`),
        vo(`All of my summer flings got ruined because I couldn't stick to the summer fling contract. I wanted too much.`),
    ],
    next: 'china-basin',
},

'china-basin': {
    act: 'Act I',
    blocks: [
        card('ACT I', 'Bull Run'),
        slug('EXT. MB360 - CHINA BASIN, SAN FRANCISCO - DAY'),
        gif('bay', `fog rolling in over the bay. the crane lights blinking.`),
        act(`The building where half the interns live. Glass, new money, a ballpark across the water. GEO rolls his suitcase past a playground with a giant slide.`),
        act(`Remember that playground.`),
        slug('EXT. ROOFTOP PARTY - NIGHT'),
        act(`A rooftop full of people who all seem to know each other. GEO doesn't know anybody. He does what he always does: looks around for something to grab onto. Somebody's shirt. Somebody's shoes. Something to ask about.`),
        act(`WREN is sitting off to the side reading a paperback. At a party.`),
        act(`The cover says STILL LIFE WITH WOODPECKER.`),
        cue('whatDoYouSay', `She hasn't looked up yet.`),
    ],
    choices: [
        { label: `Ask about the book.`, hint: `That's the thing to grab onto.`, fx: { open: 1 }, set: ['askedBook'], to: 'meet-k' },
        { label: `Do a British accent.`, hint: `Commit to the bit.`, set: ['accent'], to: 'meet-k' },
        { label: `Say nothing. Wait for her to look up.`, hint: `Stoic. Classic you.`, fx: { open: -1 }, set: ['stoicRoof'], to: 'meet-k' },
    ],
},

'meet-k': {
    blocks: [
        when(f => f.askedBook,
            say('GEO', `Is that good? I've never heard of it.`),
            say('WREN', `It's Tom Robbins. It's weird. It's a love story, kind of. Do you read?`),
            say('GEO', `I'm trying to. I mostly read stuff for school. Or, like, the Elon Musk book.`),
            say('WREN', `Okay, we can work on that.`),
        ),
        when(f => f.accent,
            say('GEO', `Pardon me. Is anyone sitting here?`, `(British, badly)`),
            act(`She looks up. Decides to allow it.`),
            say('WREN', `No, please, sit down. Are you from... London?`, `(British, worse)`),
            say('GEO', `Austin.`, `(normal voice)`),
            act(`She laughs. It works.`),
        ),
        when(f => f.stoicRoof,
            act(`He stands by the railing for a long time. Eventually she closes the book and comes over.`),
            say('WREN', `Do you know anyone here?`),
            say('GEO', `No. Not really.`),
            say('WREN', `Okay. Now you know me.`),
        ),
        say('WREN', `Murakami's my favorite. This one's just fun.`),
        act(`She's a designer. She sounds like every California girl he's ever seen on TV, but she was never one of the mean ones. You can tell.`),
        act(`They talk until the party thins out, and then for a while after that.`),
        say('WREN', `What are you doing Saturday? I want to go wine tasting. And have a picnic. Get your own copy of the book.`),
        say('GEO', `For real?`),
        say('WREN', `For real. I already planned it. I don't really joke about plans.`),
    ],
    next: 'whole-foods',
},

'whole-foods': {
    blocks: [
        slug('INT. WHOLE FOODS - SATURDAY MORNING'),
        cue('littleBag', `Honeymoon phase. Turn it up.`),
        gif('aisle', `fluorescent lights. a cart with one bad wheel.`),
        act(`For some reason they're both doing British accents. Neither of them is good at it. They do it the whole time anyway.`),
        say('WREN', `Two turkey pesto sandwiches, please. For the picnic.`, `(British)`),
        say('GEO', `And some gelato for after. Cheers.`, `(British, somehow worse)`),
        act(`She drops a little packet of red berries in the basket. MIRACLE BERRIES. Eat one and everything sour tastes sweet for an hour.`),
        say('WREN', `We're trying these with lemons. Trust me.`),
        slug('EXT. WINE COUNTRY - AFTERNOON'),
        act(`Wine tasting. He has no idea what he's doing. She doesn't either, really, but she's more confident about it. They buy a bottle of the driest one, for later.`),
        vo(`I felt sophisticated.`),
    ],
    next: 'picnic',
},

'picnic': {
    blocks: [
        slug('EXT. DOLORES PARK - LATE AFTERNOON'),
        gif('picnic', `grass, a blanket, the J-Church going by behind the palms.`),
        cue('thirtySix', `The song this scene is named after.`),
        act(`A blanket. Two copies of the same book. Sandwiches. A printout from the New York Times: THE 36 QUESTIONS THAT LEAD TO LOVE.`),
        say('WREN', `So there was this study. You ask each other 36 questions, they get more personal, and at the end you look each other in the eyes for four minutes.`),
        say('GEO', `And then what?`),
        say('WREN', `And then supposedly you're in love. It's literally a study. I want to see if it works.`),
        say('WREN', `"Given the choice of anyone in the world, whom would you want as a dinner guest?"`, `(reading)`),
        say('GEO', `Donald Glover.`),
        say('WREN', `Same, honestly.`),
        act(`The first set goes fast. The second set slows down. By the third set the sun is going down behind Twin Peaks and the questions are hard.`),
        say('WREN', `"When did you last cry in front of another person? By yourself?"`, `(reading)`),
        act(`She looks up and waits.`),
    ],
    choices: [
        { label: `"I don't really cry."`, hint: `Stoic. True-ish. Safe.`, fx: { open: -1 }, to: 'picnic-2' },
        { label: `Tell her the real answer.`, hint: `She wants you to be more emotional. Try it.`, fx: { open: 1 }, set: ['cried'], to: 'picnic-2' },
    ],
},

'picnic-2': {
    blocks: [
        when(f => !f.cried,
            say('GEO', `I don't really cry.`),
            say('WREN', `Everybody cries.`),
            say('GEO', `I mean... I don't know. Not in front of people.`),
            say('WREN', `You're allowed to be emotional around me. I want you to be.`),
        ),
        when(f => f.cried,
            act(`He tells her. The real answer. It takes a minute to get out.`),
            act(`She doesn't try to fix it. She puts her hand on his ankle and leaves it there.`),
            vo(`I stopped being stoic because she wanted me to be more emotional. It felt good. It felt weird, but good.`),
        ),
        say('WREN', `Okay. Thirty-three. "If you were to die this evening with no opportunity to communicate with anyone, what would you most regret not having told someone?"`, `(reading)`),
        act(`He thinks about a kitchen in Austin. A pan of brownies with foil pressed down all the way around.`),
    ],
    choices: [
        { label: `Change the subject. Eat a miracle berry.`, hint: `Not today.`, fx: { open: -1 }, to: 'mberry' },
        { label: `Talk about family instead.`, hint: `Honest, just not about that.`, fx: { open: 1 }, to: 'mberry' },
        { label: `"There's somebody back home. It's complicated."`, hint: `Tell her now, before it matters more.`, fx: { honest: 2, trust: 1, open: 1 }, set: ['toldEarly'], to: 'picnic-told' },
    ],
},

'picnic-told': {
    blocks: [
        say('GEO', `There's somebody back home. In Austin.`, `(slow)`),
        when(f => f.saidNo, say('GEO', `I told her not to wait for me. But we were... it was a thing. For a while.`)),
        when(f => f.saidYes, say('GEO', `And I told her to wait for me. I don't know why I said that.`)),
        when(f => f.saidOpen, say('GEO', `We're open. That's what we said. I don't really know what it means, honestly.`)),
        say('WREN', `Is it over?`),
        say('GEO', `I think so.`),
        say('WREN', `You think so.`),
        act(`She's quiet for a while. A train goes by.`),
        say('WREN', `Okay. Thank you for telling me. I'd rather know.`),
    ],
    next: 'mberry',
},

'mberry': {
    blocks: [
        act(`The miracle berries. She cuts a lemon with a plastic knife. He bites into it, ready for it to hurt.`),
        act(`It tastes like lemonade. The dry wine tastes like juice. They laugh way too hard at a lemon.`),
        say('WREN', `See? Everything tastes good.`),
        act(`Then the four minutes. Eyes open. No talking. A dog barks somewhere. At minute two he wants to look away. He doesn't.`),
        vo(`The article said it was a way to get close to someone fast. It worked. Everything was good.`),
        act(`Gelato after.`),
    ],
    next: 'drive-in',
},

'drive-in': {
    blocks: [
        slug('EXT. DRIVE-IN THEATER - SAN JOSE - NIGHT'),
        gif('drivein', `a giant screen flickering over rows of windshields.`),
        cue('likeMe'),
        act(`The radio is tuned to the movie. They aren't really watching it.`),
        say('WREN', `You're different than when I met you.`),
        say('GEO', `Different how?`),
        say('WREN', `You talk now.`),
        say('GEO', `You told me to be more emotional.`),
        say('WREN', `I did. I'm glad you listened.`),
        when(f => f.open >= 1,
            act(`She puts her feet up on the dash and her head on his shoulder. The movie ends. They stay for the next one.`),
        ),
        when(f => f.open < 1,
            act(`She keeps looking at him like she's trying to figure him out. He keeps looking at the screen.`),
        ),
        journal('7/30/16',
            `Today was a great day. I cooked with her, we went wine tasting, and we did some tasteful reading in the park. I felt sophisticated.`,
            `I finished the 36 questions with her. Great way to get comfortable with someone quickly.`),
        vo(`I keep telling myself she's good for me. She's intellectual. She's fun to be around.`),
        vo(`I keep telling myself.`),
        cut('FADE OUT.'),
    ],
    next: 'int-1',
},

'int-1': {
    act: 'Intermission I',
    blocks: [
        card('INTERMISSION I', ''),
        gif('wave', `just the beat.`),
        cue('inst27', `Let it play out, or don't. Nobody's grading you.`),
    ],
    next: 'work-week',
},

// ─────────────────────────────────────────────────────────── ACT II ──

'work-week': {
    act: 'Act II',
    blocks: [
        card('ACT II', 'Can It Be More'),
        slug('INT. THE OFFICE - SAN FRANCISCO - DAY'),
        gif('office', `a desk, a monitor, a pull request still waiting on review.`),
        act(`Intern life. Free lunch. Tea time at three. A massive codebase that was here before him and will be here after.`),
        act(`His project is three pull requests that all depend on each other. The first one has been stuck for days. His dev app won't even run.`),
        act(`Return offers are coming. Nobody on the team talks about it. Everybody thinks about it.`),
        sms('WREN', `baseball game tonight with my coworkers! come`),
        act(`His to-do list is taped to the monitor: DESIGN. INTERVIEW PREP. SLEEP. He hasn't touched it all week.`),
    ],
    choices: [
        { label: `Ask for help.`, hint: `You hate asking. Ask anyway.`, fx: { grind: 1, open: 1 }, set: ['askedHelp'], to: 'work-after' },
        { label: `Stay late and grind it out alone.`, hint: `Sacrifice sleep. Get it done.`, fx: { grind: 2, trust: -1 }, set: ['grindedAlone'], to: 'work-after' },
        { label: `Go to the game with Wren.`, hint: `The PR will still be stuck tomorrow.`, fx: { open: 1, trust: 1, grind: -1 }, set: ['ballgame'], to: 'work-after' },
    ],
},

'work-after': {
    blocks: [
        when(f => f.askedHelp,
            act(`He asks. Turns out the engineer next to him doesn't know what's going on either. They figure out it's a dependency issue together, pulling packages out one at a time until the thing runs.`),
            vo(`I was able to ask for help without feeling anxious. And it was nice to see she didn't know what was going on either.`),
        ),
        when(f => f.grindedAlone,
            act(`He stays until the cleaning crew comes. Reinstalls node packages for the fifth time. At 11 PM he texts Wren "sorry, got stuck at work."`),
            sms('WREN', `ok`),
            act(`Just "ok."`),
        ),
        when(f => f.ballgame,
            act(`Garlic fries. Wren's coworkers are loud and nice and take him in like he's been around forever. One of them is a hacker who speaks at DEF CON. He says it like it's nothing.`),
            vo(`How sick is that? I need to step up my security game. And my design game.`),
        ),
        journal('8/8/16',
            `My manager said all the interns on our team have gotten return offers, so that made me feel better.`,
            `But I still feel super anxious. I feel like I will be so devastated if I'm the one who doesn't get one.`),
    ],
    next: 'silent-disco',
},

'silent-disco': {
    blocks: [
        slug('EXT. SANTA CRUZ BOARDWALK - NIGHT'),
        gif('disco', `three colors of headphones. one crowd. no sound.`),
        act(`The intern trip. Roller coasters, BBQ, and at the end of the night a silent disco: everybody in glowing headphones, three channels, red, blue and green. From outside it's a hundred people dancing to nothing.`),
        act(`On the bus ride down he ran out of things to talk about with the people next to him. So he looked at what they were wearing, what was on their phones, and asked about that.`),
        act(`Now someone hands him headphones. He can't hear anything until he picks a channel.`),
        vo(`Everybody's dancing together but nobody can hear what anybody else is hearing. That would be a sick idea for VR. Different channels. Different rooms people can choose to go to.`),
    ],
    choices: [
        { label: `Red. Hip hop instrumentals.`, hint: `The stuff that keeps you awake, alert, alive.`, fx: { open: 1 }, set: ['discoRed'], to: 'jay-call' },
        { label: `Green. Somebody freestyling over a loop.`, hint: `The part of you that's been quiet for years.`, fx: { open: 1, grind: 1 }, set: ['flows'], to: 'jay-call' },
        { label: `Take the headphones off and watch.`, hint: `You're not really here. You're writing about it.`, fx: { open: -1 }, set: ['watcher'], to: 'jay-call' },
    ],
},

'jay-call': {
    blocks: [
        slug('INT. THE OFFICE - KITCHEN - TEA TIME'),
        gif('tea', `two mugs. steam. a talk about design that turns into something else.`),
        act(`Tea time. GEO and DANIEL, a coworker he talks design with every chance he gets, lean on the counter.`),
        say('DANIEL', `So how's the designer?`),
        say('GEO', `Man. She's so cool. We did these 36 questions, it's like a study, and then we went to a drive-in in San Jose...`),
        act(`He tells him all of it.`),
        when(f => f.toldEarly,
            say('GEO', `And I already told her about Josie.`),
            say('DANIEL', `Already? How'd that go?`),
            say('GEO', `It was one of the questions. She said thank you for telling me.`),
            say('DANIEL', `That's a good sign. Honestly.`),
        ),
        when(f => !f.toldEarly,
            say('GEO', `Should I tell her about Josie?`),
            when(f => f.saidNo,
                say('DANIEL', `What would you even tell her? You told Josie not to wait. You're single.`),
            ),
            when(f => f.saidOpen,
                say('DANIEL', `You and Josie are open, right? Then there's nothing to tell yet. Don't make it a thing.`),
            ),
            when(f => f.saidYes,
                say('DANIEL', `Wait. You told Josie to wait for you?`),
                say('GEO', `...`),
                say('DANIEL', `Then no. Not yet. Figure out what you're doing first.`),
            ),
        ),
    ],
    choices: [
        { if: f => f.toldEarly, label: `Finish your tea. Text Wren.`, to: 's-arrives' },
        { if: f => !f.toldEarly, label: `Take Daniel's advice. Say nothing.`, hint: `He's usually right about design. Maybe he's right about this.`, fx: { honest: -1 }, set: ['listenedJay'], to: 's-arrives' },
        { if: f => !f.toldEarly, label: `Call Wren tonight. Tell her.`, hint: `Honesty is one of your three core values.`, fx: { honest: 2, trust: 1 }, set: ['toldEarly'], to: 'tell-k-night' },
    ],
},

'tell-k-night': {
    blocks: [
        slug(`INT. GEO'S SUBLET - THAT NIGHT`),
        gif('phone', `on the floor of the sublet. no couch. phone glow.`),
        sms('GEO', `can i call you? it's not bad, i just want to tell you something`, 'out'),
        sms('WREN', `ok now i'm nervous`),
        act(`He calls. He tells her about Josie.`),
        say('WREN', `Is it over?`, `(V.O., on the phone)`),
        when(f => f.saidNo, say('GEO', `I told her not to wait for me.`)),
        when(f => f.saidOpen, say('GEO', `We said we'd stay open. I don't really know if that means it's over. I just didn't want to not tell you.`)),
        when(f => f.saidYes, say('GEO', `It should be. I told her to wait, which was dumb. I'm telling you now.`)),
        act(`A long silence.`),
        say('WREN', `Okay. Thank you for telling me. Just don't make me regret it.`, `(V.O.)`),
    ],
    next: 's-arrives',
},

's-arrives': {
    blocks: [
        slug('INT. MB360 - LOBBY - DAY'),
        sms('JOSIE', `surprise`),
        sms('JOSIE', `look up`),
        cue('sweetChin', `Can't leave you alone. Don't know how to let go.`),
        act(`Josie is standing in the lobby with a duffel bag.`),
        when(f => f.saidNo, say('JOSIE', `I know you said don't wait. I didn't wait. I visited.`)),
        when(f => f.saidYes, say('JOSIE', `I got tired of waiting.`)),
        when(f => f.saidOpen, say('JOSIE', `We're open, right? So I came to see you.`)),
        say('JOSIE', `Are you happy to see me? You look weird. Should I not have come?`),
        act(`She hugs him. His phone buzzes in his pocket against her.`),
        sms('WREN', `dolores tonight? i'm bringing the miracle berries`),
        act(`He turns it face down. Josie notices. Josie notices everything.`),
    ],
    choices: [
        { label: `Tell Wren a "friend from home" is in town.`, hint: `Half true. Which means half not.`, set: ['halfTruth'], to: 's-night' },
        { label: `Go dark on Wren for the weekend.`, hint: `Deal with it Monday.`, fx: { trust: -1, honest: -1 }, set: ['wentDark'], to: 's-night' },
        { label: `Tell Josie about Wren. Right there in the lobby.`, hint: `Somebody should know everything.`, fx: { honest: 1, strings: -1 }, set: ['toldS'], to: 's-night' },
    ],
},

's-night': {
    blocks: [
        slug(`INT. GEO'S SUBLET - NIGHT`),
        act(`Josie makes herself at home in about an hour.`),
        act(`She has brownies. She has a movie she wants to watch. She wants to get high and stay in. It's what they always do.`),
        say('JOSIE', `Let's just stay in. I missed you.`),
        act(`Across the room, his laptop is open. The pull request still hasn't landed. His to-do list hasn't moved.`),
        vo(`Whenever I hang out with her I don't get any work done. I know I associate her with all the things I want to put away, like smoking and wasting time.`),
        vo(`And I know she'd support me not smoking if I told her that's what I want. She's in the business of helping people do what they want to do. Whatever it is.`),
    ],
    choices: [
        { label: `Stay in. Smoke. The whole thing.`, hint: `It's easy. It's always easy.`, fx: { strings: 1, grind: -1 }, set: ['stayedIn'], to: 's-weekend' },
        { label: `"I have to work on my project tonight."`, hint: `You are your own man. Act like it.`, fx: { grind: 1, strings: -1 }, set: ['choseWork'], to: 's-weekend' },
        { label: `Watch the movie with her. Don't smoke.`, hint: `Be in the moment without the thing that takes you out of it.`, fx: { grind: 1, open: 1 }, set: ['sober'], to: 's-weekend' },
    ],
},

's-weekend': {
    blocks: [
        when(f => f.stayedIn,
            act(`The movie ends. Another one starts. The laptop goes to sleep on its own.`),
        ),
        when(f => f.choseWork,
            act(`He works in the corner with headphones on, hip hop instrumentals, while she watches the movie by herself. She falls asleep on his floor. He gets one thing done.`),
        ),
        when(f => f.sober,
            act(`She gets high. He doesn't. First time that's ever happened. They watch the whole movie and he's actually there for it.`),
        ),
        when(f => f.halfTruth,
            sms('GEO', `friend from home is in town this weekend. rain check?`, 'out'),
            when(f => f.toldEarly,
                sms('WREN', `is it her`),
                act(`He stares at the screen for a full minute.`),
                sms('GEO', `yes`, 'out'),
                sms('WREN', `ok`),
            ),
            when(f => !f.toldEarly, sms('WREN', `have fun!! take them to the big slide`)),
        ),
        when(f => f.wentDark,
            act(`Three texts from Wren go unanswered. Then a fourth: "hello??" He sees it come in and doesn't answer, which is also an answer.`),
        ),
        when(f => f.toldS,
            say('GEO', `I've been seeing somebody out here.`),
            act(`Josie's smile stays a second after the rest of her stops.`),
            say('JOSIE', `Okay.`),
            say('JOSIE', `Was it because of something I did?`),
            say('GEO', `No. It's not you.`),
            say('JOSIE', `I already bought my ticket, so you still have to show me around.`),
        ),
        slug('MONTAGE - SAN FRANCISCO - THE WEEKEND'),
        act(`- Josie on the giant slide at the playground, screaming the whole way down.`),
        act(`- GEO checking his phone at a taqueria. Josie watching him check his phone.`),
        act(`- The two of them walking past Dolores Park. He goes the long way around it. She doesn't ask.`),
        act(`- Sunday night. Josie on his floor, scrolling.`),
        say('JOSIE', `Childish Gambino's doing a show in Joshua Tree. Out in the desert. Can we go?`),
        say('JOSIE', `One last hoorah. Then I'll go home and leave you alone.`),
        say('JOSIE', `Probably.`, `(beat)`),
    ],
    choices: [
        { label: `Go to Joshua Tree with her.`, hint: `One last hoorah.`, set: ['wentJT'], to: 'joshua-tree' },
        { label: `Don't go.`, hint: `Let it end in San Francisco.`, fx: { strings: -1, trust: 1 }, set: ['skippedJT'], to: 'stay-in-sf' },
    ],
},

'stay-in-sf': {
    blocks: [
        say('GEO', `I can't go. I don't think I should.`),
        act(`Josie looks at him for a long time. Then she closes the laptop.`),
        say('JOSIE', `Okay. I'll change my flight.`),
        slug('EXT. SFO - DEPARTURES - MORNING'),
        act(`A short hug.`),
        say('JOSIE', `I hope she's worth it.`),
        act(`She doesn't look back. He watches her go anyway.`),
    ],
    next: 'palo-alto',
},

'joshua-tree': {
    blocks: [
        slug('INT. RENTAL CAR - I-10 EAST - DUSK'),
        gif('highway', `lane lines, wind turbines, the sun going down in the rearview.`),
        act(`Wind turbines outside Palm Springs. Josie has her feet on the dash.`),
        say('JOSIE', `Does she know you're out here with me?`),
        when(f => f.toldS || f.toldEarly, say('GEO', `She knows about you. She doesn't know about this.`)),
        when(f => !f.toldS && !f.toldEarly, say('GEO', `She doesn't know about you at all.`)),
        act(`Josie takes her feet down.`),
        say('JOSIE', `You should tell her. Right now. If it was me I'd want to know.`),
        say('GEO', `Why do you care?`),
        say('JOSIE', `Because I care about you. And you're not going to tell her unless somebody makes you.`),
    ],
    choices: [
        { label: `Call Wren. Right now, with Josie in the car.`, hint: `She's going to be pissed.`, fx: { honest: 2 }, set: ['calledK'], to: 'the-call' },
        { label: `"I'll tell her when I get back."`, hint: `You won't.`, fx: { honest: -1 }, set: ['hidTrip'], to: 'concert' },
    ],
},

'the-call': {
    blocks: [
        act(`He pulls over. Hazards on. Gets out of the car.`),
        gif('roadside', `hazards blinking on the shoulder of the I-10. wind turbines.`),
        say('GEO', `I'm on my way to Joshua Tree. With Josie. For the Gambino show. I should have told you before I left.`),
        say('WREN', `You're with her right now?`, `(V.O.)`),
        act(`Through the windshield, Josie gives a small wave.`),
        when(f => f.toldEarly, say('WREN', `I believed you. When you said it was over, I believed you.`, `(V.O.)`)),
        when(f => !f.toldEarly, say('WREN', `Who is she? Actually, no. I can't do this right now.`, `(V.O.)`)),
        say('WREN', `I have to go.`, `(V.O.)`),
        act(`She hangs up. He stands on the side of the I-10 for a long time.`),
    ],
    next: 'concert',
},

'concert': {
    blocks: [
        slug('EXT. JOSHUA TREE - THE SHOW - NIGHT'),
        gif('desert', `stage lights cutting through dust. a joshua tree with its arms up.`),
        cue('tuEres', `I used to look upon the moon. Now I'm a lunatic.`),
        act(`The stage looks like a spaceship landed in the desert. The bass comes up through the sand.`),
        act(`It gets trippy. The stars get closer. A Joshua tree waves at him, he's pretty sure.`),
        act(`Josie dances like nobody's waiting on her. GEO looks at the moon and thinks about a lemon that tasted like lemonade.`),
        when(f => f.calledK,
            act(`2:14 AM. His phone lights up.`),
            sms('WREN', `i'm still mad`),
            sms('WREN', `but thank you for telling me`),
            sms('WREN', `be safe`),
        ),
        when(f => f.hidTrip,
            act(`Josie pulls him in for a picture under the lights. She posts it before he can say anything.`),
            say('JOSIE', `Tagged you.`),
        ),
    ],
    next: (f) => (f.calledK ? 'forgiven' : 'spotted'),
},

'forgiven': {
    blocks: [
        slug(`INT. WREN'S APARTMENT - THREE DAYS LATER`),
        cue('ehyeah', `She gave him another chance. She was the one he wanted.`),
        act(`She opens the door. She doesn't say anything at first. Then she says a lot. He takes it.`),
        say('WREN', `That was your one. You don't get another one.`),
        say('GEO', `I know.`),
        say('WREN', `Okay.`, `(beat)`),
        act(`She lets him in.`),
        vo(`Picture a crowded room, good lighting, and the camera zooms in on us and hearts float up. Damn. She the one.`),
    ],
    fx: { trust: 1 },
    set: ['forgiven'],
    next: 's-leaves',
},

'spotted': {
    blocks: [
        slug(`INT. GEO'S SUBLET - MORNING`),
        cue('spotted'),
        act(`He wakes up with sand in his ears. Eleven notifications.`),
        act(`One is from Wren. A screenshot of Josie's post. The two of them under the stage lights.`),
        sms('WREN', `spotted`),
        sms('WREN', `so that's the friend from home`),
        when(f => f.toldEarly, sms('WREN', `you told me about her and you still couldn't tell me this?`)),
        sms('WREN', `don't text me for a while`),
        act(`He types four different replies. He sends none of them.`),
    ],
    fx: { trust: -3 },
    set: ['kDone'],
    next: 's-leaves',
},

's-leaves': {
    blocks: [
        slug('EXT. SFO - DEPARTURES - MORNING'),
        act(`Josie, duffel bag, sunglasses. A shorter hug this time.`),
        say('JOSIE', `Told you I'd leave you alone.`),
        say('GEO', `You said probably.`),
        say('JOSIE', `Yeah. I did.`),
        act(`She goes into the terminal. He has a few weeks of summer left.`),
    ],
    next: (f) => (f.kDone ? 'last-weeks-alone' : 'palo-alto'),
},

'palo-alto': {
    blocks: [
        slug(`EXT. WREN'S FAMILY'S STREET - PALO ALTO - A SUNNY DAY`),
        cue('sweepYou'),
        gif('paloalto', `a sunny street in palo alto. small houses. big trees.`),
        act(`Sun everywhere. Lemon trees. Bikes in driveways. The houses are smaller than he expected. He grew up in a 2,000 square foot house in Texas. Theirs is smaller.`),
        when(f => f.forgiven, act(`Wren squeezes his hand on the walk up. "You're on probation," she says. She's half joking.`)),
        vo(`This is surreal. I'm living that Cali life I dreamed about growing up.`),
        slug(`INT. WREN'S FAMILY HOME - AFTERNOON`),
        act(`Her family is warm with him. Lunch. Questions about school.`),
        act(`At some point they say something about giving him a second chance. Later he won't remember what it was about. Just that they said it, and that the sun was out.`),
    ],
    choices: [
        { label: `Thank them. Mean it.`, hint: `Say it in front of her family.`, fx: { open: 1, trust: 1 }, set: ['claimedK'], to: 'goodbye-k' },
        { label: `Laugh it off.`, hint: `When in doubt, do a bit.`, fx: { open: -1 }, set: ['dinnerBit'], to: 'goodbye-k' },
        { label: `Just take it all in.`, hint: `The sun, the street, all of it.`, to: 'goodbye-k' },
    ],
},

'goodbye-k': {
    blocks: [
        when(f => f.claimedK,
            act(`He thanks them. Not the polite kind. Wren looks at him like he just said something she didn't know he could say.`),
        ),
        when(f => f.dinnerBit,
            act(`He makes a joke. It lands okay. Wren gives him a look that says she noticed he dodged.`),
        ),
        slug('EXT. THE PLAYGROUND - CHINA BASIN - LAST NIGHT OF SUMMER'),
        gif('slide-night', `two people on a slide built for one.`),
        act(`The giant slide from the first day. It's 11 PM. They're the only ones here.`),
        say('WREN', `So what happens when you go back?`),
        say('GEO', `Long distance, I guess.`),
        say('WREN', `Can you do long distance?`),
        say('GEO', `I don't know. I've never tried.`),
        say('WREN', `Promise me if it gets bad you'll tell me. Don't just disappear.`),
        say('GEO', `I promise.`),
        act(`They go down the slide together. It's not built for two people. They do it anyway.`),
        cut('FADE OUT.'),
    ],
    next: 'return-offer',
},

'last-weeks-alone': {
    blocks: [
        slug('EXT. CHINA BASIN - VARIOUS - THE LAST WEEKS OF SUMMER'),
        gif('bay', `the fog again.`),
        act(`- GEO walks past Whole Foods and doesn't go in.`),
        act(`- GEO at Dolores Park with one copy of the book. He doesn't open it.`),
        act(`- GEO at the top of the giant slide at night, not going down.`),
        vo(`When you've run around a city with somebody, everything reminds you of them.`),
        cut('FADE OUT.'),
    ],
    next: 'return-offer',
},

'return-offer': {
    blocks: [
        slug('INT. CONFERENCE ROOM - LAST WEEK OF THE INTERNSHIP - DAY'),
        act(`Just him and his mentor.`),
        act(`His mentor tells him.`),
        say('MENTOR', `We've really enjoyed having you this summer. You grew a lot.`),
        say('MENTOR', `We're not able to extend a full-time offer right now.`),
        act(`He nods. He keeps nodding.`),
    ],
    choices: [
        { label: `Thank them. Ask what to work on.`, hint: `Use it as a springboard.`, fx: { grind: 1, open: 1 }, set: ['tookFeedback'], to: 'return-offer-2' },
        { label: `Say "no worries" and leave.`, hint: `Stoic. Always stoic.`, fx: { open: -1 }, set: ['bottledOffer'], to: 'return-offer-2' },
        { if: f => !f.kDone, label: `Go to the stairwell and call Wren.`, hint: `You promised: if it gets bad, tell her.`, fx: { open: 1, trust: 1, honest: 1 }, set: ['stairwellK'], to: 'return-offer-2' },
    ],
},

'return-offer-2': {
    blocks: [
        when(f => f.tookFeedback,
            act(`They tell him. Code quality. Asking for help sooner. Not getting stuck alone for days. He writes it all down.`),
            vo(`I may work long hours on a feature that never ships. That's part of it. No matter what happens I should take this experience and use it as a springboard.`),
        ),
        when(f => f.bottledOffer,
            act(`He's outside before his face does anything. He walks all the way to the water without noticing he's walking.`),
        ),
        when(f => f.stairwellK,
            act(`Concrete walls. Wren picks up on the second ring.`),
            say('WREN', `Hey. What's wrong?`, `(V.O.)`),
            say('GEO', `I didn't get the offer.`),
            say('WREN', `Come over. I'll cook. You don't have to talk about it.`, `(V.O.)`),
        ),
        journal('8/30/16',
            `I'm still salty about not getting a full time offer.`,
            `I may even change my core values from love, honesty, and excellence to love, honesty, and do/get shit done.`),
    ],
    choices: [
        { label: `Change it: "love, honesty, get shit done."`, hint: `Strict schedule. Design portfolio. Interview prep every day.`, fx: { grind: 2, strings: -1 }, set: ['newValues'], to: 'int-2' },
        { label: `Keep it: "love, honesty, excellence."`, hint: `Don't let one no rewrite who you are.`, fx: { honest: 1, open: 1 }, set: ['oldValues'], to: 'int-2' },
    ],
},

'int-2': {
    act: 'Intermission II',
    blocks: [
        card('INTERMISSION II', ''),
        gif('wave', `cellos.`),
        cue('inst28', `What the breakup feels like with no words on it.`),
    ],
    next: 'austin',
},

// ─────────────────────────────────────────────────────────── ACT III ──

'austin': {
    act: 'Act III',
    blocks: [
        card('ACT III', 'The Dump Move'),
        slug('EXT. AUSTIN - FALL SEMESTER'),
        gif('scroll', `a thumb scrolling. a thumb stopping.`),
        cue('snowWhite', `Situation different now, but you been looking nice.`),
        cue('refill', `Pairs with Snow White.`),
        act(`Back in Texas. A to-do list on the wall: ALL A'S. KICKASS PORTFOLIO. DESIGN INTERNSHIP FOR SPRING. FULL TIME OFFERS. GET BETTER AT ALGORITHMS. (Underlined: WHICH NEEDS TO START NOW.)`),
        when(f => f.kDone,
            act(`Wren is all over his phone without ever texting him. Stories. Sunsets. She looks happy. He isn't in any of it.`),
        ),
        when(f => !f.kDone,
            act(`He and Wren FaceTime every night. An hour at first. Then forty minutes. Then "can we do tomorrow, I'm so tired."`),
            when(f => f.claimedK, act(`She still calls him "my guy" when her roommate walks in. He holds on to that.`)),
        ),
        when(f => !f.kDone, act(`Wren plans their calls like meetings. Times blocked out. A shared doc of books to read. It's how she shows she cares.`)),
        act(`Late one night, a little too much prosecco, he texts Josie even though he knows she's asleep. He refuses to call her.`),
        vo(`Stay strong man. Remember running for 30 minutes straight whenever you want to give up.`),
        slug('EXT. CHURCH PARKING LOT - SUNDAY'),
        act(`Josie is waiting by his car after church.`),
        say('JOSIE', `I made brownies. Can I come over? Or is that weird now. Tell me if it's weird.`),
    ],
    next: 'austin-s',
},

'austin-s': {
    blocks: [
        act(`He finished the woodpecker book last night. It's on the passenger seat.`),
        say('JOSIE', `I don't want to go home yet. Let's just hang out.`),
        say('JOSIE', `I really think we could grow together, you know? If you let us.`),
        vo(`She doesn't want to leave. All she wants to do is get high and hang out. And I have a list on my wall.`),
        vo(`I'm glad she still wants to be my friend. I'm sad that I've hurt her. But I know what's best for me.`),
        when(f => f.newValues, vo(`Love. Honesty. Get shit done.`)),
        when(f => f.oldValues, vo(`Love. Honesty. Excellence.`)),
    ],
    choices: [
        { label: `End it. Just friends now.`, hint: `For Wren. For your list. For you.`, fx: { honest: 1, strings: -1, grind: 1 }, set: ['footDown'], to: 'austin-s-2' },
        { label: `"One more night."`, hint: `You've said that before.`, fx: { strings: 2, grind: -1 }, set: ['oneMore'], to: 'austin-s-2' },
        { label: `Tell her what you want this semester.`, hint: `The list. Out loud.`, fx: { honest: 1, open: 1, grind: 1 }, set: ['toldPlan'], to: 'austin-s-2' },
    ],
},

'austin-s-2': {
    blocks: [
        when(f => f.footDown,
            say('GEO', `I don't think we should keep doing this. The open thing. Any of it. I want to be friends with you. For real.`),
            say('JOSIE', `I think we could grow together.`),
            say('GEO', `I know you do.`),
            act(`She nods. She looks at the brownies in her lap.`),
            say('JOSIE', `Was it something I did?`),
            say('GEO', `No. I promise. It's me.`),
            say('JOSIE', `Okay. Can I still make you brownies sometimes?`),
            say('GEO', `Yeah. Of course.`),
        ),
        when(f => f.oneMore,
            act(`One more night. The movie, the brownies, the lights down.`),
            vo(`I'll put my foot down tomorrow. I'm really good at tomorrow.`),
        ),
        when(f => f.toldPlan,
            act(`He tells her everything on the list. Grades. Portfolio. Design internship. Algorithms. Interview prep every day.`),
            say('JOSIE', `Okay. Then I'll help. If you want to not smoke, we won't smoke. Just tell me what you want.`),
            act(`She means it. She always means it. That's what makes it hard.`),
        ),
    ],
    next: (f) => (f.kDone ? 'the-get-down' : 'tell-wren'),
},

'tell-wren': {
    blocks: [
        slug(`INT. GEO'S APARTMENT - AUSTIN - NIGHT`),
        gif('phone', `on his floor in Austin. a FaceTime, connecting.`),
        act(`Wren on FaceTime, two hours behind, still in her work clothes.`),
        vo(`She doesn't know about after. After Josie and I ended the open thing, we were still friends with benefits. Wren has no idea.`),
    ],
    choices: [
        { label: `Tell her. All of it.`, hint: `It's going to hurt her. It's the truth.`, fx: { honest: 2, trust: -1, open: 1 }, set: ['toldFwb'], to: 'tell-wren-2' },
        { label: `Don't. It's over now anyway.`, hint: `Is it?`, fx: { honest: -2 }, set: ['hidFwb'], to: 'tell-wren-2' },
    ],
},

'tell-wren-2': {
    blocks: [
        when(f => f.toldFwb,
            say('GEO', `There's something I didn't tell you. After Josie and I stopped being open, we were still... friends with benefits. For a while.`),
            act(`Wren doesn't say anything.`),
            say('WREN', `I had no clue.`),
            say('WREN', `I had no clue at all.`),
            act(`She's not angry. It's worse than angry.`),
            vo(`It's affecting her a lot. Now I need to put my foot down with Josie for real.`),
        ),
        when(f => f.hidFwb,
            act(`They talk about her day. Her coworkers. A book she's reading. He laughs at the right parts.`),
            vo(`I'm my own man. I make my own decisions. I just don't tell anybody what they are.`),
        ),
    ],
    next: 'the-get-down',
},

'the-get-down': {
    blocks: [
        slug(`INT. GEO'S APARTMENT - AUSTIN - A WEEKEND IN OCTOBER`),
        gif('notebook', `late night. laptop glow. a notebook filling up with rhymes.`),
        act(`He's been fighting his vices all day. He smoked three times. He still feels like he won: he outlined his paper, worked on an iOS app and a website, and did all of it high.`),
        act(`On the laptop, The Get Down. A kid who flows all day, every day, whatever he's doing.`),
        journal('10/2/16',
            `That is what I lost throughout the years. I am trying to bring it back, and the more I surround myself with that creative expression, the more it flows out of me.`,
            `My mind just buzzes with words and rhymes. It is wonderful. Only if I could create the same effect for computer science.`),
        when(f => f.flows, act(`He thinks about the green channel at the boardwalk. A voice in his headphones rapping over a loop. He wants to be that voice.`)),
    ],
    choices: [
        { label: `Freestyle. Right now. Record it.`, hint: `The words are already there.`, fx: { open: 1 }, set: ['flowsNow'], to: 'the-get-down-2' },
        { label: `Close the laptop. Do algorithms.`, hint: `Interview prep is the most productive thing you can do.`, fx: { grind: 2 }, set: ['studied'], to: 'the-get-down-2' },
        { label: `Text Josie.`, hint: `It's 1 AM. You know what she'll say.`, fx: { strings: 1, grind: -1 }, set: ['textedS'], to: 'the-get-down-2' },
    ],
},

'the-get-down-2': {
    blocks: [
        when(f => f.flowsNow,
            act(`He hits record. The first bars are stiff. By the third minute they're not. For the first time in years he's rhyming without thinking about it.`),
            vo(`I need to do this every day.`),
        ),
        when(f => f.studied,
            act(`Two hours of algorithms. He gets a little better. It doesn't feel like winning. It feels like homework.`),
        ),
        when(f => f.textedS,
            sms('GEO', `u up`, 'out'),
            sms('JOSIE', `always`),
            act(`He closes the notebook.`),
        ),
    ],
    next: 'halloween',
},

'halloween': {
    blocks: [
        slug('INT. HOUSE PARTY - AUSTIN - HALLOWEEN NIGHT'),
        gif('party', `orange and purple light, a fog machine on a loop.`),
        act(`Josie invited him. They're just friends now. That's what they've been saying.`),
        act(`Around midnight she pulls him into the hallway.`),
        say('JOSIE', `I know. I know. I just...`),
        act(`She kisses him.`),
    ],
    choices: [
        { label: `Kiss her back.`, hint: `You can't say no. You never could.`, fx: { strings: 2, trust: -2 }, set: ['kissed'], to: 'sick' },
        { label: `Pull away. "I can't."`, hint: `True. Still hurts.`, fx: { honest: 1, strings: -1 }, set: ['pulledAway'], to: 'sick' },
        { label: `Go out to the porch and call Wren.`, hint: `You promised: if it gets bad, tell her.`, fx: { honest: 1, open: 1, trust: 1 }, set: ['porchCall'], to: 'sick' },
    ],
},

'sick': {
    blocks: [
        when(f => f.kissed,
            act(`He kisses her back. Somebody yells "get a room" and they don't.`),
        ),
        when(f => f.pulledAway,
            act(`He steps back. She nods too fast and goes back into the party.`),
        ),
        when(f => f.porchCall,
            act(`He goes out to the porch. It's 10 PM in California.`),
            when(f => f.kDone,
                act(`It rings and rings. Voicemail. He hangs up before the beep. At least he called.`),
            ),
            when(f => !f.kDone,
                say('GEO', `Josie kissed me. I didn't kiss her back. I'm telling you because I said I would.`),
                say('WREN', `...Okay. Thank you for telling me. Go home. Drink some water.`, `(V.O.)`),
            ),
        ),
        slug(`INT. GEO'S APARTMENT - AUSTIN - NEXT MORNING`),
        act(`He wakes up with a fever and a sore throat.`),
        when(f => f.kissed, sms('GEO', `you got me sick`, 'out')),
        when(f => !f.kissed, sms('GEO', `you got me sick. i didn't even kiss you back`, 'out')),
        sms('JOSIE', `worth it`),
    ],
    next: 'sf-interview',
},

'sf-interview': {
    blocks: [
        slug('INT. TECH COMPANY CAFETERIA - SAN FRANCISCO - DAY'),
        cue('sawYou', `This one happened exactly like this.`),
        gif('cafeteria', `a tray going onto a belt. everything slows down.`),
        act(`Months later. GEO is back in San Francisco for an interview. Lunch with a friend from college at the tech company with the best food in the city. They hire two-star Michelin chefs.`),
        act(`He goes to put his dishes up, and there she is. Wren. Twenty feet away.`),
        act(`He freezes.`),
    ],
    choices: [
        { label: `Walk the other way. Send flowers later.`, hint: `"let's catch up. meet me at the playground at 6pm. -m"`, set: ['flowers'], to: 'playground' },
        { label: `Walk over and say hi.`, hint: `Right now. No plan.`, set: ['saidHi'], to: 'say-hi' },
        { label: `Do nothing. Fly home.`, hint: `Give her space.`, set: ['flewHome'], to: 'fly-home' },
    ],
},

'playground': {
    blocks: [
        act(`He turns around and walks the other way. At the elevator a girl comes up and stares at his badge. Probably her friend, trying to figure out how he got in. He doesn't say anything.`),
        slug('INT. UBER - LATER'),
        act(`He orders flowers to be sent to her. In the message box he types:`),
        sms('GEO', `let's catch up. meet me at the playground at 6pm. -m`, 'out'),
        slug('EXT. THE PLAYGROUND - CHINA BASIN - 6:00 PM'),
        gif('playground', `the giant slide in daylight. nobody on it.`),
        act(`6:00. He sits at the bottom of the giant slide.`),
        act(`6:15. A dad pushes a kid on the swings.`),
        act(`6:40. The fog comes in.`),
        act(`7:30. The lights at the ballpark come on. She doesn't come.`),
        vo(`I made a song the next day.`),
        cue('lifeMoves', `The day after the playground.`),
    ],
    next: 'ending',
},

'say-hi': {
    blocks: [
        act(`He puts his tray down and walks over before he can talk himself out of it.`),
        say('GEO', `Hey.`),
        act(`Wren turns around.`),
        when(f => f.trust >= 2 && f.open >= 2 && !f.kDone,
            act(`Her face does a lot of things at once. Then it settles, and it's a smile.`),
            say('WREN', `You walked over.`),
            say('GEO', `I almost didn't.`),
            say('WREN', `I know. I saw you freeze.`),
            say('WREN', `Do you want to get coffee? Like, actually catch up.`),
            say('GEO', `Yeah. I'd really like that.`),
        ),
        when(f => !(f.trust >= 2 && f.open >= 2 && !f.kDone),
            act(`She's polite. Warm, even. The way you're warm with somebody from a long time ago.`),
            say('WREN', `It's really good to see you. You look good.`),
            act(`A friend appears next to her, staring at his badge.`),
            say('WREN', `I have to get back. Good luck with your interview, okay?`),
            act(`She means it. That's the worst part.`),
        ),
    ],
    next: (f) => (f.trust >= 2 && f.open >= 2 && !f.kDone ? 'end-ehyeah' : 'ending'),
},

'fly-home': {
    blocks: [
        act(`He puts the tray on the belt and leaves. He doesn't send anything. He doesn't say anything.`),
        slug('INT. PLANE - SFO TO AUS - NIGHT'),
        act(`Window seat. The bay goes by underneath, all lit up, and then it's just dark.`),
    ],
    next: 'ending',
},

// The ending you get depends on everything above. This scene just routes you there.
'ending': {
    blocks: [],
    next: (f) => {
        if (f.strings >= 2) return 'end-good-ones';
        if (f.honest <= 0) return 'end-not-in-one';
        return 'end-run-away';
    },
},

// ─────────────────────────────────────────────────────────── ENDINGS ──

'end-good-ones': {
    act: 'Ending',
    blocks: [
        slug(`INT. GEO'S APARTMENT - AUSTIN - WINTER`),
        cue('goodOnes'),
        act(`Josie is on his couch in his hoodie, eating a brownie out of the pan.`),
        vo(`I had the one I was a match with, and I gave that up to try and let Josie down easy. Now all I have is Josie.`),
        vo(`She can't say no either.`),
        when(f => f.newValues, vo(`Love, honesty, and get shit done. I'm doing okay on one of them.`)),
        when(f => !f.newValues, vo(`Love, honesty, and excellence. I don't know which one I broke first.`)),
        act(`She holds the pan out to him without looking up. He takes a piece.`),
        card('THE GOOD ONES GO AND THE BAD ONES STAY', 'ending · the true story'),
    ],
    ending: true,
    next: 'credits',
},

'end-ehyeah': {
    act: 'Ending',
    blocks: [
        slug('INT. COFFEE SHOP - CHINA BASIN - LATER'),
        cue('ehyeah', `Reprise. She the one.`),
        act(`Two coffees.`),
        say('WREN', `Okay, one question. Just one. "Is there something that you've dreamed of doing for a long time? Why haven't you done it?"`),
        say('GEO', `Honestly? This. Talking to you again.`),
        act(`She doesn't look away. Neither does he.`),
        vo(`Let's link in our lucid dreams.`),
        card('EHYEAH', 'ending · the one where you held on'),
    ],
    ending: true,
    next: 'credits',
},

'end-run-away': {
    act: 'Ending',
    blocks: [
        slug(`INT. GEO'S CAR - I-35 SOUTH - NIGHT`),
        cue('runAway'),
        gif('highway', `exit signs going by. one of them is hers.`),
        act(`Driving back into Austin from home. He passes her exit. Then her old exit. Then every place they used to go.`),
        vo(`When you've run around a city with somebody for so long, you can't enjoy it anymore. Everything reminds you of them.`),
        vo(`Look away. Don't look in his eye now.`),
        act(`At a red light, he opens a job board on his phone. Filters by city. Unchecks Austin.`),
        card('RUN AWAY FROM AUSTIN', 'ending · the one where you leave'),
    ],
    ending: true,
    next: 'credits',
},

'end-not-in-one': {
    act: 'Ending',
    blocks: [
        slug(`INT. GEO'S APARTMENT - AUSTIN - 2:00 AM`),
        cue('waitAround'),
        gif('scroll', `a thumb scrolling past both of them.`),
        act(`Wren is a story he taps through without watching. Josie is a story he watches twice.`),
        act(`He types "wyd" to one of them. Then to the other. Sends neither.`),
        vo(`Don't say no. Don't say yes. Wait around.`),
        card('HOW TO NOT BE IN A RELATIONSHIP', 'ending · the one where nobody stays'),
    ],
    ending: true,
    next: 'credits',
},

'credits': {
    act: 'Credits',
    blocks: [
        card('INTERMISSION III', 'roll credits'),
        gif('wave', `the last beat.`),
        cue('inst29', `Over the credits.`),
        act(`Written and scored by geo ppls. Every song here is a true story. The character is just a little more animated than me.`),
        act(`Based on a true summer. Some names have been changed.`),
    ],
    credits: true,
},

};
