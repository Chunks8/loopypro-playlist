import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import type { InsertTrack } from "@shared/schema";
import * as https from "https";
import * as http from "http";

// Corrected, deduplicated seed tracks — most recent post per thread
const SEED_TRACKS: InsertTrack[] = [
  {
    songTitle: "JWM - Melt Ya Face (Rock in Cubasis 3)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/NFtVqTJug478WX0NNI",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70693/jwm-melt-ya-face-rock-in-cubasis-3",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-melt-ya-face%3Fsi%3D6141f31525ef40509bfb1400a1805125%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-12-14T13:56:35+00:00",
  },
  {
    songTitle: "Latest new EP of this year, MOSAIC",
    artistName: "Frenq",
    forumMember: "Frenq",
    mediaUrl: "https://hearthis.at/frenq/mosaic",
    mediaType: "hearthis",
    threadUrl: "https://forum.loopypro.com/discussion/70687/latest-new-ep-of-this-year-mosaic",
    embedCode: "https://app.hearthis.at/embed/14807285/transparent_black/?",
    fetchedAt: "2026-12-13T23:35:41+00:00",
  },
  {
    songTitle: "3 Saws Walk into a Bar (feat. Crux / Super C80)",
    artistName: "peanut_gallery",
    forumMember: "peanut_gallery",
    mediaUrl: "https://soundcloud.com/peanut_gallery-1/3-saws-walk-into-a-bar?si=eb8d7bafd25144748afc87c299df1c57",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70683/3-saws-walk-into-a-bar-feat-crux-super-c80",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/peanut_gallery-1/3-saws-walk-into-a-bar?si=eb8d7bafd25144748afc87c299df1c57&amp;utm_source=clipboard&amp;utm_medium=text&amp;utm_campaign=social_sharing&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-12-13T17:30:04+00:00",
  },
  {
    songTitle: "Hymn 2026",
    artistName: "GeoTony",
    forumMember: "GeoTony",
    mediaUrl: "https://on.soundcloud.com/W03xjVJ36tEkAuNKf8",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70672/hymn-2026",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fgeotony%2F393-hymn-2026%3Futm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing%26si%3Db9d918dfb12a43b8bbd717f7477adc8d&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-12-12T20:27:39+00:00",
  },
  {
    songTitle: "JWM - The Mysterious Dance (EDM/NuDisco with mostly Crux)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/PJZz2BHqEgU2izMZ6A",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70671/jwm-the-mysterious-dance-edm-nudisco-with-mostly-crux",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-the-mysterious-dance%3Fsi%3Dfd3ef9f713c741d48145ee365187b4a2%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-12-12T17:17:28+00:00",
  },
  {
    songTitle: "Irio pro SLO demo.Early beta stage.Not available as things still may evolve.",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=REdToGa20cI",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70668/irio-pro-slo-demo-early-beta-stage-not-available-as-things-still-may-evolve",
    embedCode: "https://www.youtube.com/embed/REdToGa20cI",
    fetchedAt: "2026-12-12T12:41:53+00:00",
  },
  {
    songTitle: "The \"Crux Only\" December Music Challenge (Now with a Contest courtesy of Dendy!)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/nJotltvxTJzgafZp1W",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70652/the-crux-only-december-music-challenge-now-with-a-contest-courtesy-of-dendy",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-le-voyage%3Fsi%3Dce8e16c87f254a78a7646c57280a2cad%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-12-10T17:35:55+00:00",
  },
  {
    songTitle: "Thai gong circle over slow lo-fi chords | Live ambient jam on iPad",
    artistName: "stpzlab",
    forumMember: "stpzlab",
    mediaUrl: "https://www.youtube.com/watch?v=UQGdUlPC3kk",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70650/thai-gong-circle-over-slow-lo-fi-chords-live-ambient-jam-on-ipad",
    embedCode: "https://www.youtube.com/embed/UQGdUlPC3kk",
    fetchedAt: "2026-12-10T15:39:42+00:00",
  },
  {
    songTitle: "MONODRONE 1226 1aa - Sonic Vine feedback drone",
    artistName: "id_23",
    forumMember: "id_23",
    mediaUrl: "https://www.youtube.com/watch?v=cMAhiK_SrSk",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70631/monodrone-1226-1aa-sonic-vine-feedback-drone",
    embedCode: "https://www.youtube.com/embed/cMAhiK_SrSk",
    fetchedAt: "2026-12-09T08:33:46+00:00",
  },
  {
    songTitle: "JWM - Kyrie for the Holidays (Soundtrack/Ambient Music)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/S2MgDkS7OsWTmzSlLi",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70617/jwm-kyrie-for-the-holidays-soundtrack-ambient-music",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-kyrie-for-the-holidays%3Fsi%3Df88b45789b354796b3e5bab168673483%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-12-07T19:01:28+00:00",
  },
  {
    songTitle: "New lofi recording 'The world has gone crazy'",
    artistName: "Frenq",
    forumMember: "Frenq",
    mediaUrl: "https://hearthis.at/frenq/the-worlds-gone-crazy",
    mediaType: "hearthis",
    threadUrl: "https://forum.loopypro.com/discussion/70608/new-lofi-recording-the-world-has-gone-crazy",
    embedCode: "https://app.hearthis.at/embed/14798453/transparent_black/?",
    fetchedAt: "2026-12-07T00:55:45+00:00",
  },
  {
    songTitle: "Pressure points",
    artistName: "barabajagal",
    forumMember: "barabajagal",
    mediaUrl: "https://soundcloud.com/barabajagal74/pressure-points",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70607/pressure-points",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/barabajagal74/pressure-points&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-12-06T23:54:00+00:00",
  },
  {
    songTitle: "A Shade Darker - Starlight sonata (Synthwave produced in Cubasis 3)",
    artistName: "ecou",
    forumMember: "ecou",
    mediaUrl: "https://soundcloud.com/a_shade_darker/starlight-sonata",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70602/a-shade-darker-starlight-sonata-synthwave-produced-in-cubasis-3",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/a_shade_darker/starlight-sonata&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-12-06T15:58:31+00:00",
  },
  {
    songTitle: "Like Tears in Rain (Animoog Z and TC-Data on an iPad)",
    artistName: "DavidEnglish",
    forumMember: "DavidEnglish",
    mediaUrl: "https://www.youtube.com/watch?v=G-NDGNC0peM",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70594/like-tears-in-rain-animoog-z-and-tc-data-on-an-ipad",
    embedCode: "https://www.youtube.com/embed/G-NDGNC0peM",
    fetchedAt: "2026-12-05T20:35:42+00:00",
  },
  {
    songTitle: "Tape Fiasco drill 'n' bass",
    artistName: "kyrillik",
    forumMember: "kyrillik",
    mediaUrl: "https://www.youtube.com/watch?v=VLiwWFXiIkA",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70589/tape-fiasco-drill-n-bass",
    embedCode: "https://www.youtube.com/embed/VLiwWFXiIkA",
    fetchedAt: "2026-12-05T09:20:56+00:00",
  },
  {
    songTitle: "New Bird Suite",
    artistName: "LinearLineman",
    forumMember: "LinearLineman",
    mediaUrl: "https://www.youtube.com/watch?v=OMdj6rMhphc",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70580/new-bird-suite",
    embedCode: "https://www.youtube.com/embed/OMdj6rMhphc",
    fetchedAt: "2026-12-04T17:54:03+00:00",
  },
  {
    songTitle: "JWM - A Glorious New Beginning (Electronic Music done in Cubasis 3)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/dwaVt4bhbQDZikw9hI",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70566/jwm-a-glorious-new-beginning-electronic-music-done-in-cubasis-3",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-a-glorious-new-beginning%3Fsi%3D0ec6331da5004d06a69884c5e46d399f%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-12-03T19:01:11+00:00",
  },
  {
    songTitle: "Stuka",
    artistName: "barabajagal",
    forumMember: "barabajagal",
    mediaUrl: "https://soundcloud.com/barabajagal74/stuka",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70553/stuka",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/barabajagal74/stuka&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-12-03T02:10:10+00:00",
  },
  {
    songTitle: "Irio pro Fender demo.Early beta.Not available.",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=p4gdNefaQB8",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70546/irio-pro-fender-demo-early-beta-not-available",
    embedCode: "https://www.youtube.com/embed/p4gdNefaQB8",
    fetchedAt: "2026-12-02T15:19:10+00:00",
  },
  {
    songTitle: "Coming soon\u2026 another iPad cover",
    artistName: "DMfan",
    forumMember: "DMfan",
    mediaUrl: "https://www.youtube.com/watch?v=rQIHZXFF5ew",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70542/coming-soon-another-ipad-cover",
    embedCode: "https://www.youtube.com/embed/rQIHZXFF5ew",
    fetchedAt: "2026-12-02T12:19:12+00:00",
  },
  {
    songTitle: "Michael Caine",
    artistName: "squeals",
    forumMember: "squeals",
    mediaUrl: "https://on.soundcloud.com/un1sSTfJwTbcIRtsfq",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70538/michael-caine",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fmarccarr-thequaysidejakes%2Fmycokane%3Fref%3Dclipboard%26p%3Di%26c%3D1%26si%3DB975473838044CD1949F044210763EA0%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-12-02T07:53:51+00:00",
  },
  {
    songTitle: "JWM - Techno in the House (Techno with a 90s House Twist in CB3)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/nsj4gg83SR2ydhtfKb",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70532/jwm-techno-in-the-house-techno-with-a-90s-house-twist-in-cb3",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-techno-in-the-house%3Fsi%3D3c6f1ccca6024384b0fe24cff99147bf%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-12-01T17:41:16+00:00",
  },
  {
    songTitle: "New single, So said Jaco!",
    artistName: "Frenq",
    forumMember: "Frenq",
    mediaUrl: "https://hearthis.at/frenq/so-said-jaco",
    mediaType: "hearthis",
    threadUrl: "https://forum.loopypro.com/discussion/70529/new-single-so-said-jaco",
    embedCode: "https://app.hearthis.at/embed/14790407/transparent_black/?",
    fetchedAt: "2026-12-01T14:09:24+00:00",
  },
  {
    songTitle: "Techno Tuesday - Super 606/909 Noir etc",
    artistName: "id_23",
    forumMember: "id_23",
    mediaUrl: "https://www.youtube.com/watch?v=xdTGw6lQAWI",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70527/techno-tuesday-super-606-909-noir-etc",
    embedCode: "https://www.youtube.com/embed/xdTGw6lQAWI",
    fetchedAt: "2026-12-01T12:52:08+00:00",
  },
  {
    songTitle: "New Music! -- Four Circles | UDAGAN | Khomus (Jaw Harp) \u00d7 TidalCycles",
    artistName: "OscarSouth",
    forumMember: "OscarSouth",
    mediaUrl: "https://www.youtube.com/watch?v=lN-VEjpFHJ4",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70513/new-music-four-circles-udagan-khomus-jaw-harp-tidalcycles",
    embedCode: "https://www.youtube.com/embed/lN-VEjpFHJ4",
    fetchedAt: "2026-11-30T02:10:28+00:00",
  },
  {
    songTitle: "JWM - The Rumbler (Techno in Cubasis 3)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/aatjhP3WZS29iFAqS9",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70511/jwm-the-rumbler-techno-in-cubasis-3",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-the-rumbler%3Fsi%3Dab4499378e4c4f4dbb5a9e6c07f773db%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-11-29T22:39:28+00:00",
  },
  {
    songTitle: "XinematiX & Soprano",
    artistName: "GeoTony",
    forumMember: "GeoTony",
    mediaUrl: "https://www.youtube.com/watch?v=r6keIRXuCh0",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70510/xinematix-soprano",
    embedCode: "https://www.youtube.com/embed/r6keIRXuCh0",
    fetchedAt: "2026-11-29T22:09:05+00:00",
  },
  {
    songTitle: "Stormy Monday jam",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=UTCp_Re571A",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70504/stormy-monday-jam",
    embedCode: "https://www.youtube.com/embed/UTCp_Re571A",
    fetchedAt: "2026-11-29T16:15:35+00:00",
  },
  {
    songTitle: "A Lot Is Too Much (with the Marx Brothers)",
    artistName: "zvon",
    forumMember: "zvon",
    mediaUrl: "https://www.youtube.com/watch?v=GDKanPQ8Vwo",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70495/a-lot-is-too-much-with-the-marx-brothers",
    embedCode: "https://www.youtube.com/embed/GDKanPQ8Vwo",
    fetchedAt: "2026-11-28T23:29:55+00:00",
  },
  {
    songTitle: "Thanking my LPF compatriots",
    artistName: "rottencat",
    forumMember: "rottencat",
    mediaUrl: "https://www.youtube.com/watch?v=m8aRo07vIGM",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70494/thanking-my-lpf-compatriots",
    embedCode: "https://www.youtube.com/embed/m8aRo07vIGM",
    fetchedAt: "2026-11-28T20:30:58+00:00",
  },
  {
    songTitle: "JWM - Back to the 80s EP (6-track EP done in Cubasis 3)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/DTmvFLMSXR2yqRL3gd",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70492/jwm-back-to-the-80s-ep-6-track-ep-done-in-cubasis-3",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-back-to-the-80s-ep%3Fsi%3Db9c08904a6ed4a40b122cb201fe79647%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-11-28T20:00:04+00:00",
  },
  {
    songTitle: "In-sen",
    artistName: "barabajagal",
    forumMember: "barabajagal",
    mediaUrl: "https://soundcloud.com/barabajagal74/in-sen",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70487/in-sen",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/barabajagal74/in-sen&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-11-28T14:57:35+00:00",
  },
  {
    songTitle: "Dancing with Wolves",
    artistName: "bo_randommachines",
    forumMember: "bo_randommachines",
    mediaUrl: "https://www.youtube.com/watch?v=gjuIFxBHPTI",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70479/dancing-with-wolves",
    embedCode: "https://www.youtube.com/embed/gjuIFxBHPTI",
    fetchedAt: "2026-11-27T17:52:34+00:00",
  },
  {
    songTitle: "A little fresh meat",
    artistName: "Paulieworld",
    forumMember: "Paulieworld",
    mediaUrl: "https://www.youtube.com/watch?v=coT6cJUVT-0",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70478/a-little-fresh-meat",
    embedCode: "https://www.youtube.com/embed/coT6cJUVT-0",
    fetchedAt: "2026-11-27T17:19:19+00:00",
  },
  {
    songTitle: "New Holiday Ambient Album: \"half-spent was the night\"",
    artistName: "as_in_the_skies",
    forumMember: "as_in_the_skies",
    mediaUrl: "https://soundcloud.com/as-in-the-skies/sets/half-spent-was-the-night-lofi?si=391f972d602f40988321a9375ee424b5",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70477/new-holiday-ambient-album-half-spent-was-the-night",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/as-in-the-skies/sets/half-spent-was-the-night-lofi?si=391f972d602f40988321a9375ee424b5&amp;utm_source=clipboard&amp;utm_medium=text&amp;utm_campaign=social_sharing&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-11-27T15:30:34+00:00",
  },
  {
    songTitle: "JWM\u2019s November 2026 Music Journal",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/ZJJo1W6Crw7SHuqISl",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70142/jwm-s-november-2026-music-journal",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-gratitude%3Fsi%3D2ffb625740494729aa7b0731fb638c32%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-11-27T03:33:15+00:00",
  },
  {
    songTitle: "Rum Pum",
    artistName: "boomer",
    forumMember: "boomer",
    mediaUrl: "https://www.youtube.com/watch?v=CSbtCvbYY7w",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70472/rum-pum",
    embedCode: "https://www.youtube.com/embed/CSbtCvbYY7w",
    fetchedAt: "2026-11-26T20:50:15+00:00",
  },
  {
    songTitle: "tiddlywINK",
    artistName: "GeoTony",
    forumMember: "GeoTony",
    mediaUrl: "https://on.soundcloud.com/bmkt3LVUpcTGIJzU9S",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70467/tiddlywink",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fgeotony%2F390-tiddlywink%3Futm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing%26si%3Dd72ce7aeb30a468b8c8b4fa98e2fb708&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-11-26T16:59:03+00:00",
  },
  {
    songTitle: "Crossroads, the single",
    artistName: "Frenq",
    forumMember: "Frenq",
    mediaUrl: "https://hearthis.at/frenq/crossroadstitlesong",
    mediaType: "hearthis",
    threadUrl: "https://forum.loopypro.com/discussion/70438/crossroads-the-single",
    embedCode: "https://app.hearthis.at/embed/14781286/transparent_black/?",
    fetchedAt: "2026-11-24T22:19:30+00:00",
  },
  {
    songTitle: "New EP called Crossroads",
    artistName: "Frenq",
    forumMember: "Frenq",
    mediaUrl: "https://hearthis.at/frenq/crossroads",
    mediaType: "hearthis",
    threadUrl: "https://forum.loopypro.com/discussion/70436/new-ep-called-crossroads",
    embedCode: "https://app.hearthis.at/embed/14780886/transparent_black/?",
    fetchedAt: "2026-11-24T16:56:14+00:00",
  },
  {
    songTitle: "Irio pro plex.From almost clean to lead.",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=MV4mdPmhtmw",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70429/irio-pro-plex-from-almost-clean-to-lead",
    embedCode: "https://www.youtube.com/embed/MV4mdPmhtmw",
    fetchedAt: "2026-11-24T11:17:38+00:00",
  },
  {
    songTitle: "Open Country Jig",
    artistName: "GeoTony",
    forumMember: "GeoTony",
    mediaUrl: "https://www.youtube.com/watch?v=x7FF763tDm4",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70400/open-country-jig",
    embedCode: "https://www.youtube.com/embed/x7FF763tDm4",
    fetchedAt: "2026-11-21T13:52:15+00:00",
  },
  {
    songTitle: "Floverdrive demo with backing track",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=zUKkqsjf-5s",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70369/floverdrive-demo-with-backing-track",
    embedCode: "https://www.youtube.com/embed/zUKkqsjf-5s",
    fetchedAt: "2026-11-19T10:59:41+00:00",
  },
  {
    songTitle: "UNDER THE PAVEMENT IS THE BEACH. A lofi ambient tape loop thing done in koala.",
    artistName: "sevenape",
    forumMember: "sevenape",
    mediaUrl: "https://www.youtube.com/watch?v=KgiawaUBOUg",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70367/under-the-pavement-is-the-beach-a-lofi-ambient-tape-loop-thing-done-in-koala",
    embedCode: "https://www.youtube.com/embed/KgiawaUBOUg",
    fetchedAt: "2026-11-19T07:17:15+00:00",
  },
  {
    songTitle: "Irio plex.The jcm800 side of it goes rhythm",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=MP4U4CC1nh4",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70353/irio-plex-the-jcm800-side-of-it-goes-rhythm",
    embedCode: "https://www.youtube.com/embed/MP4U4CC1nh4",
    fetchedAt: "2026-11-18T12:28:14+00:00",
  },
  {
    songTitle: "New track JAZZ in PRAHA",
    artistName: "Frenq",
    forumMember: "Frenq",
    mediaUrl: "https://hearthis.at/frenq/jazz-in-praha",
    mediaType: "hearthis",
    threadUrl: "https://forum.loopypro.com/discussion/70325/new-track-jazz-in-praha",
    embedCode: "https://app.hearthis.at/embed/14768354/transparent_black/?",
    fetchedAt: "2026-11-16T06:56:42+00:00",
  },
  {
    songTitle: "Backing Tracks: G# Ambient, ukuleles in Loopy Pro",
    artistName: "jimhanks",
    forumMember: "jimhanks",
    mediaUrl: "https://www.youtube.com/watch?v=SrkGo5dmYnM",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70322/backing-tracks-g-ambient-ukuleles-in-loopy-pro",
    embedCode: "https://www.youtube.com/embed/SrkGo5dmYnM",
    fetchedAt: "2026-11-15T22:03:05+00:00",
  },
  {
    songTitle: "Another day, another FM1 firmware: The Karsten Figure",
    artistName: "Svetlovska",
    forumMember: "Svetlovska",
    mediaUrl: "https://soundcloud.com/irena-svetlovska/the-karsten-figure?si=15c2ad38c54f45c883a708cb2de205a6",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70315/another-day-another-fm1-firmware-the-karsten-figure",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/irena-svetlovska/the-karsten-figure?si=15c2ad38c54f45c883a708cb2de205a6&amp;utm_source=clipboard&amp;utm_medium=text&amp;utm_campaign=social_sharing&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-11-15T11:42:46+00:00",
  },
  {
    songTitle: "Evil comes back to that one, the fool !",
    artistName: "barabajagal",
    forumMember: "barabajagal",
    mediaUrl: "https://soundcloud.com/barabajagal74/evil-comes-back-to-that-one",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70308/evil-comes-back-to-that-one-the-fool",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/barabajagal74/evil-comes-back-to-that-one&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-11-14T21:26:30+00:00",
  },
  {
    songTitle: "Uncledaddy",
    artistName: "Dominion_Harmonics",
    forumMember: "Dominion_Harmonics",
    mediaUrl: "https://www.youtube.com/watch?v=ebkY0u1-NKk",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70271/uncledaddy",
    embedCode: "https://www.youtube.com/embed/ebkY0u1-NKk",
    fetchedAt: "2026-11-12T03:51:11+00:00",
  },
  {
    songTitle: "New ambient- and jazzlike EP Cairo",
    artistName: "Frenq",
    forumMember: "Frenq",
    mediaUrl: "https://hearthis.at/frenq/cairo",
    mediaType: "hearthis",
    threadUrl: "https://forum.loopypro.com/discussion/70223/new-ambient-and-jazzlike-ep-cairo",
    embedCode: "https://app.hearthis.at/embed/14758583/transparent_black/?",
    fetchedAt: "2026-11-08T20:06:04+00:00",
  },
  {
    songTitle: "Into the Night (Solo, Velvet Guitar, Noire, Continua)",
    artistName: "DavidEnglish",
    forumMember: "DavidEnglish",
    mediaUrl: "https://www.youtube.com/watch?v=yij_H5gdwYo",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70204/into-the-night-solo-velvet-guitar-noire-continua",
    embedCode: "https://www.youtube.com/embed/yij_H5gdwYo",
    fetchedAt: "2026-11-07T17:50:35+00:00",
  },
  {
    songTitle: "Audio Damage's Replicant is pretty awesome",
    artistName: "kyrillik",
    forumMember: "kyrillik",
    mediaUrl: "https://www.youtube.com/watch?v=dbTc6T5D_WA",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70030/audio-damages-replicant-is-pretty-awesome",
    embedCode: "https://www.youtube.com/embed/dbTc6T5D_WA",
    fetchedAt: "2026-10-25T09:37:31+00:00",
  },
  {
    songTitle: "The \u201ciM1 or M1 vst or M1 hardware Only\u201d Music Challenge",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/vAkOX7zOnxnA5DW35U",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70025/the-im1-or-m1-vst-or-m1-hardware-only-music-challenge",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-the-funky-beat%3Fsi%3D7c56d835e5314289a85513a71a219434%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-10-25T02:18:33+00:00",
  },
  {
    songTitle: "Essentia",
    artistName: "pbelgium",
    forumMember: "pbelgium",
    mediaUrl: "https://soundcloud.com/pbelgium8/essentia?si=f9c74a35fed34752be7bcc45e9391bb1",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/68555/essentia",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/pbelgium8/essentia?si=f9c74a35fed34752be7bcc45e9391bb1&amp;utm_source=clipboard&amp;utm_medium=text&amp;utm_campaign=social_sharing&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-05-23T14:43:01+00:00",
  },
  {
    songTitle: "Mojotele65/Elet Ojom\u2019s Music - 2026",
    artistName: "Mojotele65",
    forumMember: "Mojotele65",
    mediaUrl: "https://www.youtube.com/watch?v=tMs1mn3U7BA",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/68267/mojotele65-elet-ojom-s-music-2026",
    embedCode: "https://www.youtube.com/embed/tMs1mn3U7BA",
    fetchedAt: "2026-04-24T12:21:55+00:00",
  },
  {
    songTitle: "November update: lukesleepwalker\u2019s 2026 resolution: a track a month",
    artistName: "lukesleepwalker",
    forumMember: "lukesleepwalker",
    mediaUrl: "https://soundcloud.com/lukesleepwalker-1/october-wav",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/67430/november-update-lukesleepwalker-s-2026-resolution-a-track-a-month",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/lukesleepwalker-1/october-wav&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-01-28T15:18:52+00:00",
  },
  {
    songTitle: "The Offices of Dr. Rabbitfoot",
    artistName: "Drrabbitfoot",
    forumMember: "Drrabbitfoot",
    mediaUrl: "https://on.soundcloud.com/nnYVsxGZSbE8cd8OQN",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/67232/the-offices-of-dr-rabbitfoot",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fdrrabbitfoot%2Fgreen-ham-eggs%3Fref%3Dclipboard%26p%3Di%26c%3D1%26si%3DF8551C902A524B2C8723FB45742743FA%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-01-08T13:57:28+00:00",
  },
  {
    songTitle: "Point of No Return - Music",
    artistName: "Stuntman_mike",
    forumMember: "Stuntman_mike",
    mediaUrl: "https://soundcloud.com/the-lazy-groove-collective/sets/volume-one",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/67114/point-of-no-return-music",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/the-lazy-groove-collective/sets/volume-one&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2025-12-29T19:20:38+00:00",
  },
  {
    songTitle: "Memory Collection 16 - Cocoanuts",
    artistName: "zvon",
    forumMember: "zvon",
    mediaUrl: "https://www.youtube.com/watch?v=BUAmWFKIerc",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/65785/memory-collection-16-cocoanuts",
    embedCode: "https://www.youtube.com/embed/BUAmWFKIerc",
    fetchedAt: "2025-08-18T17:16:28+00:00",
  },
  {
    songTitle: "Celestial patches for AddStation",
    artistName: "onkey",
    forumMember: "onkey",
    mediaUrl: "https://www.youtube.com/watch?v=wGkdb6YlLgg",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/51812/celestial-patches-for-addstation",
    embedCode: "https://www.youtube.com/embed/wGkdb6YlLgg",
    fetchedAt: "2022-09-03T11:35:29+00:00",
  }
];

