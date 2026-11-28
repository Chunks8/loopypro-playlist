import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import type { InsertTrack } from "@shared/schema";
import * as https from "https";
import * as http from "http";

// Corrected, deduplicated seed tracks — most recent post per thread
const SEED_TRACKS: InsertTrack[] = [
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
    mediaUrl: "https://soundcloud.com/as-in-the-skies/sets/half-spent-was-the-night?si=38c44b16d715491f8374a28ff936929c",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70477/new-holiday-ambient-album-half-spent-was-the-night",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/as-in-the-skies/sets/half-spent-was-the-night?si=38c44b16d715491f8374a28ff936929c&amp;utm_source=clipboard&amp;utm_medium=text&amp;utm_campaign=social_sharing&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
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
    songTitle: "Tribute to jimmy Page. Irio plex.",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=8G4RpcFj36Q",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70388/tribute-to-jimmy-page-irio-plex",
    embedCode: "https://www.youtube.com/embed/8G4RpcFj36Q",
    fetchedAt: "2026-11-20T17:34:27+00:00",
  },
  {
    songTitle: "Colapso",
    artistName: "rottencat",
    forumMember: "rottencat",
    mediaUrl: "https://www.youtube.com/watch?v=N4oxUYawxoo",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70373/colapso",
    embedCode: "https://www.youtube.com/embed/N4oxUYawxoo",
    fetchedAt: "2026-11-19T15:54:05+00:00",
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
    songTitle: "80\u2019s hair metal sound with irio plex",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=HmgH_JVZspU",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70344/80-s-hair-metal-sound-with-irio-plex",
    embedCode: "https://www.youtube.com/embed/HmgH_JVZspU",
    fetchedAt: "2026-11-17T16:25:37+00:00",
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
    mediaUrl: "https://www.youtube.com/watch?v=Gu8btdjXDfA",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70322/backing-tracks-g-ambient-ukuleles-in-loopy-pro",
    embedCode: "https://www.youtube.com/embed/Gu8btdjXDfA",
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
    songTitle: "Irio pro plex.How well does it take hardware pedals?",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=ueYAQeCNIyQ",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70313/irio-pro-plex-how-well-does-it-take-hardware-pedals",
    embedCode: "https://www.youtube.com/embed/ueYAQeCNIyQ",
    fetchedAt: "2026-11-15T10:21:24+00:00",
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
    songTitle: "Irio plexi v2 demo.available in 1.4.0.Still under development.",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=qwMt5fBstBM",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70300/irio-plexi-v2-demo-available-in-1-4-0-still-under-development",
    embedCode: "https://www.youtube.com/embed/qwMt5fBstBM",
    fetchedAt: "2026-11-14T09:34:49+00:00",
  },
  {
    songTitle: "Situation- Yazoo (iPad cover made in Roland Zenbeats)",
    artistName: "DMfan",
    forumMember: "DMfan",
    mediaUrl: "https://www.youtube.com/watch?v=l3_yIuir0ig",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70286/situation-yazoo-ipad-cover-made-in-roland-zenbeats",
    embedCode: "https://www.youtube.com/embed/l3_yIuir0ig",
    fetchedAt: "2026-11-13T06:22:32+00:00",
  },
  {
    songTitle: "Elastic",
    artistName: "LinearLineman",
    forumMember: "LinearLineman",
    mediaUrl: "https://soundcloud.com/user-403688328/funk-in-the-trunk?si=4cf13b5a2e1c437284683d73072e27bf",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70283/elastic",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/user-403688328/funk-in-the-trunk?si=4cf13b5a2e1c437284683d73072e27bf&amp;utm_source=clipboard&amp;utm_medium=text&amp;utm_campaign=social_sharing&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-11-13T00:27:24+00:00",
  },
  {
    songTitle: "Dark Hollows - HollowTone multi out dark atmospheric ambience",
    artistName: "id_23",
    forumMember: "id_23",
    mediaUrl: "https://www.youtube.com/watch?v=BnMcoqhp5Kc",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70277/dark-hollows-hollowtone-multi-out-dark-atmospheric-ambience",
    embedCode: "https://www.youtube.com/embed/BnMcoqhp5Kc",
    fetchedAt: "2026-11-12T18:26:25+00:00",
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
    songTitle: "First go with Sandbender",
    artistName: "rottencat",
    forumMember: "rottencat",
    mediaUrl: "https://www.youtube.com/watch?v=zn7m8YUzsyY",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70270/first-go-with-sandbender",
    embedCode: "https://www.youtube.com/embed/zn7m8YUzsyY",
    fetchedAt: "2026-11-11T23:51:34+00:00",
  },
  {
    songTitle: "Tribute to Gary Moore.The prophet.",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=MZ_aJGsQ7ao",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70262/tribute-to-gary-moore-the-prophet",
    embedCode: "https://www.youtube.com/embed/MZ_aJGsQ7ao",
    fetchedAt: "2026-11-11T12:06:23+00:00",
  },
  {
    songTitle: "The iOS \u201cGarageband Only\u201d Challenge",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/VqF1BckZsEOlidKiSG",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70234/the-ios-garageband-only-challenge",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-morning-sunshine%3Fsi%3D4c65188098134fce98121e3d8e4f9661%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-11-09T16:20:02+00:00",
  },
  {
    songTitle: "CountersINK",
    artistName: "GeoTony",
    forumMember: "GeoTony",
    mediaUrl: "https://on.soundcloud.com/IRjiAwnamxEQKl6tiM",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70225/countersink",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fgeotony%2F2026-10-27-tuesday-quick-play%3Futm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing%26si%3Dd1b9680674e94335a327e016c766cc9f&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-11-08T21:51:27+00:00",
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
    songTitle: "A Vorta  venture: Dark Patterns",
    artistName: "Svetlovska",
    forumMember: "Svetlovska",
    mediaUrl: "https://soundcloud.com/irena-svetlovska/dark-patterns?si=bcfdd3cad5f543d1bdca90c0c3202286",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70215/a-vorta-venture-dark-patterns",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/irena-svetlovska/dark-patterns?si=bcfdd3cad5f543d1bdca90c0c3202286&amp;utm_source=clipboard&amp;utm_medium=text&amp;utm_campaign=social_sharing&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-11-08T11:56:11+00:00",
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
    songTitle: "Let It Take Control",
    artistName: "Paulieworld",
    forumMember: "Paulieworld",
    mediaUrl: "https://soundcloud.com/paulieworld/let-it-take-control",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70187/let-it-take-control",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/paulieworld/let-it-take-control&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-11-06T18:04:38+00:00",
  },
  {
    songTitle: "Das Boot iPad cover",
    artistName: "DMfan",
    forumMember: "DMfan",
    mediaUrl: "https://www.youtube.com/watch?v=JAO8ogal-U0",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70186/das-boot-ipad-cover",
    embedCode: "https://www.youtube.com/embed/JAO8ogal-U0",
    fetchedAt: "2026-11-06T17:02:00+00:00",
  },
  {
    songTitle: "Take two: An Impulsive Impulsedie implosion - Antigod",
    artistName: "Svetlovska",
    forumMember: "Svetlovska",
    mediaUrl: "https://www.youtube.com/watch?v=iKF9qIrmhpA",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70183/take-two-an-impulsive-impulsedie-implosion-antigod",
    embedCode: "https://www.youtube.com/embed/iKF9qIrmhpA",
    fetchedAt: "2026-11-06T15:15:29+00:00",
  },
  {
    songTitle: "New Track Out Today: Groove Nebula (Space Jazz ;) )",
    artistName: "Mojotele65",
    forumMember: "Mojotele65",
    mediaUrl: "https://www.youtube.com/watch?v=4Q8axmPx4nQ",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70180/new-track-out-today-groove-nebula-space-jazz",
    embedCode: "https://www.youtube.com/embed/4Q8axmPx4nQ",
    fetchedAt: "2026-11-06T02:15:48+00:00",
  },
  {
    songTitle: "Enchanted",
    artistName: "GeoTony",
    forumMember: "GeoTony",
    mediaUrl: "https://on.soundcloud.com/vO68JQ3QhZrYCzDl0Q",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70177/enchanted",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fgeotony%2F386-enchanted%3Futm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing%26si%3D3d2d5e0d37224940a3cf6f5a30bde403&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-11-05T21:18:02+00:00",
  },
  {
    songTitle: "\"Vernal Rain of Melancholy\" + \"Secret place\" (Cinematic Synth)",
    artistName: "dakti",
    forumMember: "dakti",
    mediaUrl: "https://soundcloud.com/dakti/secret-place",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70175/vernal-rain-of-melancholy-secret-place-cinematic-synth",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/dakti/secret-place&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-11-05T19:25:51+00:00",
  },
  {
    songTitle: "Mostly Exosphere",
    artistName: "rottencat",
    forumMember: "rottencat",
    mediaUrl: "https://www.youtube.com/watch?v=scndYsvLd7U",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70158/mostly-exosphere",
    embedCode: "https://www.youtube.com/embed/scndYsvLd7U",
    fetchedAt: "2026-11-04T19:15:14+00:00",
  },
  {
    songTitle: "Sauna Zoot",
    artistName: "Yadrichik_Chaya",
    forumMember: "Yadrichik_Chaya",
    mediaUrl: "https://www.youtube.com/watch?v=xHymCW508fM",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70156/sauna-zoot",
    embedCode: "https://www.youtube.com/embed/xHymCW508fM",
    fetchedAt: "2026-11-04T16:14:25+00:00",
  },
  {
    songTitle: "Phase Value - Melodic DnB / Drumstep in Drambo",
    artistName: "endlessdisarray",
    forumMember: "endlessdisarray",
    mediaUrl: "https://www.youtube.com/watch?v=j4jc_ZWucX8",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70146/phase-value-melodic-dnb-drumstep-in-drambo",
    embedCode: "https://www.youtube.com/embed/j4jc_ZWucX8",
    fetchedAt: "2026-11-03T18:54:55+00:00",
  },
  {
    songTitle: "Little droney jam with irio plex (beta).",
    artistName: "flo",
    forumMember: "flo",
    mediaUrl: "https://www.youtube.com/watch?v=vbgmit3_QIQ",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70145/little-droney-jam-with-irio-plex-beta",
    embedCode: "https://www.youtube.com/embed/vbgmit3_QIQ",
    fetchedAt: "2026-11-03T18:40:40+00:00",
  },
  {
    songTitle: "Help the Hitman",
    artistName: "Dominion_Harmonics",
    forumMember: "Dominion_Harmonics",
    mediaUrl: "https://www.youtube.com/watch?v=aTrNtrIQVdo",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70140/help-the-hitman",
    embedCode: "https://www.youtube.com/embed/aTrNtrIQVdo",
    fetchedAt: "2026-11-03T01:18:33+00:00",
  },
  {
    songTitle: "Convergence is a new song from the upcoming EP Crossroads",
    artistName: "Frenq",
    forumMember: "Frenq",
    mediaUrl: "https://hearthis.at/frenq/convergence",
    mediaType: "hearthis",
    threadUrl: "https://forum.loopypro.com/discussion/70124/convergence-is-a-new-song-from-the-upcoming-ep-crossroads",
    embedCode: "https://app.hearthis.at/embed/14749806/transparent_black/?",
    fetchedAt: "2026-11-01T21:27:06+00:00",
  },
  {
    songTitle: "M-Vave Madness! : The Harbinger",
    artistName: "Svetlovska",
    forumMember: "Svetlovska",
    mediaUrl: "https://soundcloud.com/irena-svetlovska/harbinger?si=72b310cfd37c43b1b577a778358c075d",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70086/m-vave-madness-the-harbinger",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/irena-svetlovska/harbinger?si=72b310cfd37c43b1b577a778358c075d&amp;utm_source=clipboard&amp;utm_medium=text&amp;utm_campaign=social_sharing&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-10-30T11:10:41+00:00",
  },
  {
    songTitle: "Monk",
    artistName: "boomer",
    forumMember: "boomer",
    mediaUrl: "https://www.youtube.com/watch?v=VKzWLUQizz8",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/70085/monk",
    embedCode: "https://www.youtube.com/embed/VKzWLUQizz8",
    fetchedAt: "2026-10-30T06:05:24+00:00",
  },
  {
    songTitle: "iM1 Challenge",
    artistName: "Paulieworld",
    forumMember: "Paulieworld",
    mediaUrl: "https://soundcloud.com/toin00z/im1-challenge-05-11-2026",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70062/im1-challenge",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/toin00z/im1-challenge-05-11-2026&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-10-27T17:12:27+00:00",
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
    songTitle: "JWM - Fond Childhood Memories (A \u201cno drums\u201d Yanni-inspired piece in Garageband)",
    artistName: "jwmmakerofmusic",
    forumMember: "jwmmakerofmusic",
    mediaUrl: "https://on.soundcloud.com/CJ4N00lMZ5I78tBROQ",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70021/jwm-fond-childhood-memories-a-no-drums-yanni-inspired-piece-in-garageband",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fjwmmakerofmusic%2Fjwm-fond-childhood-memories%3Fsi%3D83fe445d722440f69fc0c12c6ec0f9af%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-10-24T20:51:58+00:00",
  },
  {
    songTitle: "\"Enigma\" + \"African breeze\" (Cinematic Synth)",
    artistName: "dakti",
    forumMember: "dakti",
    mediaUrl: "https://soundcloud.com/dakti/enigma",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/70015/enigma-african-breeze-cinematic-synth",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/dakti/enigma&amp;color=ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false",
    fetchedAt: "2026-10-24T12:24:55+00:00",
  },
  {
    songTitle: "Drambo song inspired by wallace & gromit",
    artistName: "Senyor_F",
    forumMember: "Senyor_F",
    mediaUrl: "https://on.soundcloud.com/Rx6FaRDOQw0XN7piXh",
    mediaType: "soundcloud",
    threadUrl: "https://forum.loopypro.com/discussion/69728/drambo-song-inspired-by-wallace-gromit",
    embedCode: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fsenyor_f%2Flove-hugs-from-the-west%3Fref%3Dclipboard%26p%3Di%26c%3D1%26si%3D1A38ED4CDD914EC99BFB0F258D6EE1F0%26utm_source%3Dclipboard%26utm_medium%3Dtext%26utm_campaign%3Dsocial_sharing&color=ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false",
    fetchedAt: "2026-09-26T14:14:46+00:00",
  },
  {
    songTitle: "Two uses for Orbita",
    artistName: "rottencat",
    forumMember: "rottencat",
    mediaUrl: "https://www.youtube.com/watch?v=Su1SAVN0ZRc",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/69490/two-uses-for-orbita",
    embedCode: "https://www.youtube.com/embed/Su1SAVN0ZRc",
    fetchedAt: "2026-09-04T14:04:46+00:00",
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
    songTitle: "daily screen capture jams (post and listen)",
    artistName: "reasOne",
    forumMember: "reasOne",
    mediaUrl: "https://www.youtube.com/watch?v=T2Xi0t8VEqI",
    mediaType: "youtube",
    threadUrl: "https://forum.loopypro.com/discussion/42045/daily-screen-capture-jams-post-and-listen",
    embedCode: "https://www.youtube.com/embed/T2Xi0t8VEqI",
    fetchedAt: "2020-11-17T15:17:14+00:00",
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
