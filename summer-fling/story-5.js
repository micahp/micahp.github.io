// Chapters 9 and 10: August 2019. Back to San Francisco. Dropbox. The playground. Endings. Credits.
Object.assign(window.STORY, {

// ───────────────────────────────────────────────────────── CHAPTER 9 ──

'sf-19': {
    act: 'Chapter 9',
    blocks: [
        card('CHAPTER 9', 'The Best Summer of My Life'),
        slug('EXT. SFO - ARRIVALS - AUGUST 2019'),
        cue('whatDoYouSay', `Three years later. Same fog.`),
        prose(`The fog is right where he left it.`),
        prose(`He's here for a week and a half: an interview, a conference, a couple of meetups, a lot of couches. He's still at his job in Austin, working remote from whatever couch he's on. He doesn't really travel. He doesn't really go out. At home he stays in his room. This trip he's decided to say yes to everything.`),
        prose(`The first day is a disaster. He loses his jacket. He doesn't even know where. One minute he has it and the next it's gone, somewhere between the airport and a friend's apartment on Divisadero. He didn't even pay for it. It doesn't matter; it was full of memories, and now it's in a lost and found somewhere, or on somebody else.`),
        vo(`Fattest L I've taken all month. And it was totally avoidable. At least I can't blame anybody but me. You can't own anything until you can blame yourself for the things that are your fault.`),
        prose(`He sleeps on the couch. It's rent controlled, the apartment, which in San Francisco is said the way people in Texas say "it has a pool."`),
        brk(),
        prose(`On Tuesday a music guy he looks up to listens to his stuff on Spotify and tweets about it, tags people Geo has been trying to meet for a year. He walks around the block three times reading it. On Thursday he goes to a meetup about machine learning and music where everybody in the room has a PhD, and he doesn't, and they talk to him anyway, and one of them tells him to apply to a residency program, and that's his new biggest goal by the time he gets on the train home.`),
        prose(`Everybody here talks clearly. He notices that more than anything. People say what they mean and then they stop talking. He wonders if he could learn to do that. He wonders if he'd have to live here to learn it.`),
    ],
    next: 'the-walk',
},

'the-walk': {
    blocks: [
        slug('EXT. SAN FRANCISCO - DIVISADERO TO SOMA - MORNING'),
        gif('sfwalk', `painted houses going by. an hour on foot. the fog.`),
        cue('summerFling', `He walks the whole way.`),
        prose(`He decides to walk to the old office. It's an hour, on the map. He doesn't take the bus. He doesn't take an Uber. He walks.`),
        prose(`Down the hill out of the Western Addition, past the Painted Ladies and the tourists photographing the Painted Ladies, across Market, which is still Market. The sidewalks are louder than he remembers. There are tents he doesn't remember, or didn't let himself see. A guy on the corner is having the worst day of his life and nobody looks at him and Geo looks and then he looks away too, and he doesn't like that he looked away.`),
        prose(`Then SoMa. He knows exactly where he is before he can see it. The building. The windows. Somebody's badge flashing at the door the way his used to.`),
        slug('EXT. PINTEREST - SOMA - CONTINUOUS'),
        prose(`He stands across the street. He doesn't go in. He couldn't go in if he wanted to.`),
        prose(`Somewhere inside, on the stairs, there's a new crop of interns going up to lunch, talking about tickets and return offers. Somewhere inside there are red chairs. He wonders if they're still red. He wonders who sits in them in the morning now, before the floor fills up, reading.`),
        vo(`I read a book in those chairs. I'd never finished a book that fast in my life. I wasn't reading it for the book.`),
        prose(`He stays there for a long time. A security guard looks at him twice. Then he keeps walking. Not back. The other way.`),
        slug('EXT. 4TH & KING - CONTINUOUS'),
        gif('aisle', `the crosswalk at 4th and King. a train bell.`),
        prose(`He adds forty-five minutes to the walk on purpose. He goes to 4th and King, the corner he crossed every single day that summer. The Caltrain bell. The ballpark looming at the end of the street. The light takes forever, like it always did, and he stands at the curb with a crowd of people in lanyards and waits for it like he still has somewhere to be.`),
        prose(`He doesn't make it to Mission Bay. His legs are on fire. He's walked half of San Francisco. More than half. He sits on a bench near the station and looks at the train schedule for a train he isn't taking.`),
        journal('8/22/19',
            `I walked an hour to the Pinterest office in SOMA. It was great to see SF again in all of its wonder, and I didn't even get to see everything I wanted to.`,
            `I hit 4th and King, which was an intersection I walked by every day while I was interning at Pinterest in 2016. It was amazing. I still didn't get to see Mission Bay because my legs were on fire.`,
            `Even with all its bad parts, I love being in SF. I literally walked half of SF yesterday. HALF OF SF!`),
    ],
    next: 'best-summer',
},

'best-summer': {
    blocks: [
        slug(`INT. FRIEND'S APARTMENT - NIGHT`),
        prose(`That night he and his friend sit up late on the stoop. His friend moved here a few years ago, from somewhere a lot like Austin. Geo tells him the thing he hasn't really said out loud.`),
        say('GEO', `The best time of my life was that summer out here. 2016. Like, nothing's touched it.`),
        say('FRIEND', `I felt the same way, before I moved. I came out for a summer and I couldn't stop thinking about it.`),
        say('GEO', `And?`),
        say('FRIEND', `And it didn't go away. It got better. That feeling doesn't go away.`),
        prose(`Geo sits with that. He thinks about the farmers market at the Ferry Building, every week, fresh, walking distance. He thinks about clear conversation. He thinks about a playground with a slide that's taller than it needs to be.`),
        prose(`He also thinks: was it the city? Or was it the summer? Or was it her?`),
        journal('8/24/19',
            `This trip has been so amazing so far. I don't get out like this, ever really. I'd stay cooped up in my room instead of hanging with anyone.`,
            `I know it was amazing being around the other Pinterns in 2016, and the conversations I could have, and her and her crew, and the experiences I had, made it the best summer of my life.`,
            `The fact that that summer in SF was the best summer of my life is enough for me to move here.`,
            `Yeah. That best summer of my life is worth chasing year round.`),
    ],
    choices: [
        { label: `It was the city.`, hint: `Move here. Chase it year round.`, fx: { grind: 1 }, set: ['wasCity'], to: 'mission-bay' },
        { label: `It was her.`, hint: `Say it. At least to yourself.`, fx: { honest: 1, open: 1 }, set: ['wasHer'], to: 'mission-bay' },
        { label: `It was being twenty and not knowing anything yet.`, hint: `You can't chase that.`, fx: { honest: 1 }, set: ['wasTwenty'], to: 'mission-bay' },
    ],
},

'mission-bay': {
    blocks: [
        when(f => f.wasCity, vo(`It was the city. That's what I told him. I almost believed it.`)),
        when(f => f.wasHer, vo(`It was her. I'd never said it that plainly, even in the journal. I said it on a stoop in the Western Addition to a guy who didn't even know her name.`)),
        when(f => f.wasTwenty, vo(`You can't move back into a summer. You can move back into a city. That's not the same thing.`)),
        slug('EXT. MISSION BAY - THE FOLLOWING TUESDAY - LATE AFTERNOON'),
        prose(`He comes back across the city the next Tuesday to stay with an old Pinterns friend in Mission Bay, and before he goes to his friend's place he goes the long way. He knows where he's going. He doesn't tell himself.`),
        slug('EXT. THE PLAYGROUND - CHINA BASIN - CONTINUOUS'),
        gif('playground', `the giant slide. nobody on it. the ballpark lights not on yet.`),
        prose(`It's still here. The giant slide, two lanes, coming down the hill on rollers. The climbing net. The little turf. The ballpark across the water, the light going gold on the brick.`),
        prose(`There are kids on it now. A dad at the bottom yelling "one more and then we go," and the kid going up for one more, and then one more after that. The dad lets him.`),
        prose(`Geo doesn't go down the slide. He doesn't sit on the bench. He stands at the fence with his hands in his pockets where his jacket pockets should be and he just looks.`),
        prose(`Here is where he rolled his suitcase past on the first day and a little girl was too scared to go down. Here is where they came at eleven at night on the last night of summer, the only ones there, the ballpark lights still on. Here is where she said, promise me if it gets bad you'll tell me, don't just disappear. Here is where they went down together on a slide built for one and got stuck halfway and she laughed harder than she had all summer.`),
        prose(`It's smaller than he remembers. Everybody says that about places from when they were younger, but he was twenty-one, not seven. It's not smaller. He's just standing farther away.`),
        act(`The kid comes down the slide one last time. The dad picks him up. They leave. The slide is empty.`),
        vo(`Forced perspective. You build the top floors smaller so the street looks bigger than it is. I'd been standing in the same spot for three years making that summer look bigger than it was.`),
        vo(`Or maybe it was exactly that big. Maybe that's the problem.`),
        prose(`He takes a picture of the slide. He doesn't post it. He doesn't send it to anybody. He walks to his friend's place, and they stay up talking about old Pinterns and who went where and who's still in touch with who, and Geo doesn't ask the question he wants to ask, and his friend answers it anyway.`),
        say('FRIEND', `She's at Dropbox, by the way. Designer. Been there since she graduated.`),
        say('GEO', `Yeah. I know.`),
        cut('FADE OUT.'),
    ],
    next: 'the-note',
},

// ──────────────────────────────────────────────────────── CHAPTER 10 ──

'the-note': {
    act: 'Chapter 10',
    blocks: [
        card('CHAPTER 10', 'Dropbox'),
        slug('EXT. A BACKYARD - THE MISSION - NIGHT'),
        cue('sweetChin'),
        prose(`He's been writing a note for days. He doesn't know if he'll send it. He writes it anyway, the way he wrote the text with the song link in it two years ago and never sent that one either.`),
        prose(`A friend helps him with it, sitting out back on a Saturday night waiting on a delivery that's taking forever. She's got opinions. She asks him what he actually wants to say, and he says "I don't know," and she says "then don't say that," and makes him start over.`),
        prose(`The plan, if there is a plan: flowers. A candle. A note. Nothing big. No song this time. Just a time and a place, and a door she can walk through or not.`),
        act(`He writes it on the back of a receipt. He crosses most of it out. What's left:`),
        sms('GEO', `let's catch up. meet me at the playground at 6pm. -m`, 'out'),
        vo(`Seven words and a letter. Took me three years and three days.`),
    ],
    next: 'dropbox-lunch',
},

'dropbox-lunch': {
    blocks: [
        slug('INT. DROPBOX - THE CAFETERIA - SAN FRANCISCO - DAY'),
        cue('sawYou', `This one happened exactly like this.`),
        gif('cafeteria', `a tray going onto a belt. everything slows down.`),
        prose(`A friend from college works at Dropbox, and he offers to get Geo lunch there. Everybody says it's the best food of any tech company in the city. They hire chefs who used to run kitchens with Michelin stars. The menu is written on a chalkboard by somebody with very good handwriting.`),
        prose(`Geo knows she works here. He's known for two years. He says yes to lunch anyway. He tells himself it's because of the food.`),
        prose(`The building is bright and quiet in a way that costs a lot of money. There's wood everywhere. People walk around holding laptops open in one hand like waiters with trays. He gets a badge with GUEST on it and clips it to his shirt.`),
        prose(`The food is as good as they said. He couldn't tell you what he ate. They talk about college, about who's where, about whether Austin is really the next San Francisco, which is a thing people in Austin say a lot and people in San Francisco never say at all.`),
        prose(`His friend has a meeting at one. They get up. Geo picks up his tray and walks it toward the belt where the dishes go.`),
        act(`And there she is.`),
        act(`Wren. Twenty feet away. Same way of standing. Laughing at something somebody said.`),
        act(`Everything slows down. The tray goes onto the belt. The belt keeps moving.`),
        act(`He freezes.`),
        vo(`Three years. A song. A hundred versions of this in my head. In every one of them I knew what to say.`),
    ],
    choices: [
        { label: `Walk the other way. Send the flowers.`, hint: `"let's catch up. meet me at the playground at 6pm. -m"`, set: ['flowers'], to: 'playground' },
        { label: `Walk over and say hi.`, hint: `Right now. No plan.`, set: ['saidHi'], to: 'say-hi' },
        { label: `Do nothing. Fly home.`, hint: `Give her space.`, set: ['flewHome'], to: 'fly-home' },
    ],
},

'playground': {
    blocks: [
        act(`He turns around and walks the other way. At the elevator a girl comes up next to him and stares at his badge. Probably one of Wren's friends, trying to figure out how he got in. Neither of them says anything. The elevator takes forever.`),
        slug('INT. UBER - LATER'),
        act(`He orders the flowers from the back seat. He adds the candle. In the message box he types the note from the back of the receipt.`),
        sms('GEO', `let's catch up. meet me at the playground at 6pm. -m`, 'out'),
        act(`Confirmed. Delivery by 3 PM.`),
        act(`He watches the little map until the little car icon gets to her building. Then he puts the phone away and tries to work and doesn't.`),
        slug('EXT. THE PLAYGROUND - CHINA BASIN - 6:00 PM'),
        gif('playground', `the giant slide. the clock running. the light going.`),
        act(`6:00. He sits at the bottom of the giant slide. The same slide.`),
        act(`6:10. He checks his phone. Nothing. That doesn't mean anything. She's always on time, but she might be in a meeting.`),
        act(`6:15. A dad pushes a kid on the swings. A different dad. A different kid.`),
        act(`6:30. A woman comes around the corner and his whole body stands up. It's not her.`),
        act(`6:40. The fog comes in off the water, low, the way it does.`),
        act(`7:00. He climbs up and goes down the slide once, by himself, because you can't leave without going down the giant slide.`),
        act(`7:30. The lights at the ballpark come on. She doesn't come.`),
        prose(`He walks to the corner and waits for the light, and it takes forever, like it always does.`),
        brk(),
        prose(`The flowers got there. The candle got there. The note got there. She knew who "-m" was. She chose not to come.`),
        prose(`It's the most honest answer anybody ever gave him. It took him a whole day to see that.`),
        vo(`I made a song the next day.`),
        cue('lifeMoves', `The day after the playground.`),
        journal('8/28/19',
            `Was yesterday a W? Yes. I did my base routine, and exercised by jogging a few miles, and I made a song too! And the song was a meaningful one even though it was kind of a hurried freestyle partially.`,
            `I got to catch up with not 1 but 2 of my old friends from my Pinternship!`,
            `It's amazing I can say yesterday was a W because something devastating happened. I set up a meeting with Wren and I literally saw her beforehand!! But she chose not to meet up. So it's like I told a friend: I had to face those consequences.`,
            `And I don't want to date anybody anymore. I've begun focusing on myself, and it has done wonders for my quality of life and happiness. When I focus on relationships, I end up over-indexing and then fucking it up. And I've burned bridges with multiple people I would have wished to be close friends with.`,
            `So, we won't make that mistake again.`),
    ],
    next: 'ending',
},

'say-hi': {
    blocks: [
        act(`He puts his tray down on the belt and walks over before he can talk himself out of it.`),
        say('GEO', `Hey.`),
        act(`Wren turns around.`),
        when(f => f.trust >= 2 && f.open >= 2 && !f.kDone,
            act(`Her face does a lot of things at once. Then it settles, and it's a smile.`),
            say('WREN', `You walked over.`),
            say('GEO', `I almost didn't.`),
            say('WREN', `I know. I saw you freeze. You froze for like ten seconds. It was very long.`),
            say('GEO', `It felt longer.`),
            act(`She looks at his badge. GUEST.`),
            say('WREN', `Are you in town for an interview?`),
            say('GEO', `Kind of. Kind of for a lot of things.`),
            say('WREN', `Do you want to get coffee? Not now. After work. Like, actually catch up.`),
            say('GEO', `Yeah. I'd really like that.`),
        ),
        when(f => !(f.trust >= 2 && f.open >= 2 && !f.kDone),
            act(`She's polite. Warm, even. The way you're warm with somebody you knew a long time ago.`),
            say('WREN', `Oh my god. Hi. It's really good to see you. You look good.`),
            act(`A friend appears next to her, staring at his badge.`),
            say('WREN', `I have to get back. Good luck with everything, okay? I mean it.`),
            act(`She means it. That's the worst part. She walks away and she doesn't look back, and he realizes he'd been waiting for her to look back the way you wait for a light to change.`),
        ),
    ],
    next: (f) => (f.trust >= 2 && f.open >= 2 && !f.kDone ? 'end-ehyeah' : 'ending'),
},

'fly-home': {
    blocks: [
        act(`He puts the tray on the belt and leaves. He doesn't send the flowers. He doesn't say anything. The receipt with the note on it stays in his back pocket and goes through the wash a week later.`),
        slug('INT. PLANE - SFO TO AUS - NIGHT'),
        gif('bay', `the bay going by underneath, all lit up, then dark.`),
        act(`Window seat. The bay goes by underneath, all lit up. The ballpark. Somewhere down there, a slide. Then it's just dark.`),
        vo(`Give her space. That's what I told myself. I'd been giving her space for three years. I was really good at it.`),
    ],
    next: 'ending',
},

// The ending you get depends on everything above. This scene just routes you there.
'ending': {
    blocks: [],
    next: (f) => {
        if (f.strings >= 3) return 'end-good-ones';
        if (f.flowers && f.honest >= 1) return 'end-not-in-one';
        if (f.honest <= 0) return 'end-not-in-one';
        return 'end-run-away';
    },
},

// ─────────────────────────────────────────────────────────── ENDINGS ──

'end-good-ones': {
    act: 'Ending',
    blocks: [
        slug(`INT. GEO'S APARTMENT - AUSTIN - SEPTEMBER 2019`),
        cue('goodOnes'),
        act(`He's back in Austin a week. His phone lights up on the counter.`),
        sms('JOSIE', `heard you were in SF`),
        sms('JOSIE', `you okay?`),
        act(`He looks at it for a long time. Of course she heard. Of course she's checking.`),
        vo(`I had the one I was a match with, and I gave that up to try and let Josie down easy. And Josie is still the one who checks on me.`),
        vo(`The good ones go. The bad ones stay. And I was never sure which one I was.`),
        when(f => f.newValues, vo(`Love, honesty, and get shit done. I'm doing okay on one of them.`)),
        when(f => !f.newValues, vo(`Love, honesty, and excellence. I don't know which one I broke first.`)),
        act(`He types "i'm good." Deletes it. Types "come over." Deletes it. Types "thank you for asking." Sends that one.`),
        card('THE GOOD ONES GO AND THE BAD ONES STAY', 'ending · the one where the habits stay'),
    ],
    ending: true,
    next: 'credits',
},

'end-ehyeah': {
    act: 'Ending',
    blocks: [
        slug('INT. COFFEE SHOP - CHINA BASIN - 6:00 PM'),
        cue('ehyeah', `Reprise. She the one.`),
        act(`Two coffees. A window looking at the ballpark. She's on time.`),
        act(`They talk about Dropbox and Keller Williams and Austin and whether he's really going to move out here, and the woodpecker book, which she's reread twice since, and he hasn't, and he admits that.`),
        say('WREN', `Okay. One question. Just one, from the list. "Is there something that you've dreamed of doing for a long time? Why haven't you done it?"`),
        say('GEO', `Honestly? This. Talking to you again. I didn't do it because I didn't think I got to.`),
        act(`She doesn't look away. Neither does he.`),
        say('WREN', `You don't. Not yet.`),
        say('WREN', `But you can buy me a coffee next time too.`),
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
        act(`Driving back into Austin from the airport. He passes Josie's exit. Then her old exit. Then every place they used to go.`),
        vo(`When you've run around a city with somebody for so long, you can't enjoy it anymore. Everything reminds you of them.`),
        vo(`Look away. Don't look in her eye now.`),
        act(`At a red light, he opens a job board on his phone. Filters by city. Unchecks Austin. Checks San Francisco.`),
        vo(`Not for her. Not this time. For the summer. Worth chasing year round.`),
        card('RUN AWAY FROM AUSTIN', 'ending · the one where you leave'),
    ],
    ending: true,
    next: 'credits',
},

'end-not-in-one': {
    act: 'Ending',
    blocks: [
        slug(`INT. HOTEL ROOM - SAN FRANCISCO - MORNING`),
        cue('waitAround'),
        gif('notebook', `a song a day. a journal. a window with fog in it.`),
        act(`The last days of the trip, he's by himself in a hotel room the company paid for, and nobody can really affect what he's doing. He makes four songs in one day. He's never done that before.`),
        act(`He spills honey mustard all over his lap in the back of an Uber and laughs about it instead of letting it ruin the day.`),
        vo(`I don't want to date anybody anymore. Not forever. For now.`),
        vo(`When I focus on relationships I over-index and I mess it up. When I focus on me, I'm going places. Literally.`),
        act(`He opens his notes and writes down a title for a project he hasn't started yet.`),
        act(`HOW TO NOT BE IN A RELATIONSHIP.`),
        vo(`Don't say no. Don't say yes. Make the song.`),
        card('HOW TO NOT BE IN A RELATIONSHIP', 'ending · the true story'),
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
        act(`Based on a true summer, and the three years after it. Some names have been changed.`),
    ],
    credits: true,
},

});
