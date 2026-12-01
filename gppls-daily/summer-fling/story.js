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
// What is true and what is made up: the shape of the summer, the 36 questions, the book, the
// picnic, the Joshua Tree call, the return offer, the vices-versus-the-grind fight and the
// journal pages come from the notes and journals. Dialogue is invented. JAY is invented.
// People are Josie and Wren.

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
        gif('boxes', `packing tape screeching across a box. again. again.`),
        act(`Boxes. Too many boxes for ten weeks. A mattress stripped down to the tag. A closet full of hangers holding nothing.`),
        act(`GEO (20, calm on the outside, a group chat on the inside) sits on a suitcase, trying to make it close.`),
        act(`JOSIE (20, Texas through and through, a laugh that makes strangers turn around) sits on the counter with a pan of brownies she made for the road, eating the corner piece first. It is the only correct way.`),
        say('JOSIE', `You're really leaving all this.`),
        say('GEO', `It's ten weeks.`),
        say('JOSIE', `That's what they all say. Then they come back saying "hella."`),
        act(`The zipper finally gives. He sits on the suitcase like he won something.`),
        act(`They've been "open" since the spring. Nobody has said out loud what that means since.`),
        act(`Josie stops chewing.`),
        say('JOSIE', `So... should I wait for you?`, `(not looking at him)`),
        act(`The fridge hums. Outside, a grackle loses its mind.`),
    ],
    choices: [
        { label: `"Don't wait on me."`, hint: `Honest. It stings now instead of later.`, fx: { honest: 1 }, set: ['saidNo'], to: 'cold-open-no' },
        { label: `"We stay open. Same as always."`, hint: `Sounds like honesty. Works like a loophole.`, fx: { strings: 1 }, set: ['saidOpen'], to: 'cold-open-open' },
        { label: `"...Yeah. Wait for me."`, hint: `Easy to say. Harder to mean.`, fx: { strings: 2, honest: -1 }, set: ['saidYes'], to: 'cold-open-yes' },
    ],
},

'cold-open-no': {
    blocks: [
        say('GEO', `Don't wait on me. I don't want you sitting here all summer for somebody in a different time zone.`),
        say('JOSIE', `It's two hours. Two hours different.`),
        say('GEO', `You know what I mean.`),
        act(`She hops off the counter and puts the lid back on the brownies. Presses it down all the way around, like it's important.`),
        say('JOSIE', `Okay. Then I won't.`),
        act(`She says it like a dare.`),
        cut('SMASH CUT TO:'),
    ],
    next: 'title',
},

'cold-open-open': {
    blocks: [
        say('GEO', `We stay open. Same as always. Nothing changes.`),
        say('JOSIE', `Nothing changes. In a different city. With a whole different set of people.`),
        say('GEO', `Open means we tell each other things.`),
        say('JOSIE', `Okay. So tell me things.`),
        act(`He nods. He means it, the way you mean something you haven't been tested on yet.`),
        vo(`"Open" was a word we used so we didn't have to use a better one.`),
        cut('SMASH CUT TO:'),
    ],
    next: 'title',
},

'cold-open-yes': {
    blocks: [
        say('GEO', `Yeah. Wait for me.`),
        act(`She smiles big. He smiles back, a half-second later than he should.`),
        say('JOSIE', `Okay. I'm holding you to that, California.`),
        vo(`I said it because it was easier than the truth. Everything after this is just interest on that loan.`),
        cut('SMASH CUT TO:'),
    ],
    next: 'title',
},

'title': {
    blocks: [
        card('SUMMER FLING 2 SUMMER FLING', 'aka The Love Lockdown Chronicles'),
        cue('summerFling', `Press play. Let it ride under the next few scenes.`),
        vo(`A summer fling is a bull run. Everything is green. You're winning and you don't even have to try.`),
        vo(`What comes after a bull run is the dump.`),
    ],
    next: 'china-basin',
},

'china-basin': {
    act: 'Act I',
    blocks: [
        card('ACT I', 'Bull Run'),
        slug('EXT. MB360 - CHINA BASIN, SAN FRANCISCO - DAY'),
        gif('bay', `fog rolling in over the bay. the crane lights blink. the fog wins.`),
        act(`Glass and new money. Every third person has a lanyard. GEO wheels his suitcase past the ballpark, past the drawbridge, past a playground with a giant slide that nobody over twelve should use and everybody over twenty-one does.`),
        act(`Remember that playground.`),
        slug('EXT. MB360 - ROOFTOP - NIGHT'),
        act(`Intern mixer. Free drinks with a tech logo stenciled in the foam. GEO hovers near the railing, acting like the skyline is fascinating.`),
        act(`WREN (20, Bay Area born and raised, reads in public on purpose) sits on a planter with a paperback. At a party. Unbothered.`),
        act(`The cover says STILL LIFE WITH WOODPECKER.`),
        cue('whatDoYouSay', `She hasn't looked up yet.`),
    ],
    choices: [
        { label: `Open with a terrible British accent.`, hint: `"Pardon me, is this seat reserved for woodpeckers?"`, set: ['accent'], to: 'meet-k' },
        { label: `Ask her about the book.`, hint: `Just be curious. Out loud.`, fx: { open: 1 }, set: ['askedBook'], to: 'meet-k' },
        { label: `Say nothing. Let her come to you.`, hint: `Stoic. Classic you.`, fx: { open: -1 }, set: ['stoicRoof'], to: 'meet-k' },
    ],
},

'meet-k': {
    blocks: [
        when(f => f.accent,
            say('GEO', `Pardon me, madam. Is this seat reserved for woodpeckers?`, `(British, badly)`),
            act(`She looks up. Takes in the whole situation. Decides to allow it.`),
            say('WREN', `Only the ones who can do a real accent.`, `(British, worse)`),
        ),
        when(f => f.askedBook,
            say('GEO', `Is that any good? I only see people reading on BART when their phone dies.`),
            say('WREN', `Tom Robbins. It's a love story about a princess and an outlaw who are both stuck in a pack of cigarettes. Kind of.`),
            say('GEO', `That sounds made up.`),
            say('WREN', `Everything good sounds made up.`),
        ),
        when(f => f.stoicRoof,
            act(`He says nothing. For eleven minutes. She closes the book anyway and walks right over to him.`),
            say('WREN', `You're staring at the skyline like it owes you money.`),
            say('GEO', `It does, kind of. Have you seen rent here?`),
            act(`She laughs. It counts.`),
        ),
        say('WREN', `Murakami's my favorite. This one's my guilty pleasure.`),
        act(`They talk until the free drinks run out, and then for a while after that.`),
        say('WREN', `Saturday. Whole Foods, then wine tasting, then a picnic. Get your own copy of the book. You're gonna need it.`),
        say('GEO', `Is this a date or a book club?`),
        say('WREN', `Yes.`),
    ],
    next: 'whole-foods',
},