function seedIfEmpty() {
  const existing = storage.getAllTracks();
  if (existing.length === 0) {
    storage.replaceAllTracks(SEED_TRACKS);
    console.log("[radio] Seeded", SEED_TRACKS.length, "tracks.");
  }
}

function fetchHtml(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith("https") ? https : http;
    const req = mod.get(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; LoopyProRadio/1.0)" } }, (res) => {
      // Follow redirects
      if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchHtml(res.headers.location).then(resolve).catch(reject);
      }
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve(data));
    });
    req.on("error", reject);
    req.setTimeout(10000, () => { req.destroy(); reject(new Error("timeout")); });
  });
}

async function refreshFromForum(): Promise<InsertTrack[]> {
  console.log("[radio] Refreshing from forum...");
  const html = await fetchHtml("https://forum.loopypro.com/categories/creations");

  const linkRegex = /href="(\/discussion\/\d+\/[^"?#]+)"/g;
  const seen = new Set<string>();
  const links: string[] = [];
  let m;
  while ((m = linkRegex.exec(html)) !== null) {
    const path = m[1];
    if (!seen.has(path)) { seen.add(path); links.push("https://forum.loopypro.com" + path); }
  }

  const now = "2026-04-08T00:00:00.000Z";
  const results: InsertTrack[] = [];

  for (const link of links.slice(0, 35)) {
    try {
      const tHtml = await fetchHtml(link);
      const ogTitle = tHtml.match(/<meta property="og:title" content="([^"]+)"/)?.[1] ?? "";
      const songTitle = ogTitle.replace(/\s*[—–-]\s*Loopy Pro Forum\s*$/, "").trim() || "Untitled";
      const authorMatch = tHtml.match(/<meta name="author" content="([^"]+)"/);
      const forumMember = authorMatch?.[1] ?? "Unknown";

      // Find all SC player URLs in the page (last one = most recent)
      const scPlayers = [...tHtml.matchAll(/https?:\/\/w\.soundcloud\.com\/player\/\?[^\s"'<>]+/g)];
      // Find all YT embeds (last one = most recent)
      const ytEmbeds = [...tHtml.matchAll(/https?:\/\/(?:www\.)?youtube\.com\/embed\/([A-Za-z0-9_-]{11})/g)];
      const ytWatchUrls = [...tHtml.matchAll(/https?:\/\/(?:www\.)?youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})/g)];
      const hearthisUrls = [...tHtml.matchAll(/https?:\/\/(?:hearthis\.at|app\.hearthis\.at)\/[^\s"'<>)]+/g)];
      const scDirectUrls = [...tHtml.matchAll(/https?:\/\/(?:on\.)?soundcloud\.com\/[^\s"'<>)&]+/g)];

      let mediaUrl = "";
      let mediaType = "";
      let embedCode: string | null = null;

      if (scPlayers.length > 0) {
        // Use the last SC player widget (most recent post)
        const raw = scPlayers[scPlayers.length - 1][0].replace(/&amp;/g, "&");
        embedCode = raw;
        mediaType = "soundcloud";
        // Extract track URL from embed
        const urlParam = raw.match(/url=([^&]+)/)?.[1];
        mediaUrl = urlParam ? decodeURIComponent(urlParam) : (scDirectUrls[scDirectUrls.length - 1]?.[0] ?? raw);
      } else if (ytEmbeds.length > 0) {
        const vid = ytEmbeds[ytEmbeds.length - 1][1];
        mediaUrl = `https://www.youtube.com/watch?v=${vid}`;
        embedCode = `https://www.youtube.com/embed/${vid}`;
        mediaType = "youtube";
      } else if (ytWatchUrls.length > 0) {
        const vid = ytWatchUrls[ytWatchUrls.length - 1][1];
        mediaUrl = `https://www.youtube.com/watch?v=${vid}`;
        embedCode = `https://www.youtube.com/embed/${vid}`;
        mediaType = "youtube";
      } else if (hearthisUrls.length > 0) {
        mediaUrl = hearthisUrls[hearthisUrls.length - 1][0];
        mediaType = "hearthis";
      } else if (scDirectUrls.length > 0) {
        mediaUrl = scDirectUrls[scDirectUrls.length - 1][0];
        mediaType = "soundcloud";
      } else {
        continue; // No audio found
      }

      results.push({ songTitle, artistName: forumMember, forumMember, mediaUrl, mediaType, threadUrl: link, embedCode, fetchedAt: now });
    } catch (e) {
      console.warn("[radio] Failed:", link, (e as Error).message);
    }
  }
  return results;
}

export async function registerRoutes(httpServer: Server, app: Express) {
  seedIfEmpty();

  app.get("/api/tracks", (_req, res) => {
    res.json(storage.getAllTracks());
  });

  app.get("/api/tracks/status", (_req, res) => {
    res.json({ fetchedAt: storage.getLastFetchedAt(), count: storage.getAllTracks().length });
  });

  app.post("/api/tracks/refresh", async (_req, res) => {
    try {
      const fresh = await refreshFromForum();
      if (fresh.length >= 5) {
        storage.replaceAllTracks(fresh);
        res.json({ success: true, count: fresh.length, fetchedAt: "2026-04-08T00:00:00.000Z" });
      } else {
        res.json({ success: false, message: `Only ${fresh.length} tracks found, keeping existing data.` });
      }
    } catch (e: any) {
      res.status(500).json({ success: false, error: e.message });
    }
  });
}
