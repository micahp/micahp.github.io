// Soundtrack for Summer Fling 2 Summer Fling.
//
// Each cue in the script points at one of these tracks. When the game loads it asks the
// gppls-daily-api server for its song list (/audio-files). Each track has a `day` (its gppls
// daily number), which is matched to files named "gppls daily <day>.mp3". If a track has no
// day, or the server uses other names, it falls back to the `match` phrases (case and
// punctuation are ignored).
//
// If a track's file is named something the phrases don't catch, either:
//   - set `file` to the exact filename, e.g. file: 'gppls daily 41 - 36 questions.mp3', or
//   - open the game, click "Soundtrack" and pick the file from the list (saved in your browser).
//
// Tracks with no file still show up in the script with a SoundCloud link instead.

window.SOUNDCLOUD = {
    season1: 'https://soundcloud.com/geoppls/sets/summer-fling-2-summer-fling',
    deluxe: 'https://soundcloud.com/geoppls/sets/love-lockdown',
};

window.TRACKS = {
    summerFling:  { day: 297, title: 'Summer Fling',                             match: ['summer fling'] },
    goodOnes:     { day: 290, title: 'The Good Ones Go And The Bad Ones Stay',   match: ['good ones go', 'bad ones stay', 'bad ones say'] },
    thirtySix:    { day: 75, title: '36 Questions',                             match: ['36 questions', 'thirty six questions'] },
    snowWhite:    { day: 182, title: 'Snow White / WYD',                         match: ['snow white', 'wyd'] },
    runAway:      { day: 174, title: 'Run Away From Austin',                     match: ['run away from austin', 'runaway from austin'] },
    littleBag:    { day: 343, title: 'Little Clear Bag',                         match: ['little clear bag', 'clear bag'] },
    sweetChin:    { day: 151, title: 'Sweet Chin Music',                         match: ['sweet chin music', 'sweet chin'] },
    ehyeah:       { day: 340, title: 'Ehyeah (Cheat Still)',                     match: ['ehyeah', 'eh yeah', 'cheat still'] },
    sawYou:       { day: 301, title: 'I Saw You Today But I Gave You Space',     match: ['saw you today', 'gave you space'] },
    refill:       { day: 338, title: 'Can I Get A Refill?',                      match: ['refill'] },
    sweepYou:     { day: 183, title: 'Sweep You Off Your Feet',                  match: ['sweep you off', 'off your feet'] },
    tuEres:       { day: 360, title: 'Tu Eres Loca Un Poca',                     match: ['tu eres loca', 'loca un poca', 'loca un poco'] },
    whatDoYouSay: { day: 276, title: 'What Do You Say',                          match: ['what do you say'] },
    waitAround:   { day: 116, title: 'Wait Around',                              match: ['wait around'] },
    likeMe:       { day: 137, title: 'Like Me',                                  match: ['like me'] },
    lifeMoves:    { day: 304, title: 'I Make Music As My Life Moves Along',      match: ['life moves along', 'i make music'] },
    spotted:      { day: 52, title: 'Spotted Freestyle',                        match: ['spotted'] },
    // The three beats: these three type beats are a guess, change `day` or pick others in the
    // Soundtrack panel.
    inst27:       { day: 242, title: 'Intermission I (beat #27)',                match: ['intermission 1', 'intermission i '] },
    inst28:       { day: 206, title: 'Intermission II (beat #28, the cellos)',   match: ['intermission 2', 'intermission ii', 'cello'] },
    inst29:       { day: 204, title: 'Intermission III (beat #29)',              match: ['intermission 3', 'intermission iii'] },
};