'whole-foods': {
    blocks: [
        slug('INT. WHOLE FOODS - SATURDAY MORNING'),
        cue('littleBag', `Honeymoon phase. Turn it up.`),
        gif('aisle', `fluorescent lights. a cart with one bad wheel.`),
        act(`They speak only in British accents. Neither of them is good at it. A cashier named Brent is going through it.`),
        say('WREN', `One would like the turkey pesto, please. Two of them. For the picnic, you see.`, `(British)`),
        say('GEO', `And a wee bit of gelato for after, guv'nor.`, `(British, somehow worse)`),
        say('WREN', `"Wee" is Scottish.`, `(normal voice)`),
        say('GEO', `The Empire was vast, madam.`, `(British)`),
        act(`She drops a little packet of red berries in the basket. MIRACLE BERRIES. Mberries. Eat one and everything sour tastes sweet for an hour.`),
        say('WREN', `Science.`),
        slug('EXT. WINE COUNTRY - AFTERNOON'),
        act(`Wine tasting. He pretends to know about tannins. She pretends to believe him. Both of them buy a bottle of the driest thing on the menu. That's for later.`),
    ],
    next: 'picnic',
},

'picnic': {
    blocks: [
        slug('EXT. DOLORES PARK - LATE AFTERNOON'),
        gif('picnic', `grass, a blanket, the J-Church sliding by behind the palms.`),
        cue('thirtySix', `The song this scene is named after.`),
        act(`A blanket. Two copies of the same book. Turkey pesto sandwiches. A printout from the New York Times: THE 36 QUESTIONS THAT LEAD TO LOVE.`),
        say('WREN', `It's a real study. Three sets of twelve, and they get more personal as you go. At the end you stare into each other's eyes for four minutes.`),
        say('GEO', `Four minutes is a long time.`),
        say('WREN', `That's the point.`),
        say('WREN', `"Given the choice of anyone in the world, whom would you want as a dinner guest?"`, `(reading)`),
        say('GEO', `Donald Glover. Easy.`),
        say('WREN', `Basic. ...Okay. Mine too.`),
        act(`They fly through Set I. Set II slows down. By Set III the sun is behind Twin Peaks and the questions have teeth.`),
        say('WREN', `"When did you last cry in front of another person? By yourself?"`, `(reading)`),
        act(`She looks up from the page and waits.`),
    ],
    choices: [
        { label: `"I don't really cry."`, hint: `Stoic. True-ish. Safe.`, fx: { open: -1 }, to: 'picnic-2' },
        { label: `Tell her the real answer.`, hint: `She asked you to be less stoic. Try it.`, fx: { open: 1 }, set: ['cried'], to: 'picnic-2' },
    ],
},

'picnic-2': {
    blocks: [
        when(f => !f.cried,
            say('GEO', `I don't really cry.`),
            say('WREN', `Everybody cries. You just don't want to say it to me.`),
            say('GEO', `...Okay. That's fair.`),
            say('WREN', `You can be more emotional, you know. It won't kill you. I won't tell anyone.`),
        ),
        when(f => f.cried,
            act(`He tells her. The real one. It takes a minute to get out.`),
            act(`She doesn't say anything smart. She just puts her hand on his ankle and leaves it there.`),
            vo(`I stopped being stoic because she wanted me to be more emotional. It felt like taking off a jacket I forgot I had on.`),
        ),
        say('WREN', `Question thirty-three. "If you were to die this evening with no opportunity to communicate with anyone, what would you most regret not having told someone?"`, `(reading)`),
        act(`A beat. He thinks about a kitchen in Austin. A lid pressed down on a pan of brownies.`),
    ],
    choices: [
        { label: `Change the subject. Eat an mberry.`, hint: `Not today.`, fx: { open: -1 }, to: 'mberry' },
        { label: `Talk about family instead.`, hint: `Honest, just not about that.`, fx: { open: 1 }, to: 'mberry' },
        { label: `"There's somebody back home. It's... complicated."`, hint: `Tell her now, before it matters more.`, fx: { honest: 2, trust: 1, open: 1 }, set: ['toldEarly'], to: 'picnic-told' },
    ],
},

'picnic-told': {
    blocks: [
        say('GEO', `There's somebody back home. In Austin. We said we'd stay open, but...`, `(slow)`),
        when(f => f.saidNo, say('GEO', `I told her not to wait for me. I think I told her.`)),
        when(f => f.saidYes, say('GEO', `Actually, that's a lie. I told her to wait. I don't know why.`)),
        when(f => f.saidOpen, say('GEO', `"Open" was my word. It lets me say I was honest without having to be.`)),
        say('GEO', `It's complicated.`),
        act(`Wren closes the book with one finger in her page.`),
        say('WREN', `Is it over?`),
        say('GEO', `I think so.`),
        say('WREN', `You think so.`),
        act(`Long pause. The J-Church dings.`),
        say('WREN', `Okay. Thank you for telling me. That's literally what question thirty-three is for.`),
    ],
    next: 'mberry',
},

'mberry': {
    blocks: [
        act(`The mberries. She cuts a lemon with a plastic knife. He bites in, ready for it to hurt.`),
        act(`It tastes like lemonade. The dry wine tastes like juice. They laugh too hard at a lemon for two grown adults.`),
        say('WREN', `See? Makes everything taste good.`),
        act(`Then the four minutes. Eyes open. No talking. A dog barks somewhere. Somebody's speaker plays a song neither of them knows. At minute two he wants to look away. He doesn't.`),
        vo(`An accelerated getting-to-know-you process. That's what the article called it. That's what she was. Everything was good.`),
        act(`Gelato after. Obviously.`),
    ],
    next: 'drive-in',
},

