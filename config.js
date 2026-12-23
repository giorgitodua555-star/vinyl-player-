/* ============================================================
   EDIT THIS FILE — this is the only place you need to change.
   ============================================================

   The background is always the album cover of the record on the
   turntable (records without a cover use their painted sleeve).

   tracks     : your records, in crate order.
     url    — a DIRECT link to an audio file (.mp3 / .ogg / .wav / .m4a).
              YouTube / Spotify / SoundCloud page links will NOT play —
              they don't give out the raw audio file.
     cover  — optional sleeve art (image path or URL). If the image is
              on another site that doesn't allow sharing (CORS), it
              still shows on the sleeve but not on the 3D record label.
     color  — optional label/sleeve color when there's no cover.
     vinyl  — optional pressing: leave it out for black vinyl, or
              "#c8201a"            one colour
              ["#f2f2ef", "#8a8f96"] marbled (first colour + swirls of the rest)
              "picture"            picture disc: the cover printed on the vinyl
     focus  — optional [x, y, radius] (0 to 1, from the top left): a spot on
              the cover to keep still and sharp, a face for example.

   A record can also hold a whole album. Give it `songs` instead of
   `url`; they play one after another, like one side of an LP:

     { title: "Album name", artist: "Band", cover: "assets/covers/album.png",
       songs: [
         { title: "First song",  url: "assets/music/album/01.mp3" },
         { title: "Second song", url: "assets/music/album/02.mp3" }
       ] }

   The needle then travels across the whole album: drop it on a gap
   between grooves to pick a song, press N / P for the next / previous
   one, or use the buttons on a phone.

   If the whole album is ONE file, keep `url` and list where each song
   starts with `at` ("minutes:seconds" into the file):

     { title: "Album", artist: "Band", url: "assets/music/album.mp3", length: "44:15",
       songs: [ { title: "First song", at: "0:00" }, { title: "Second song", at: "4:47" } ] }

*/
window.VINYL_CONFIG = {
  siteTitle: "Are You Experienced?",

  autoAdvance: true,   // when a side ends, load the next record
  crackle: 0.12,       // vinyl surface noise, 0 = off
  dream: 1,            // the dream feel: soft glow, haze, echoing motion, floating deck, reverb. 0 = off, 1 = full
  depth: 1,            // the background seen through a fish-eye lens: 0 = flat, 1 = normal, 1.5 = strong
  controls: "phone",   // the button bar: "phone" = only on phones, "always" = on computers too
  audioCors: false,    // only for music hosted on another website: true if that site allows sharing (CORS).
                       // Without it such music still plays, but the lights can't follow it.

  tracks: [
    { title: "Wish You Were Here", artist: "Pink Floyd", vinyl: "#22324a", url: "assets/music/wish-you-were-here.mp3", cover: "assets/covers/wish-you-were-here.jpg", color: "#5b7fa6",
      length: "44:15",
      songs: [
        { title: "Shine On You Crazy Diamond (Parts I–V)",  at: "0:00" },
        { title: "Welcome to the Machine",                  at: "13:33" },
        { title: "Have a Cigar",                            at: "21:04" },
        { title: "Wish You Were Here",                      at: "26:06" },
        { title: "Shine On You Crazy Diamond (Parts VI–IX)", at: "31:34" }
      ] },
    { title: "OK Computer", artist: "Radiohead", vinyl: ["#e9ebea", "#9aa3ab", "#c9d8e2"], url: "assets/music/ok-computer.mp3", cover: "assets/covers/ok-computer.jpg", color: "#9cc3d8",
      length: "48:15",     // this upload ends after "Lucky" ("The Tourist" isn't in the file)
      songs: [
        { title: "Airbag",                      at: "0:00" },
        { title: "Paranoid Android",            at: "4:47" },
        { title: "Subterranean Homesick Alien", at: "11:15" },
        { title: "Exit Music (For a Film)",     at: "15:42" },
        { title: "Let Down",                    at: "20:09" },
        { title: "Karma Police",                at: "25:09" },
        { title: "Fitter Happier",              at: "29:33" },
        { title: "Electioneering",              at: "31:32" },
        { title: "Climbing Up the Walls",       at: "35:24" },
        { title: "No Surprises",                at: "40:06" },
        { title: "Lucky",                       at: "43:52" }
      ] },
    { title: "Elephant", artist: "The White Stripes", vinyl: "#b3150f", url: "assets/music/elephant.mp3", cover: "assets/covers/elephant.jpg", color: "#c8201a",
      length: "36:56",     // this upload isn't the album in its original order, so the parts are numbered, not named
      songs: [
        { title: "Track 1",  at: "0:00" },
        { title: "Track 2",  at: "6:41" },
        { title: "Track 3",  at: "12:45" },
        { title: "Track 4",  at: "16:47" },
        { title: "Track 5",  at: "21:43" },
        { title: "Track 6",  at: "25:05" },
        { title: "Track 7",  at: "28:05" },
        { title: "Track 8",  at: "31:24" },
        { title: "Track 9",  at: "33:13" },
        { title: "Track 10", at: "35:03" }
      ] },

    { title: "MM..FOOD", artist: "MF DOOM", url: "assets/music/mm-food.mp3", cover: "assets/covers/mm-food.jpg", color: "#7f9a3a",
      length: "49:10",
      songs: [
        { title: "Beef Rapp",                       at: "0:00" },
        { title: "Hoe Cakes",                       at: "4:39" },
        { title: "Potholderz (feat. Count Bass D)", at: "8:34" },
        { title: "One Beer",                        at: "11:53" },
        { title: "Deep Fried Frenz",                at: "16:14" },
        { title: "Poo-Putt Platter",                at: "21:12" },
        { title: "Fillet-O-Rapper",                 at: "22:29" },
        { title: "Gumbo",                           at: "23:21" },
        { title: "Fig Leaf Bi-Carbonate",           at: "24:22" },
        { title: "Kon Karne",                       at: "27:39" },
        { title: "Guinesses (feat. Angelika & 4ize)", at: "30:30" },
        { title: "Kon Queso",                       at: "35:10" },
        { title: "Rapp Snitch Knishes (feat. Mr. Fantastik)", at: "39:13" },
        { title: "Vomitspit",                       at: "41:59" },
        { title: "Kookies",                         at: "44:44" }
      ] },

    { title: "საზამთრო EP", artist: "Bedford Falls", url: "assets/music/bedford-falls-sazamtro.mp3", cover: "assets/covers/bedford-falls-sazamtro.webp",
      color: "#2a4bd8", vinyl: ["#2340c8", "#e0322a", "#8fc0ff"], length: "50:25",
      // split at the 7 clear pauses in the file; the EP has no published track list, so the parts are numbered
      songs: [
        { title: "Track 1", at: "0:00" },
        { title: "Track 2", at: "1:46" },
        { title: "Track 3", at: "10:30" },
        { title: "Track 4", at: "16:07" },
        { title: "Track 5", at: "20:46" },
        { title: "Track 6", at: "26:25" },
        { title: "Track 7", at: "30:59" },
        { title: "Track 8", at: "42:11" }
      ] },
    { title: "Are You Experienced", artist: "The Jimi Hendrix Experience", vinyl: "#d8c91e", url: "assets/music/are-you-experienced.mp3", cover: "assets/covers/are-you-experienced.jpg", color: "#8e2a86",
      length: "40:33",   // the 1967 US LP: this file's song order and silences match it, not the UK one
      songs: [
        { title: "Purple Haze",                 at: "0:00" },
        { title: "Manic Depression",            at: "2:51" },
        { title: "Hey Joe",                     at: "6:33" },
        { title: "Love or Confusion",           at: "10:03" },
        { title: "May This Be Love",            at: "13:18" },
        { title: "I Don't Live Today",          at: "16:27" },
        { title: "The Wind Cries Mary",         at: "20:22" },
        { title: "Fire",                        at: "23:44" },
        { title: "Third Stone from the Sun",    at: "26:25" },
        { title: "Foxey Lady",                  at: "33:08" },
        { title: "Are You Experienced?",        at: "36:23" }
      ] },
    { title: "The New Abnormal", artist: "The Strokes", url: "assets/music/new-abnormal.mp3", cover: "assets/covers/new-abnormal.jpg", color: "#2aa3d6",
      length: "45:12",
      songs: [
        { title: "The Adults Are Talking",        at: "0:00" },
        { title: "Selfless",                      at: "5:09" },
        { title: "Brooklyn Bridge to Chorus",     at: "8:51" },
        { title: "Bad Decisions",                 at: "12:48" },
        { title: "Eternal Summer",                at: "17:33" },
        { title: "At the Door",                   at: "23:56" },
        { title: "Why Are Sundays So Depressing", at: "29:06" },
        { title: "Not the Same Anymore",          at: "33:42" },
        { title: "Ode to the Mets",               at: "39:19" }
      ] },
    { title: "Puberty 2", artist: "Mitski", url: "assets/music/puberty-2.mp3", cover: "assets/covers/puberty-2.jpg", color: "#a88a2e",
      length: "31:25",
      focus: [0.18, 0.44, 0.17],   // her face, at the left of the cover: kept sharp in the background
      songs: [
        { title: "Happy",                                at: "0:00" },
        { title: "Dan the Dancer",                       at: "3:40" },
        { title: "Once More to See You",                 at: "6:06" },
        { title: "Fireworks",                            at: "9:07" },
        { title: "Your Best American Girl",              at: "11:47" },
        { title: "I Bet on Losing Dogs",                 at: "15:18" },
        { title: "My Body's Made of Crushed Little Stars", at: "18:07" },
        { title: "Thursday Girl",                        at: "20:04" },
        { title: "A Loving Feeling",                     at: "23:12" },
        { title: "Crack Baby",                           at: "24:48" },
        { title: "A Burning Hill",                       at: "29:38" }
      ] },
    { title: "Sheer Heart Attack", artist: "Queen", vinyl: ["#17100f", "#d62a20", "#4a0f0c"], url: "assets/music/sheer-heart-attack.mp3", cover: "assets/covers/sheer-heart-attack.jpg", color: "#d62a20",
      length: "39:01",     // the 1974 album only; the bonus versions in the original upload are left out
      focus: [0.5, 0.36, 0.39],   // the title and the faces: kept sharp in the background
      songs: [
        { title: "Brighton Rock",                        at: "0:00" },
        { title: "Killer Queen",                         at: "5:11" },
        { title: "Tenement Funster",                     at: "8:11" },
        { title: "Flick of the Wrist",                   at: "10:58" },
        { title: "Lily of the Valley",                   at: "14:16" },
        { title: "Now I'm Here",                         at: "16:01" },
        { title: "In the Lap of the Gods",               at: "20:15" },
        { title: "Stone Cold Crazy",                     at: "23:38" },
        { title: "Dear Friends",                         at: "25:53" },
        { title: "Misfire",                              at: "27:01" },
        { title: "Bring Back That Leroy Brown",          at: "28:51" },
        { title: "She Makes Me (Stormtrooper in Stilettoes)", at: "31:06" },
        { title: "In the Lap of the Gods... Revisited",  at: "35:16" }
      ] }
  ]
};
