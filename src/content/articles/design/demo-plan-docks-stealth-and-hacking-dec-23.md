---
title: "Demo plan: Docks stealth and hacking (Dec 23)"
type: "gdd"
canon: "Proposed"
summary: "A proposal for how searchlights, cameras, patrols, takedowns and Lu's hacking play in the docks: Lu rides from camera to camera while the others guard his body. Jordan approved the rules for being seen, heard and hidden, chose riding the cameras, and one easy guard before Gate 1; the rest is a proposal."
tags: ["design", "prologue"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 340, "updated": "2026-12-29"}
related: ["Docks stealth test build", "Demo plan: Docks route options (Dec 22)", "Demo plan: Docks research and four spaces (Dec 23)", "Demo plan: Beat map"]
source: "Jordan's Dec 23, 2026 message on spotlights, hacking, patrols and cameras; proposal by Claude"
decisions: [{"date": "2027-01-01", "text": "Guards call each other over much smaller distances, take longer to radio, and only some of them hear it. The exact rules are left open.", "quote": "one guard saw me at one point as I was walking through the level, and it was just all of them came after me, and so we need to have much smaller radiuses. Like if one's alerted, it takes longer for them to radio people in, and not everybody hears, only some people or something. I don't know."}, {"date": "2026-12-29", "text": "When a guard calls you in, or a camera has you, a shadow of you stays at your last known location. Being seen by a searchlight alone doesn't leave one.", "quote": "I really like a shadow being left behind of like a last known location, and particularly that would work well with the camera. Being seen by a spotlight doesn't necessarily have that. It would have to be, you'd always see the shadow when it was a guard calling that in, or a camera"}, {"date": "2026-12-29", "text": "The boss light has to be a lot bigger and move a lot slower.", "quote": "The light needs to be a lot bigger and move a lot slower."}, {"date": "2026-12-29", "text": "A guard who sees you first shouts at you, then investigates for a moment, then radios it in. With other guards near by he quickly shouts to them instead. The exact logic is left to the gameplay side, using Tony's tools where it makes sense.", "quote": "we need when they see you to first shout out to you - to investigate for a moment then to radio in - unless there are other guards near by - then they can quickly shout to them - depends on logic here. make sure we're using tonys tools where it makes sense."}, {"date": "2026-12-29", "text": "The \"Grab the code\" hack stays in the docks for now, after Jordan played it there.", "quote": "played the hack - works for now."}, {"date": "2026-12-28", "text": "Lu's camera view gets more smear when the player looks around, with a longer trail that settles more slowly, and a little more distortion.", "quote": "when I'm looking around with the camera through the lens, I want more smearing that has a longer slew rate. Just a little bit more distortion happening in there, I think would be cool."}, {"date": "2026-12-28", "text": "\"Grab the code\" is Lu's hack for now, as played in the browser with its opening settings: 25 squares, five pieces, the match shown while holding. Build it in Unreal.", "quote": "let's go ahead and build this for now. Let's call this it. ... Let's use this design / i think that works great as is. lets lock that in."}, {"date": "2026-12-28", "text": "Not the falling-blocks version (\"drop the code\"). Code comes at the player, who grabs pieces from the outside and pulls them into the middle, with the mouse first. It must be easy to tell whether a piece matches, with fewer squares and nothing to memorise. Hacks are prototyped in the browser before Unreal.", "quote": "this is too much like tetris. ... I liked grabbing things from the outside and pulling them in. ... The problem was the legibility of if it was the right match or not. Maybe it was way too many squares ... It was overly complex. ... let's prototype in here."}, {"date": "2026-12-27", "text": "The hack played so far isn't working: pieces are hard to catch, hard to see, and it isn't clear where they go. One more approach, from a closer look at games of this kind, with examples and a new concept shown before anything is built. The direction itself is right.", "quote": "the pieces coming down are hard to catch and see and figure out where they go. this game isn't working yet. it's not intuitive. give this one more approach ... come show me some examples and a new concept before executing - but we're in the right ballpark"}, {"date": "2026-12-27", "text": "The hack goes back to the first version's number of squares and broken-up pieces, without turning. The four-big-pieces version is far too simple.", "quote": "This is far too simple. I think you had the right idea round one with the number of squares and the broken up pieces - that worked well - it was just too much with the Turing as well."}, {"date": "2026-12-26", "text": "No turning of pieces in the first hacks. Turning comes back later as a step up in difficulty.", "quote": "yes. turning pieces is a down the road difficulty ramp up situation."}, {"date": "2026-12-26", "text": "The hack gets a simpler version that is clear and good enough for now, with room to grow: bigger shapes, fewer symbols. Waving a piece about until a green light shows must not be the way to solve it. Symbol matching, no overlaps and no finished pieces coming back all stay from the version before.", "quote": "the shapes are too small and the symbols are too many ... look for the green light to show up is the most effective strategy. And so that's not a good design. ... a simple version that is good enough for now, and then something that we can really expand upon later.", "superseded": true}, {"date": "2026-12-26", "text": "Code is always streaming past during the hack, not only the pieces to catch.", "quote": "I kind of want the idea of, code always running a little bit here, in some way, because we're hacking, right? And we're in a fantasy world, so we should be having a little bit more fun with it."}, {"date": "2026-12-26", "text": "Every empty square on the hack's board shows its symbol, and the player matches a piece's symbols to them. The lines round the empty places stay, but fainter.", "quote": "the faint lines should be fainter - i liked the symbol matching and that should stay.", "superseded": true}, {"date": "2026-12-26", "text": "The hack's pieces together make exactly the board, with no overlaps, and a piece that is in never comes round again. Five pieces at the first gate.", "quote": "we should be making sure that those 5 pieces broken up collectively make the shape of the puzzle board, and there is no overlapping. / For 2, agreed.", "superseded": true}, {"date": "2026-12-26", "text": "When a caught piece is turned right and over its spot, its edges light up. The player still finds the spot: nothing points at it.", "quote": "we just need to clear a way to tell the player that they have the right fit or not. I don't want to take all of the work away from the player / For 1, agreed.", "superseded": true}, {"date": "2026-12-26", "text": "In Lu's view the picture is tuned with Q and E.", "quote": "use Q and E when in that view for tracking."}, {"date": "2026-12-26", "text": "The dwarf guard by Gate 2 holds his post at a loud shot: he turns to it, looks, and turns back. Every other guard nearby still comes to the shot.", "quote": "Chose \"Hold his post and look\" on a decision card"}, {"date": "2026-12-25", "text": "Catching the code, seen as a film from Unreal, looks good: make it a prototype to play by hand. This covers the test level, not the docks.", "quote": "Arch the code looks good - let’s get a playable prototype"}, {"date": "2026-12-24", "text": "Riding the security cameras is the heart of Lu's hacking. Someone has to guard his body meanwhile. Mockups come before any build.", "quote": "Yes, ride the cameras"}, {"date": "2026-12-24", "text": "One easy guard comes before the first docks gate, as a first lesson in the truck lot. This covers the guard only, not the gentler truck cab fight.", "quote": "Yes, add the guard"}, {"date": "2026-12-24", "text": "The rules for being seen, heard and hidden are approved: the searchlight, the four ways past a camera, and the patrol guard with tap or hold, hidden bodies and found bodies.", "quote": "seen heard hidden approved."}, {"date": "2026-12-24", "text": "The camera-riding mockup is a yes as a first pass: the real level seen through the camera, with a blue line filter. It goes into a test level first, not the docks.", "quote": "i think it's a great first pass for sure."}, {"date": "2026-12-24", "text": "Lu's camera view should be a convincing old CRT and VHS picture. Its tracking drifts, so the player keeps tuning it to see, and that gets a little harder. Subtle digital smear and glitch on movement.", "quote": "i'll want an authentic CRT effects. it should be quite convincing. ... tracking issues as something you have to keep tuning to be able to see - litke a small ramping element of difficulty . .a visual frequency tuner... digital smear glitch distortion on movement....subtle...."}, {"date": "2026-12-24", "text": "The old CRT and tape picture for Lu's camera view works. Its movement should be slower and easy to tune. Tracking only clears the picture; it never opens a gate or works a device, so the gate needs a hack of its own.", "quote": "i think that works well. i think we need slower slew on some of this stuff, but it's tunable. ... the tracking should only be visual tracking, not decice interation."}, {"date": "2026-12-24", "text": "The gate's hack should be about matching patterns, looking to 1980s and 90s games with a modern hacking twist, and stay well away from anything Cyberpunk does.", "quote": "i love the cyberpunk/fallout type of thing - matching patterns - but defintiely want to stay far away from anything cyberpunk does here. maybe look into some early games from the 80's and 90's - but with a modern/hacking twist/lens for additional complexity."}, {"date": "2026-12-24", "text": "How Lu gets around: hack into a camera, find a panel through it, cyberjump into the panel, and the hack starts there.", "quote": "hack into a camera then you can find a panel then CYBERJUMP to the panel and start a hack sorta thing...", "superseded": true}, {"date": "2026-12-24", "text": "Hacking a camera puts Lu behind the firewall, where the live frequencies of nearby devices show as pulses that draw the player's eye. (The message says \"attack\"; read as \"attract\".)", "quote": "hacking into the camera means you're behind the firewall and can then see the live frequencies from the surrounding area - they radiate a visual electronic pulse to attack the players eye"}, {"date": "2026-12-24", "text": "The hack inside the panel: catch bits of code from the air and assemble them into the gate's shape. The first gate keeps all its pieces in one panel.", "quote": "i think this ... the idea of catching bits of code from the air and assembling it in a shape is interesting. / rad agreed"}, {"date": "2026-12-31", "text": "All security in the game sits in closed systems. From an access box Lu sees the whole system, but can only reach the part for the area he is in; the rest shows as out of reach.", "quote": "all of the security in the game, all of the places we hack into, they're always in like closed systems, right? ... you can even see that those exist, but they're out of reach right now because you're not in that area. You can only access what's available."}, {"date": "2026-12-31", "text": "Lu plugs into an access box, not the gate panel itself. The box shows an interface first, and from there he jumps to cameras, gate panels or anything else on that system.", "quote": "So what you hack into should be like an access node, an access box that is also hooked up to the gate panel. So from that access node, access box, you then jump from there to gate panels or cameras."}]
gallery: [{"src": "/images/demo-plan-docks-stealth-and-hacking-dec-23/grab-the-code.jpg", "caption": "Chosen on Dec 28: a piece pulled in from the air turns green when it fits its place.", "kind": "concept", "status": "Exploration", "date": "2026-12-28", "source": "/mnt/project-files/docks-stealth/ride-the-cameras/grab-the-code/"}, {"src": "/images/demo-plan-docks-stealth-and-hacking-dec-23/catch-the-code.jpg", "caption": "Still from the clip: catching code inside the gate panel and pressing it into the gate's shape.", "kind": "concept", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/ride-the-cameras/cyberjump/catch-the-code.mp4"}, {"src": "/images/demo-plan-docks-stealth-and-hacking-dec-23/cyberjump-and-three-games.jpg", "caption": "Mockup: look for a pulse, find the panel, cyberjump in, and three candidate hacks inside the panel.", "kind": "concept", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/ride-the-cameras/cyberjump/"}, {"src": "/images/demo-plan-docks-stealth-and-hacking-dec-23/ride-the-cameras.jpg", "caption": "Mockup of Lu's hack at the first gate: plugging in, riding two cameras, reaching the motor, guarding Lu, the gate open.", "kind": "concept", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/ride-the-cameras/"}, {"src": "/images/demo-plan-docks-stealth-and-hacking-dec-23/first-lesson.jpg", "caption": "A first lesson in the truck lot, then one new thing at a time, and a gentler start to the truck cab fight.", "kind": "map", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/first-lesson.jpg"}, {"src": "/images/demo-plan-docks-stealth-and-hacking-dec-23/lus-gate.jpg", "caption": "The gate only Lu can open, moment by moment, and what he can reach.", "kind": "map", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/"}, {"src": "/images/demo-plan-docks-stealth-and-hacking-dec-23/seen-heard-hidden.jpg", "caption": "Being seen, heard and hidden: the searchlight, a camera, a guard. Approved by Jordan on Dec 24.", "kind": "map", "status": "Approved", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/"}, {"src": "/images/demo-plan-docks-stealth-and-hacking-dec-23/three-ways-through.jpg", "caption": "One test yard played three ways, and what already works. Not the docks layout.", "kind": "map", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/"}]
---
On Dec 23 Jordan asked for moving searchlights with corners to hide in, patrol guards that can be killed or knocked out, cameras that Lu can zap or anyone can shoot, and hacking moments where Lu gets the crew past impossible gates. Jordan called hacking underdeveloped. Jordan also said climbing the cranes is "too much", so nobody does.

On Dec 24 Jordan chose riding the cameras as the heart of Lu's hacking, and one easy guard before Gate 1. The same day Jordan approved the rules in "Being seen" below ("seen heard hidden approved.").

**Everything else below is a proposal**, including how Lu's hack at the gate plays. Numbers are starting points for Jordan to change by playing. Positions belong to the docks layout, not this page.

## Lu's gate

**The way in changes (Jordan, Dec 31).** Lu plugs into an access box, not the gate, and first sees the yard's whole system on a board. From there he jumps to a camera or the gate panel; the next yard shows but is out of reach. The rule and the playable page are on [[Hacking]]. Jordan played it the same day and it works ("working really, really well"). Until it is built, the docks keep what is described below, where plugging in lands him in the first camera. The hack itself stays "grab the code".

A gate with no handle and no lock, too high to climb, with its motor on the far side.

1. Lu finds a junction box in a dark corner and clips on. His body can't move from here.
2. He sees through the first camera in blue wireframe, and can jump to anything that camera sees.
3. From the second camera he can see the gate's panel. He cyberjumps into it and starts the hack.
4. A patrol comes up on Lu, who can see it only through a camera. The player swaps to Gabe and deals with him. Lu keeps his place.
5. Back as Lu, the player finishes the hack and the gate rolls. The others go through, then Lu unplugs and follows.

The mockup of Dec 24 draws this from the real docks. Jordan called it "a great first pass for sure", so it goes into a test level next; the docks wait for another yes.

**Tape picture.** Jordan's call on Dec 24: a convincing old CRT and tape picture, with tracking the player keeps tuning to see, and subtle digital smear on movement. Tracking is only for seeing. L2 and R2, or the mouse wheel, keep Lu's needle on a drifting signal; off it, the picture leans, tears and turns to snow. The guard warning and the marks over guards stay readable; names drop out. No hard flashes. The movement gets slower than in the first clip, and its speeds become settings. Clip and source: project files, `docks-stealth/ride-the-cameras/tape/`.

**Cyberjump.** Jordan's flow on Dec 24, which steps 3 and 5 above now follow: hack a camera, look around through it, find a panel by its pulse, cyberjump into it, and hack it from inside. The rest here is a proposal. Each kind of device has its own ring pattern, about one slow pulse every two seconds, drawn bright enough to read while the picture drifts. Inside the panel the camera Lu came through stays in the corner as a small live picture, which the player keeps tuning; steps near Lu's body are heard; and the player can back out at any time.

**The hack inside the panel: catch the code.** Jordan's version of the first candidate, chosen on Dec 24. Pieces of code fly past inside the panel. The player aims, catches one the gate still needs, and puts it in its place. All the pieces for the first gate are in that panel, they make exactly the board, and a finished one never comes back. It draws on Impossible Mission (1984), where punch cards are rebuilt from pieces.

Jordan played two versions on Dec 26. The first was hard to read. The second, with five turning pieces and a symbol on every square, was too complex, and sweeping a piece about until it lit up green beat thinking. A third, four big pieces with one symbol each, was shown as a clip and was far too simple (Dec 27). A fourth, the first version's board with broken-up pieces and no turning, was only a clip and was never built. That evening Jordan said the hack still isn't intuitive: pieces are hard to catch, to see, and to place.

A fifth, "drop the code", let pieces fall in columns like falling blocks. Jordan played it in the browser on Dec 28: too much like Tetris.

**Chosen: grab the code.** Jordan locked it on Dec 28, with the page's opening settings. Jordan played it in the docks on Dec 29 ("the hack works well", "works for now") and it is saved there. It also plays in the browser: https://claude.ai/artifact/VwyjSJBaVujCq4VqUsYCsA (Jordan's own link; sources in project files, `docks-stealth/ride-the-cameras/grab-the-code/`).

- **Grab:** pieces of code fly at the player around the edges. Hold the mouse on one, pull it into the middle and let go over its place. Let go anywhere else and it flies off.
- **The gate:** 25 squares in five empty places, each outlined with its own shape and two symbols. No turning.
- **Match:** over a place the piece snaps to it. Wrong squares turn red with a cross, a full match turns green.
- **The puzzle:** some flying pieces are look-alikes, with one square moved or one symbol changed, so the player has to spot the right one before grabbing.
- **A wrong piece let go over the gate** is thrown back and clunks the gate; from the second, a guard comes sooner.
- **Locked settings:** 25 squares, speed 1, 45% look-alikes, the match shown while holding. The guard arrives 90 seconds after the cyberjump.
- **In the camera view:** lines leave a tail when the camera turns, and settle in about a second. The amounts are first values, meant to be tuned.
- **Controller, first idea:** the stick picks the flying piece in its direction, X grabs and places, circle lets go. Not tried on a real pad.

Simulated only: a player who picks the right pieces opens it in about 12 seconds; one who grabs anything takes 9 to 37.

**Harder hacks later:** turning pieces is the first step up (Jordan, Dec 26). Other ideas, still proposals: pieces that don't belong, a set order, and a piece hidden in another device, a second cyberjump away.

Not chosen: "Fight for the lamps" (Paradroid, 1985: Lu and the gate feed wires into one column of lamps) and "Flip the lights" (Lights Out, 1995: real yard lamps that flip with their neighbours).

Cyberpunk 2077's hack is a grid of two-character codes, picked from a row and then a column to copy a sequence before time runs out. Ours has no grid to pick from and no sequence to copy; the pieces are matched by shape, and the marks on them only have to match the board. Left out: playing notes back (Mass Effect), steering power through pipes or wires as the lock (BioShock, Watch Dogs), and clipping onto contacts. Ringing a phone isn't needed at this gate; it is kept for later boxes.

| Lu can reach | What it does | How long |
|---|---|---|
| Gate | Opens it | Stays open |
| Camera | Freezes its picture on an empty yard | While he stays plugged in |
| Searchlight | Slows it and gives it a new path | While he stays plugged in |
| Phone | Rings it, and one guard walks over | Once per phone |
| Radio | Jams a guard's call for help | While he holds it |

Without a box he can still zap a camera or lamp in sight. That takes about two seconds, a guard comes to check it, and Lu can't ride a dead camera.

## Being seen

Approved by Jordan on Dec 24, from the sheet in the gallery.

**The searchlight**
- It sweeps across and back in about ten seconds. Containers throw real shadows to wait in.
- It stops on you, and you have a second to step out before it follows. Three seconds lit and guards nearby come running.
- Put something tall between you and the lamp. It searches where it lost you, then goes back to sweeping.
- Lu can slow it and draw it a new path, so the others cross where it used to go. Nobody notices.

**A camera, four ways past**
- Lu zaps it: quiet, and dead for good. A guard comes to check it.
- Anyone shoots it: loud unless silenced. Without a silencer every guard nearby comes to the shot. The one exception is the dwarf guard by Gate 2, who turns to look but holds his post (Jordan, Dec 26).
- Go under it: it can't see its own feet. Slowest, and nobody ever knows.
- Lu freezes it from a junction box: the guardroom sees an empty yard while the others walk through.

**A guard**
- He walks a loop, sees ahead of him and hears you run. Crouched, he only hears you right behind him.
- Takedowns are from behind only. Tap knocks him out, hold kills him. Wren can also shoot him from the containers.
- Nobody finds a body in a dark corner.
- Found knocked out, his friend wakes him and they start looking. Found dead, it is called in at once.

**When a guard sees you** (Jordan's order of events, Dec 29; the details and numbers below are Claude's proposal, going into the security test level first)
1. **Shouts at you.** He stops, faces you and calls out, about a second.
2. **Investigates.** He comes closer for about 2.5 seconds, never right on top of you. Get out of sight now and he only searches where you were. No alarm.
3. **Tells somebody.** With a free guard within 15 m he shouts to him, which is quick, and that guard comes. Alone, he uses the radio, about 2.5 seconds. Knock him out during the call and nobody hears it; hiding doesn't stop it.
4. **Alarm.** Only now. After a shout the guardroom still knows nothing, so no extra guards are on the way unless the guards keep you in sight for 8 more seconds and one of them radios.

- A guard who has been told about you, or saw you a moment ago, skips the first shout.
- The dwarf does all of it from his post. The first guard before Gate 1 still never raises an alarm.

**Calmer guards** (Proposed, Jan 1; saved in the real docks that night for Jordan to play). Playing the docks on Jan 1, Jordan was seen by one guard and "all of them came after me". The play log shows why: the loud shot that killed him, and his body, called everybody within about a second. Jordan asked for much smaller distances, a longer wait before the radio, and only some guards hearing it. The rules and numbers below are Claude's, for the real docks, and replace the ones above there:

| | Until now | Calmer |
|---|---|---|
| Sure of you | after 2.5 s, at once within 3 m | after 4 s, 1.5 s within 3 m |
| Shout | every guard within 15 m | the nearest within 10 m |
| Radio | 2.5 s, one guard within 60 m | 5 s, one guard within 40 m |
| Still sees you after a shout | radios after 8 s | radios after 12 s |
| Loud shot | every guard within 25 m | the nearest within 18 m |
| Dead man | seen from 16 m, everybody knows at once | seen from 10 m; the finder walks over and radios, and one comes. Stop him first and nobody hears |
| Camera | a guard at once, every time | after 3 s in its picture, one guard in 20 s |
| Sent after you | no limit | two at once in each half of the yard. One who sees you himself still joins |
| The two extra guards | the first time you're seen again, or a body | the second time you're seen again in the low alert |

How far guards and cameras see, the 45 second clock and damage stay as they are. Package: `docks-stealth/CalmerGuards.zip`, one switch (`Calmer`) on each guard and caller. The first easy guard and the two at Gate 1 are left as they were. In one short Play, Guard Shot was shot before his radio call was through: nobody heard of it in the 30 seconds after, and one guard came, called by another who saw Gabe himself. Not tried yet: slipping away from one guard, and stopping a guard on his way to a body.

Being spotted is trouble you can get out of. It never restarts the mission. What the alarm brings is a separate proposal: [[Demo plan: More guards on the alarm (Dec 24)]].

**Your last known spot.** Jordan's call on Dec 29: a shadow of you stays where a guard or a camera last saw you, once it was passed on. A searchlight alone leaves none. The rest here is a proposal. The figure is dark and see-through with a pale edge, standing as you stood. It shows the moment they lose you, moves if they see you again, and fades when the last of them gives up. A guard who only went to look leaves none, because he told nobody. It is the same spot the guards walk to, so it also shows where not to go back to. First in the security test level.

## Learning it

On Dec 24 Jordan approved the level review's fixes for the docks ("Approved fixes to both"). One was that too much is new at once. Jordan chose the first lesson below the same day. The other two points are proposals.

- **A first lesson before Gate 1.** On the walk in, one guard leaves the Pac post with a torch and checks the truck lot. The crew hide between the parked trucks, then let him pass or knock him out. If he sees them, he only comes to look. No alarm.
- **Then one new thing at a time:** the spotlight in the first yard (the patrol there is already familiar), cameras and Lu's hack at his gate, then swapping to Wren for the shot.
- **The truck cab fight starts gently for a quiet player.** The first few soldiers are surprised and hit the cab, Wren's first shot is free, and the rest come once those are down. A loud player meets the whole line at once. Same place and ending for both.

## What works today

From the Dec 23 read-out of Tony's Blueprints and notes. These work in Tony's test maps, not yet in the docks.

- **Works:** guards that see, hear, investigate, give up and fight from cover; knocking a guard out from behind, or ordering the crew to; Lu opening locks and terminals on a timer; swapping between all three.
- **Grey tests, playable:** the searchlight, cameras you can zap or shoot, patrol loops, holding to kill, found bodies and dark places. They are our own stand-ins in small test levels: see [[Docks stealth test build]].
- **Agreed, not in Tony's systems:** a searchlight that detects you, holding to kill, found bodies, guards calling it in, gunshots alerting guards, silencers.
- **New to the game:** cameras that detect, riding cameras, zapping, phones, tone matching, bodies hidden by the dark.

## What this would need from Tony

- Lu's hack to survive swapping away from him. Today a swap cancels it.
- A way for a light or camera to send a nearby guard to look.
- Found bodies, hold to kill, and guards that hear gunshots.
- Patrol loops for guards who aren't in a chart.