'drive-in': {
    blocks: [
        slug('EXT. DRIVE-IN THEATER - SAN JOSE - NIGHT'),
        gif('drivein', `a giant screen flickering over rows of windshields.`),
        cue('likeMe'),
        act(`A borrowed car. The radio is tuned to the movie's FM station. They do not watch the movie.`),
        say('WREN', `You're different from the rooftop.`),
        say('GEO', `You told me to be less stoic.`),
        say('WREN', `I said that one time.`),
        say('GEO', `I listen.`),
        when(f => f.open >= 1,
            act(`She puts her feet up on the dash and her head on his shoulder. The movie ends. They stay through the next one too.`),
        ),
        when(f => f.open < 1,
            act(`She looks at him like she's still trying to read the cover. He looks at the screen like there's a quiz.`),
        ),
        journal('7/30/16',
            `finished the 36 questions with Wren. great way to get comfortable with someone fast, to be let in on what they're struggling with.`,
            `cooked together, wine tasting, reading in the park. I felt sophisticated.`),
        vo(`I keep telling myself she's good for me. Smart. Fun to be around.`),
        vo(`If you stopped the movie right here, it's a love story.`),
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
        gif('scroll', `a pull request status. still "almost approved."`),
        act(`Intern life. Free lunch with a chef's name on it. Tea time at three. A giant codebase that was here before him and will be here after, and one small feature that will not land.`),
        act(`His pull request has been "almost approved" for nine days. Two more wait behind it like cars behind a tractor.`),
        act(`Return offers go out soon. Everybody on the team is acting like they aren't thinking about it. Everybody is thinking about it.`),
        sms('WREN', `ball game tonight? the whole crew's going. bring your hat and your opinions`),
        act(`His to-do list is taped to the monitor: DESIGN. CODING INTERVIEWS. SLEEP. It has not been touched in a week.`),
    ],
    choices: [
        { label: `Ask for help. Out loud.`, hint: `Nine days of stuck. Maybe it's one question.`, fx: { grind: 1, open: 1 }, set: ['askedHelp'], to: 'work-after' },
        { label: `Stay late and grind it out alone.`, hint: `You can sleep when you're employed.`, fx: { grind: 2, trust: -1 }, set: ['grindedAlone'], to: 'work-after' },
        { label: `Go to the ball game with Wren and the crew.`, hint: `The PR will still be there tomorrow.`, fx: { open: 1, trust: 1, grind: -1 }, set: ['ballgame'], to: 'work-after' },
    ],
},

'work-after': {
    blocks: [
        when(f => f.askedHelp,
            act(`He asks. A senior engineer squints at his screen for ten seconds and says "oh, it's a dependency thing." It is. Nine days. Ten seconds.`),
            vo(`Lesson: the shortest path through a roadblock is usually a person.`),
        ),
        when(f => f.grindedAlone,
            act(`He stays until the cleaning crew comes. The PR still doesn't land. At 11 PM he texts Wren "sorry, got sucked in."`),
            act(`She sends a thumbs-up, which is worse than a paragraph.`),
        ),
        when(f => f.ballgame,
            act(`The crew is loud, the hot dogs are fine, and Wren's friends adopt him on the spot. One of them speaks at hacker conferences and says it casually, like it's a hobby.`),
            vo(`I need to step up my security game. And my design game. Later.`),
        ),
        journal('8/8/16',
            `everybody on my team has a return offer. I still feel so anxious about it.`,
            `I think I'll be devastated if I'm the one who doesn't get one.`),
    ],
    next: 'silent-disco',
},

'silent-disco': {
    blocks: [
        slug('EXT. SANTA CRUZ BOARDWALK - NIGHT'),
        gif('disco', `three colors of headphones. one crowd. no sound.`),
        act(`The interns took a bus to the boardwalk. Roller coasters, BBQ, a pier. And at the end of it, a silent disco: everyone in glowing headphones, three channels, red, blue and green. From outside it's a hundred people dancing in total silence.`),
        act(`Wren slides a pair onto his head. He can hear nothing until he picks a channel.`),
        say('WREN', `Red is hip hop instrumentals. Blue is house. Green is somebody freestyling over a loop.`),
        say('WREN', `Pick one. Nobody can tell you you're wrong.`),
        vo(`Everyone thinks they're dancing to the same song. Nobody can hear the others. I wanted to make a place like this. Channels. Rooms people could walk into.`),
    ],
    choices: [
        { label: `Red. The instrumentals.`, hint: `Stay awake. Stay alive.`, fx: { open: 1 }, set: ['discoRed'], to: 'jay-call' },
        { label: `Green. The freestyle channel.`, hint: `The part of you that's been quiet for years.`, fx: { open: 1, grind: 1 }, set: ['flows'], to: 'jay-call' },
        { label: `Take the headphones off. Watch everyone.`, hint: `You're not really here. You're writing about it.`, fx: { open: -1 }, set: ['watcher'], to: 'jay-call' },
    ],
},

'jay-call': {
    blocks: [
        slug(`INT. GEO'S SUBLET - CHINA BASIN - NIGHT`),
        gif('phone', `a FaceTime ringing. and ringing.`),
        act(`GEO lies on the floor because the sublet came with no couch. On FaceTime: JAY (20, his best friend from back home, has never given good advice and never will stop).`),
        say('JAY', `So who is she.`),
        say('GEO', `How do you know there's a she.`),
        say('JAY', `You're smiling at the ceiling, bro.`),
        act(`GEO tells him all of it. Whole Foods. The accents. The questions. The lemon.`),
        when(f => f.toldEarly,
            say('GEO', `And I told her about Josie already.`),
            say('JAY', `You told her WHAT? On the first date?`),
            say('GEO', `It was question thirty-three.`),
            say('JAY', `There's a reason they put that one at the end!`),
            say('GEO', `She said thank you. And then she kissed me.`),
            say('JAY', `...Okay, that's actually crazy. Respect.`),
        ),
        when(f => !f.toldEarly,
            say('GEO', `Should I tell her about Josie?`),
            when(f => f.saidNo,
                say('JAY', `Tell her what? You told Josie not to wait. You're single. Single people don't file reports.`),
            ),
            when(f => f.saidOpen,
                say('JAY', `"Open"? Bro. Open is a contract with no terms. Don't tell Wren anything, you don't even know what you'd be telling her.`),
            ),
            when(f => f.saidYes,
                say('JAY', `Hold on. What did you tell Josie before you left?`),
                say('GEO', `...`),
                say('JAY', `Yeah, no. Definitely don't tell this girl. Not yet. You'll scare her off.`),
            ),
        ),
    ],
    choices: [
        { if: f => f.toldEarly, label: `Hang up. Text Wren goodnight.`, to: 's-arrives' },
        { if: f => !f.toldEarly, label: `Take Jay's advice. Say nothing.`, hint: `He's never once been right. Maybe this is the time.`, fx: { honest: -1 }, set: ['listenedJay'], to: 's-arrives' },
        { if: f => !f.toldEarly, label: `Call Wren. Tell her tonight.`, hint: `Honesty is on your list of core values. Act like it.`, fx: { honest: 2, trust: 1 }, set: ['toldEarly'], to: 'tell-k-night' },
    ],
},

'tell-k-night': {
    blocks: [
        slug(`INT. GEO'S SUBLET - LATER`),
        sms('GEO', `can i call you? not bad. just real`, 'out'),
        sms('WREN', `that's scarier than bad`),
        act(`He calls. He tells her. All of it, including the brownies.`),
        say('WREN', `Is it over?`, `(V.O., on the phone)`),
        when(f => f.saidNo, say('GEO', `I told her not to wait.`)),
        when(f => f.saidOpen, say('GEO', `We said we'd stay open. I don't know if that's over. I'm telling you because you deserve to know it's not clean.`)),
        when(f => f.saidYes, say('GEO', `It should be. I didn't say it like it was. I'm saying it to you now.`)),
        act(`A long silence. He can hear her TV on mute.`),
        say('WREN', `Okay. Thank you for telling me. Don't make me regret saying okay.`, `(V.O.)`),
    ],
    next: 's-arrives',
},

's-arrives': {
    blocks: [
        slug('INT. MB360 - LOBBY - DAY'),
        sms('JOSIE', `surprise`),
        sms('JOSIE', `look up`),
        cue('sweetChin', `Can't leave you alone. Don't know how to let go.`),
        act(`Josie is standing in the lobby with a duffel bag and the same smile she had on the counter. Like she won something.`),
        when(f => f.saidNo, say('JOSIE', `You said don't wait. You didn't say don't visit.`)),
        when(f => f.saidYes, say('JOSIE', `You said wait. I got tired of waiting.`)),
        when(f => f.saidOpen, say('JOSIE', `You said we stay open. This is me, open. Hi.`)),
        act(`She hugs him. It's a real hug. It's also the worst timing in the history of hugs.`),
        act(`His phone buzzes in his pocket against her ribs.`),
        sms('WREN', `dolores tonight? bringing the mberries 🍓`),
        act(`He turns it face down. Josie notices. Josie always notices.`),
    ],
    choices: [
        { label: `Tell Wren a "friend from home" is in town.`, hint: `Half true. Which means half not.`, set: ['halfTruth'], to: 's-night' },
        { label: `Go dark on Wren for the weekend.`, hint: `Deal with it Monday.`, fx: { trust: -1, honest: -1 }, set: ['wentDark'], to: 's-night' },
        { label: `Tell Josie about Wren. Right here in the lobby.`, hint: `Somebody should know everything.`, fx: { honest: 1, strings: -1 }, set: ['toldS'], to: 's-night' },
    ],
},

's-night': {
    blocks: [
        slug(`INT. GEO'S SUBLET - NIGHT`),
        act(`Josie has the place figured out in an hour: where the plates are, which outlet works, how to get comfortable on a floor with no couch.`),
        act(`She pulls out the brownies she smuggled onto the plane. She picks a movie. This is the choreography, and they both know it: the movie, the brownies, the lights low, the next four hours already written.`),
        say('JOSIE', `No big plan. We stay in.`),
        act(`Across the room, his laptop is open on the pull request that won't land. Beside it, the to-do list: DESIGN. CODING INTERVIEWS. SLEEP.`),
        vo(`I know I associate her with everything I'm trying to put away. I don't know why it's so much easier to give in when she's around. She'd support me either way. That's the problem.`),
    ],
    choices: [
        { label: `Stay in. Brownies. The whole thing.`, hint: `It's easy. It's always easy.`, fx: { strings: 1, grind: -1 }, set: ['stayedIn'], to: 's-weekend' },
        { label: `"I have to work on my project tonight."`, hint: `She'll understand. That doesn't mean she'll like it.`, fx: { grind: 1, strings: -1 }, set: ['choseWork'], to: 's-weekend' },
        { label: `Watch the movie. Don't give in.`, hint: `Be in the moment, without the thing that takes you out of it.`, fx: { grind: 1, open: 1 }, set: ['sober'], to: 's-weekend' },
    ],
},

's-weekend': {
    blocks: [
        when(f => f.stayedIn,
            act(`The movie ends. The second one starts. At some point the project laptop closes itself from the lack of attention.`),
        ),
        when(f => f.choseWork,
            act(`He types in the corner with his headphones on. Josie watches the movie alone, then falls asleep on his floor. At 2 AM he covers her with his jacket and lands one commit.`),
        ),
        when(f => f.sober,
            act(`She gets high. He doesn't. They watch the whole movie, and he's more present than he's been in weeks. She notices that too, and doesn't say anything.`),
        ),
        when(f => f.halfTruth,
            sms('GEO', `friend from home is in town this weekend. rain check?`, 'out'),
            when(f => f.toldEarly,
                sms('WREN', `is the friend the complicated one`),
                act(`He stares at the screen for a full minute.`),
                sms('GEO', `yes`, 'out'),
                sms('WREN', `cool. cool cool cool`),
            ),
            when(f => !f.toldEarly, sms('WREN', `have fun!! show them the slide`)),
        ),
        when(f => f.wentDark,
            act(`Three texts from Wren go unanswered. Then a fourth: "hello??" He watches it come in and does nothing, which is also a choice.`),
        ),
        when(f => f.toldS,
            say('GEO', `I met somebody. Out here.`),
            act(`Josie's smile stays on her face a beat after the rest of her leaves.`),
            say('JOSIE', `Okay.`),
            say('JOSIE', `Okay. Well. I already bought the plane ticket so you're showing me the city anyway.`),
        ),
        slug('MONTAGE - SAN FRANCISCO - THE AWKWARD WEEKEND'),
        act(`- Josie on the giant slide at the playground, screaming the whole way down.`),
        act(`- GEO checking his phone at a taqueria. Josie watching him check his phone.`),
        act(`- The two of them walking right past Dolores Park. He takes the long way around it. She doesn't ask why.`),
        act(`- Sunday night. Josie sits on his floor (no couch) and scrolls.`),
        say('JOSIE', `Childish Gambino is doing a show in Joshua Tree. In the desert. It's supposed to be, like, a whole experience.`),
        say('JOSIE', `One last hoorah. Then I go home and leave you alone forever.`),
        say('JOSIE', `Probably.`, `(beat)`),
    ],
    choices: [
        { label: `Go to Joshua Tree with her.`, hint: `One last hoorah.`, set: ['wentJT'], to: 'joshua-tree' },
        { label: `Don't go.`, hint: `Let it be over in San Francisco.`, fx: { strings: -1, trust: 1 }, set: ['skippedJT'], to: 'stay-in-sf' },
    ],
},

'stay-in-sf': {
    blocks: [
        say('GEO', `I can't go. I shouldn't.`),
        act(`Josie looks at him for a long time. Then she closes the laptop.`),
        say('JOSIE', `Okay. I'll change my flight.`),
        slug('EXT. SFO - DEPARTURES - MORNING'),
        act(`A short hug this time. Correct timing. Somehow it feels worse.`),
        say('JOSIE', `She better be worth it, California.`),
        act(`She doesn't look back. He watches anyway.`),
    ],
    next: 'palo-alto',
},

'joshua-tree': {
    blocks: [
        slug('INT. RENTAL CAR - I-10 EAST - DUSK'),
        gif('highway', `lane lines, wind turbines, the sun going down in the rearview.`),
        act(`The wind farms outside Palm Springs turn slow, like somebody is pausing the whole desert. Josie has her feet on the dash. It's a different dash. It's the same feet thing.`),
        say('JOSIE', `Does she know you're out here? With me?`),
        when(f => f.toldS || f.toldEarly, say('GEO', `She knows about you. She doesn't know about this.`)),
        when(f => !f.toldS && !f.toldEarly, say('GEO', `She doesn't know about you at all.`)),
        act(`Josie takes her feet down.`),
        say('JOSIE', `You should tell her. Right now. If it was me, I'd want to know.`),
        say('GEO', `Why are you helping her?`),
        say('JOSIE', `I'm not. I'm helping you. You're bad at this.`),
    ],
    choices: [
        { label: `Call Wren. Right now, with Josie in the passenger seat.`, hint: `She's going to be pissed.`, fx: { honest: 2 }, set: ['calledK'], to: 'the-call' },
        { label: `"I'll tell her when I get back."`, hint: `You won't.`, fx: { honest: -1 }, set: ['hidTrip'], to: 'concert' },
    ],
},

'the-call': {
    blocks: [
        act(`He pulls onto the shoulder. Hazards on. Puts it on speaker, then takes it off speaker, then gets out of the car.`),
        gif('phone', `a phone on a car roof. the desert is very loud and very quiet.`),
        say('GEO', `I'm in the desert. With Josie. We're going to the Gambino show. I should've told you before I got in the car.`),
        say('WREN', `You're in the desert. With her. Right now? She's in the car?`, `(V.O.)`),
        act(`Through the windshield, Josie gives a small, guilty wave.`),
        say('GEO', `And it's not as over as I let you think. We were still... friends. With benefits. I should have said.`),
        when(f => f.toldEarly, say('WREN', `I gave you the benefit of the doubt. That was the deal. That was the whole deal.`, `(V.O.)`)),
        when(f => !f.toldEarly, say('WREN', `Who is she? Actually, don't. Not right now.`, `(V.O.)`)),
        say('WREN', `I need to hang up.`, `(V.O.)`),
        act(`Click. He stands on the shoulder of the I-10 for a long time. A truck goes by and honks for no reason.`),
    ],
    next: 'concert',
},

'concert': {
    blocks: [
        slug('EXT. JOSHUA TREE - THE DESERT SHOW - NIGHT'),
        gif('desert', `stage lights cutting through dust. a joshua tree with its arms up.`),
        cue('tuEres', `I used to look upon the moon. Now I'm a lunatic.`),
        act(`The stage looks like a spaceship landed and decided to stay. The bass comes up through the sand into your shins. The man on stage is not entirely a man tonight. He's lights. He's weather.`),
        act(`Somebody passes something around. Everything starts breathing. The stars get closer. A Joshua tree waves at him, he's pretty sure.`),
        act(`Josie dances like nobody's waiting on her. GEO looks at the moon and thinks about a lemon that tasted like lemonade.`),
        when(f => f.calledK,
            act(`2:14 AM. His phone lights up in the dark.`),
            sms('WREN', `i'm still mad`),
            sms('WREN', `but thank you for not lying to me`),
            sms('WREN', `come back in one piece`),
        ),
        when(f => f.hidTrip,
            act(`Josie pulls him in for a picture under the lights. Flash. She's already posting it before he can say anything.`),
            say('JOSIE', `Tagged you.`),
        ),
    ],
    next: (f) => (f.calledK ? 'forgiven' : 'spotted'),
},

'forgiven': {
    blocks: [
        slug(`INT. Wren'S APARTMENT - THREE DAYS LATER`),
        cue('ehyeah', `She took him back. She was the one he wanted.`),
        act(`She opens the door and doesn't say anything. Then she says a lot. He takes all of it. He deserves most of it.`),
        say('WREN', `You get one. That was it. You used it.`),
        say('GEO', `I know.`),
        say('WREN', `Okay.`, `(beat)`),
        act(`She lets him in.`),
        vo(`Picture a crowded room with good lighting, and the camera pushes in on us, and the little hearts float up. Damn. She the one.`),
    ],
    fx: { trust: 1 },
    set: ['forgiven'],
    next: 's-leaves',
},

'spotted': {
    blocks: [
        slug(`INT. GEO'S SUBLET - MORNING`),
        cue('spotted'),
        act(`He wakes up on the floor (still no couch) with sand in his ears. Eleven notifications.`),
        act(`One of them is from Wren. It's a screenshot of Josie's post. The two of them under the lights. The caption says "one last hoorah 🌵."`),
        sms('WREN', `spotted.`),
        sms('WREN', `so that's the friend from home`),
        when(f => f.toldEarly, sms('WREN', `you told me about her and still couldn't tell me this?`)),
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
        act(`Josie, duffel bag, sunglasses she doesn't need. The hug again. Shorter.`),
        say('JOSIE', `Told you I'd leave you alone.`),
        say('GEO', `You said "probably."`),
        say('JOSIE', `Yeah. I did.`),
        act(`She walks into the terminal. Girl #1 goes home. He has a few weeks of summer left.`),
    ],
    next: (f) => (f.kDone ? 'last-weeks-alone' : 'palo-alto'),
},

'palo-alto': {
    blocks: [
        slug(`INT. Wren'S FAMILY HOME - PALO ALTO - EVENING`),
        cue('sweepYou'),
        gif('dinner', `a dinner table under a warm lamp. too many dishes.`),
        act(`He meets the family. Her mom made enough food for twelve people. Her little brother asks if he's famous. Her dad sits at the head of the table like a VC deciding whether to pass.`),
        when(f => f.forgiven, act(`Under the table, Wren squeezes his hand. "You're on probation," she whispers. She's only half joking.`)),
        say('DAD', `So. What are you two?`),
        act(`Everyone at the table stops chewing. Including Wren.`),
    ],
    choices: [
        { label: `"We're figuring it out."`, hint: `True. Safe. Kind of a dodge.`, to: 'goodbye-k' },
        { label: `"She's my girl."`, hint: `Say it in front of her dad. Mean it.`, fx: { open: 1, trust: 1 }, set: ['claimedK'], to: 'goodbye-k' },
        { label: `Make a joke. In a British accent.`, hint: `When in doubt, bit.`, fx: { open: -1 }, set: ['dinnerBit'], to: 'goodbye-k' },
    ],
},

'goodbye-k': {
    blocks: [
        when(f => f.claimedK,
            act(`Wren looks at him like he just said something in a language she didn't know he spoke. Her dad nods once. Her mom passes him more food, which is a yes.`),
        ),
        when(f => f.dinnerBit && f.accent,
            act(`Her dad doesn't laugh. Wren does, though. She always laughs at the accent. That's the problem with having a bit: it works on the one person you use it to hide from.`),
        ),
        when(f => f.dinnerBit && !f.accent,
            act(`Nobody laughs. Her little brother says "what's wrong with your voice." Fair.`),
        ),
        slug('EXT. THE PLAYGROUND - CHINA BASIN - LAST NIGHT OF SUMMER'),
        gif('playground', `the giant slide at night. one swing still moving.`),
        act(`The giant slide. The one he walked past on day one. They are the only people over twelve here, and it's 11 PM, so they're the only people here.`),
        say('WREN', `So what happens when you go back?`),
        say('GEO', `Long distance.`),
        say('WREN', `You can't even do short distance.`),
        act(`They both laugh, because it's true and because it's the last night.`),
        say('WREN', `Promise me something. If it gets bad, you tell me. You don't just disappear.`),
        say('GEO', `I promise.`),
        act(`They go down the slide together. It is not built for two people. They do it anyway.`),
        cut('FADE OUT.'),
    ],
    next: 'return-offer',
},

'last-weeks-alone': {
    blocks: [
        slug('EXT. CHINA BASIN - VARIOUS - THE LAST WEEKS OF SUMMER'),
        gif('bay', `the fog again. it doesn't care.`),
        act(`- GEO walks past Whole Foods and doesn't go in.`),
        act(`- GEO at Dolores Park, alone, with one copy of the book. He doesn't open it.`),
        act(`- GEO at the playground at night, sitting at the top of the giant slide, not going down.`),
        vo(`When you run around a city with someone, it stops being the city. It's just a map of where they used to be.`),
        cut('FADE OUT.'),
    ],
    next: 'return-offer',
},

'return-offer': {
    blocks: [
        slug('INT. CONFERENCE ROOM - LAST WEEK OF THE INTERNSHIP - DAY'),
        act(`Glass walls. A mentor he has learned an obscene amount from. A manager with a folder. The folder is thin.`),
        say('MENTOR', `We've loved having you. Honestly. Your growth this summer was real.`),
        act(`Every sentence that starts like that ends the same way.`),
        say('MENTOR', `We can't extend a full-time offer this time.`),
        act(`He nods. He keeps nodding. The skyline is very bright out of the window.`),
    ],
    choices: [
        { label: `Thank them. Ask exactly what to work on.`, hint: `Use it as a springboard.`, fx: { grind: 1, open: 1 }, set: ['tookFeedback'], to: 'return-offer-2' },
        { label: `Smile, say "no worries," and leave.`, hint: `Stoic. Always stoic.`, fx: { open: -1 }, set: ['bottledOffer'], to: 'return-offer-2' },
        { if: f => !f.kDone, label: `Walk to the stairwell and call Wren.`, hint: `You promised: if it gets bad, tell her.`, fx: { open: 1, trust: 1, honest: 1 }, set: ['stairwellK'], to: 'return-offer-2' },
    ],
},

'return-offer-2': {
    blocks: [
        when(f => f.tookFeedback,
            act(`The feedback is specific, and kind, and a little brutal. He writes every word down. Code quality. Asking for help earlier. Not getting stuck alone for nine days.`),
            vo(`I may work long hours on a feature that never ships. That's just the job. Take the experience and use it as a springboard.`),
        ),
        when(f => f.bottledOffer,
            act(`He's out in the sun before his face does anything. He walks all the way to the bay without noticing he's walking.`),
        ),
        when(f => f.stairwellK,
            act(`Concrete walls. His voice echoes. Wren picks up on the second ring.`),
            say('WREN', `Hey. What's wrong?`, `(V.O.)`),
            say('GEO', `Nothing. Everything. I didn't get the offer.`),
            say('WREN', `Come to my place. I'm making dinner. You don't have to say anything.`, `(V.O.)`),
        ),
        journal('8/30/16',
            `still salty about the offer. I did learn a ton. I learned how much design matters to me.`,
            `my core values are love, honesty, and excellence. maybe I change the last one to "get shit done."`),
        vo(`Love. Honesty. And whatever you put on the end of the sentence.`),
    ],
    choices: [
        { label: `Change it: "love, honesty, get shit done."`, hint: `Strict schedule. Design portfolio. Interview prep every day.`, fx: { grind: 2, strings: -1 }, set: ['newValues'], to: 'int-2' },
        { label: `Keep it: "love, honesty, excellence."`, hint: `Don't let one rejection rewrite who you are.`, fx: { honest: 1, open: 1 }, set: ['oldValues'], to: 'int-2' },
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
        act(`Back in Texas. Classes. A to-do list on the wall: ALL A'S. DESIGN PORTFOLIO. A DESIGN INTERNSHIP FOR SPRING. GET BETTER AT ALGORITHMS. (Underlined twice: START NOW.)`),
        when(f => f.kDone,
            act(`Wren is on his phone constantly, without ever texting him. Stories. Sunsets. A new haircut. She's slaying, and he isn't in any of it.`),
        ),
        when(f => !f.kDone,
            act(`Wren is on his phone every night at 9 PM her time, 11 PM his. The FaceTimes start at an hour. Then forty minutes. Then "can we do tomorrow, I'm dead."`),
            when(f => f.claimedK, act(`She still calls him "my guy" when her roommate walks in. He holds on to that.`)),
        ),
        act(`He types "wyd." Deletes it. Types it again.`),
        slug('INT. CHURCH PARKING LOT - SUNDAY'),
        act(`Josie is leaning on his car afterwards, church clothes, sunglasses. She hasn't been gone as long as she said she would be.`),
        say('JOSIE', `I made brownies.`),
    ],
    next: 'austin-s',
},

'austin-s': {
    blocks: [
        act(`He finished the woodpecker book the night before. It sits on the passenger seat. Nobody but him knows it's the book from the picnic.`),
        say('JOSIE', `I don't have to be anywhere. You don't have to be anywhere. Let's go to yours.`),
        act(`She isn't wrong. He doesn't have to be anywhere. That's exactly what's wrong.`),
        vo(`I know she'd gladly support me not smoking, not wasting time. All I'd have to do is say it. I found out she helps people do what they want to do, whatever it is.`),
        vo(`I just have to know what I want.`),
        when(f => f.newValues, vo(`Love. Honesty. Get shit done.`)),
        when(f => f.oldValues, vo(`Love. Honesty. Excellence.`)),
    ],
    choices: [
        { label: `Put your foot down. Friends. Actual friends.`, hint: `For Wren's sake. For your own.`, fx: { honest: 1, strings: -1, grind: 1 }, set: ['footDown'], to: 'austin-s-2' },
        { label: `"One more night."`, hint: `You've said that before.`, fx: { strings: 2, grind: -1 }, set: ['oneMore'], to: 'austin-s-2' },
        { label: `Tell her what you want this semester. All of it.`, hint: `The portfolio, the grades. Say it out loud.`, fx: { honest: 1, open: 1, grind: 1 }, set: ['toldPlan'], to: 'austin-s-2' },
    ],
},

'austin-s-2': {
    blocks: [
        when(f => f.footDown,
            say('GEO', `I can't keep doing this with you. We're friends. I mean that, I'm not being dramatic.`),
            say('JOSIE', `Okay.`, `(beat)`),
            say('JOSIE', `Can I still make you brownies?`),
            say('GEO', `...Sometimes. When we're both sober.`),
            act(`She laughs. Mostly.`),
        ),
        when(f => f.oneMore,
            act(`One more night. The movie, the brownies, the low lights. The next four hours are already written, and he reads them out loud, word for word.`),
            vo(`I told myself I'd put my foot down tomorrow. I'm very good at tomorrow.`),
        ),
        when(f => f.toldPlan,
            act(`He lays it all out in the parking lot like a pitch: all A's, a portfolio, a design internship, algorithms.`),
            say('JOSIE', `That sounds like a lot of nobody-else.`),
            say('GEO', `That's... probably the problem, yeah.`),
            say('JOSIE', `I'm going to be annoying about it. I'm going to check in. Is that okay?`),
            act(`It is. It's the most supportive thing anyone's said all week.`),
        ),
    ],
    next: 'the-get-down',
},

'the-get-down': {
    blocks: [
        slug(`INT. GEO'S APARTMENT - AUSTIN - A WEEKEND IN OCTOBER`),
        gif('wave', `a notebook filling up with rhymes.`),
        act(`He has been fighting his vices all day. Three slips. He feels like he won anyway: he outlined his paper, worked on an app, and the website for the organization, all of it done while high. Redefining what "high" means.`),
        act(`On the laptop, a show about a kid who flows at every hour, in every situation, whatever else he's doing. It's the most inspiring thing he's seen in a year.`),
        journal('10/2/16',
            `that's what I lost over the years. I'm trying to bring it back, and the more I surround myself with it the more it flows out of me.`,
            `my mind just buzzes with words and rhymes. wonderful. if only I could make that happen for computer science.`,
            `silent disco idea: different virtual channels, places people can choose to go. people could build their own rooms, their own experiences.`),
        when(f => f.flows, act(`He remembers the green channel in the dark, a hundred people dancing to nothing, and a voice in his headphones rapping over a loop. He wants to be that voice.`)),
    ],
    choices: [
        { label: `Freestyle. Right now. Record it.`, hint: `The words are already buzzing.`, fx: { open: 1 }, set: ['flowsNow'], to: 'the-get-down-2' },
        { label: `Close the laptop. Grind algorithms.`, hint: `Interview prep is the most productive thing you can do.`, fx: { grind: 2 }, set: ['studied'], to: 'the-get-down-2' },
        { label: `Text Josie.`, hint: `It's 1 AM. You know what she'll say.`, fx: { strings: 1, grind: -1 }, set: ['textedS'], to: 'the-get-down-2' },
    ],
},

'the-get-down-2': {
    blocks: [
        when(f => f.flowsNow,
            act(`He hits record. First bars are stiff. By the third minute they aren't. He finds a rhythm and stays in it. For the first time in years he rhymes without thinking about it.`),
            vo(`Something comes out of me when I do this. I should do this every day.`),
        ),
        when(f => f.studied,
            act(`Two hours of algorithms. He gets better. It doesn't feel like winning. It feels like paying on a loan.`),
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
        gif('party', `orange and purple light, somebody's fog machine on a loop.`),
        act(`Josie invited him. His costume is a lanyard. "I'm a tech intern." Nobody gets it.`),
        act(`Josie is dressed as something with wings. Around midnight she pulls him into the hallway by the lanyard.`),
        say('JOSIE', `This is stupid.`),
        say('GEO', `What is?`),
        act(`She kisses him.`),
    ],
    choices: [
        { label: `Kiss her back.`, hint: `You can't say no. You never could.`, fx: { strings: 2, trust: -2 }, set: ['kissed'], to: 'sick' },
        { label: `Pull away. "I can't."`, hint: `True. Still hurts.`, fx: { honest: 1, strings: -1 }, set: ['pulledAway'], to: 'sick' },
        { label: `Walk out to the porch and call Wren.`, hint: `You promised: if it gets bad, tell her.`, fx: { honest: 1, open: 1, trust: 1 }, set: ['porchCall'], to: 'sick' },
    ],
},

'sick': {
    blocks: [
        when(f => f.kissed,
            act(`He kisses her back. The hallway smells like fog machine. Somebody yells "GET A ROOM" and they don't.`),
        ),
        when(f => f.pulledAway,
            act(`He steps back. She nods too fast and goes back into the party, and dances harder than she was before.`),
        ),
        when(f => f.porchCall,
            act(`He goes out to the porch. It's 10 PM in California.`),
            when(f => f.kDone,
                act(`It rings and rings. Voicemail. He hangs up before the beep. At least he called.`),
            ),
            when(f => !f.kDone,
                say('GEO', `Josie kissed me. I didn't kiss her back. I'm telling you because I said I would.`),
                say('WREN', `...Okay. Thank you. Go drink some water, idiot.`, `(V.O.)`),
            ),
        ),
        slug(`INT. GEO'S APARTMENT - AUSTIN - NEXT MORNING`),
        act(`He wakes up with a fever and a throat like sandpaper.`),
        when(f => f.kissed, sms('GEO', `you got me sick`, 'out')),
        when(f => !f.kissed, sms('GEO', `you got me sick. i didn't even kiss you back`, 'out')),
        sms('JOSIE', `worth it`),
    ],
    next: 'sf-interview',
},

'sf-interview': {
    blocks: [
        slug('INT. TECH COMPANY CAFETERIA - SAN FRANCISCO - DAY'),
        cue('sawYou', `The one scene that happened exactly like this.`),
        gif('cafeteria', `a tray going onto a belt. everything slows down.`),
        act(`Months later. GEO flies back to SF for a job interview. Lunch with a friend from college at the tech company with the best food in the city. They hire chefs with two Michelin stars to make the grain bowls.`),
        act(`He goes to put his tray up, and there she is. Wren. Twenty feet away. Laughing at something.`),
        act(`He freezes. Fully. The tray hovers in the air.`),
    ],
    choices: [
        { label: `Walk the other way. Send flowers later.`, hint: `"Let's catch up. Meet me at the playground at 6pm. -m"`, set: ['flowers'], to: 'playground' },
        { label: `Walk over and say hi.`, hint: `Right now. No script.`, set: ['saidHi'], to: 'say-hi' },
        { label: `Do nothing. Fly home.`, hint: `Give her space. Give yourself space.`, set: ['flewHome'], to: 'fly-home' },
    ],
},

'playground': {
    blocks: [
        act(`He turns around and walks the other way. At the elevator, a girl comes up and stares at his visitor badge. Probably Wren's friend, trying to figure out how he got in. He doesn't say anything. She doesn't either.`),
        slug('INT. UBER - LATER'),
        act(`He orders flowers on his phone. In the message box he types:`),
        sms('GEO', `let's catch up. meet me at the playground at 6pm. -m`, 'out'),
        slug('EXT. THE PLAYGROUND - CHINA BASIN - 6:00 PM'),
        gif('playground', `the giant slide in daylight. nobody on it.`),
        act(`6:00. He sits at the bottom of the giant slide.`),
        act(`6:15. A dad pushes a kid on the swings.`),
        act(`6:40. The fog comes in on schedule.`),
        act(`7:30. The lights at the ballpark come on. She doesn't come.`),
        vo(`I made a song the next day. That's the thing about me. I don't say it, I record it.`),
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
            act(`For a second her face does a lot of things at once. Then it settles on one of them, and it's a smile.`),
            say('WREN', `You walked over.`),
            say('GEO', `I almost didn't.`),
            say('WREN', `I know. I saw the tray thing.`),
            say('WREN', `Coffee? Real coffee. No question deck.`),
            say('GEO', `Can we do one question.`),
            say('WREN', `One.`),
        ),
        when(f => !(f.trust >= 2 && f.open >= 2 && !f.kDone),
            act(`Polite. Warm, even. The way you're warm with a coworker.`),
            say('WREN', `It's really good to see you. You look good.`),
            act(`A friend appears at her elbow, staring at his badge.`),
            say('WREN', `I have to get back. Good luck with the interview, okay?`),
            act(`She means it. That's the worst part. She really means it.`),
        ),
    ],
    next: (f) => (f.trust >= 2 && f.open >= 2 && !f.kDone ? 'end-ehyeah' : 'ending'),
},

'fly-home': {
    blocks: [
        act(`He puts the tray on the belt and walks out the side door. He doesn't send anything. He doesn't say anything.`),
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
        act(`Josie is on his couch. He has a couch now. She's wearing his hoodie and eating a brownie out of the pan, corner piece first.`),
        vo(`I had the one I was a match with. I gave that up to try and let Josie down easy. Now all I have is Josie.`),
        vo(`And she can't say no either.`),
        when(f => f.newValues, vo(`Love. Honesty. Get shit done. Two out of three, and I keep rounding up.`)),
        when(f => !f.newValues, vo(`Love. Honesty. Excellence. I never did figure out which one I broke first.`)),
        act(`Josie holds the pan out to him without looking up. He takes a piece.`),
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
        act(`Two coffees. One question.`),
        say('WREN', `"Is there something that you've dreamed of doing for a long time? Why haven't you done it?"`, `(not reading, she knows it by heart)`),
        say('GEO', `This.`),
        act(`Nobody stares at anybody for four minutes. They don't need to.`),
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
        act(`Driving back into Austin from home. He passes her exit. Then the exit she used to live off of. Then the taco place. Then the parking garage where they sat in the car for two hours once, not leaving.`),
        vo(`When you've run around a city with somebody for long enough, you can't enjoy it anymore. Everything reminds you.`),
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
        act(`No couch. No Josie on it. Wren is a story he taps through without watching. Josie is a story he watches twice.`),
        act(`He types "wyd" to one of them. Then to the other. Sends neither.`),
        vo(`Step one: don't say no. Step two: don't say yes. Step three: wait around.`),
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
        act(`Based on a true summer. Names have been shortened, and Jay is made up.`),
    ],
    credits: true,
},

};
