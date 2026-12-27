'use strict';
/* ---------- STORY: The Last Whistle. Scenes added around the main line ---------- */
Object.assign(TALE, {
n01: `
@music night
@set porch
@cast walt 1.6 2.6 200 stand
@prop walt box
@cam wide
* Cinder Street. Her mother's house. Nobody had lived in it for six years.
walt: Well. Here we are.
@wait .9
@prop walt
@cast walt -.4 -1.6 0 sitS
* He sat down for a minute. That was at eight. At ten, somebody came up the walk.
@cast nell 6 2.8 -110 stand
@prop nell box
@move nell 2.4 1 2.4 walk walt
nell: I'm not stopping. It's a casserole. Don't tell anybody I can cook, they'll want it on the menu.
walt(=sit): You must be Nell.
nell: You're sitting in the dark, {first}.
walt: The bulb's out.
nell: It's not out. It's unscrewed. June's mother did that in 1979, so the paperboy would quit waking the dog.
walt: They had a dog?
nell: No.
@wait .8
nell: Reach up and give it a turn. Go on.
@sfx ok
@wait .9
* It came on. First try.
nell: There. Now people know somebody's home.
@wait .7
walt: I won't be here long, Nell.
nell(shrug): That's what the paperboy said. He's the mayor now.
@walk nell 9 4 2.4
@wait 1.6
@fade out 1`,
n02: `
@music sad
@set diner
@cast nell 1.5 -2.7 -90 sitS
@prop nell paper
@cast walt 5.8 1.6 -120 stand
@cam wide
* Eleven at night. The sign said closed. The light was on.
walt: I saw the light.
nell: I'm doing sums. Sit down, you're making the place look busy.
@prop nell
@cast walt -1.5 -2.7 90 sit
walt: How bad is it?
nell: We make payroll through November, if nobody orders the steak.
walt: And December?
nell: In December I sell the jukebox.
walt: Your father's jukebox.
nell: He won this team in a card game, {first}. Thirty-one dollars and a truck. And he only ever asked me for one thing. He said, "Nellie, don't let it be a Tuesday."
walt: What does that mean?
nell: I asked him. He said everything that ever closed in this town closed on a Tuesday. The mill. The school. The shoe place. You get up, and it's a Tuesday, and it's gone. Don't let it be a Tuesday.
@wait 1.2
* Crown City had given him a watch, for twenty years of service. He'd never liked it. It told him what the moon was doing.
walt: What would somebody give you for this?
nell: Put that away.
walt: It's got the moon on it. I've got a window.
@wait 1
nell(=cry): ...You old goat.
> It's from the people who fired me. | +heart | nell(=sit): Then I'm going to enjoy spending it.
> Call it pie money. | +heart | nell(=sit): You'd have to eat until Easter.//walt: I've got nowhere to be.
* The jukebox stayed. It only had four songs that worked. One of them was June's.
@wait .8
@fade out 1.2`,
n03: `
@music night
@set tunnel rich
@cast vance 1.3 .2 -80 stand
@cast walt -1.6 1 70 stand
@cam wide
* An hour before kickoff. Julian Vance had come down the wrong tunnel on purpose.
vance: Coach. They told us not to talk to you.
walt: Then you'd better do it fast.
vance: I called you. The day they did it. I called four times, and I hung up every time before it rang.
walt: That's all right, Julian. I wouldn't have known what to say either.
vance: They threw your chair out. The one in the film room with the bad leg. It's all glass in there now. There's a man who just does the temperature.
walt: What is it?
vance: What's what?
walt: The temperature.
vance: Sixty-eight. It's always sixty-eight.
@wait .8
vance: You used to eat with us. I never knew that was a thing you were doing. I thought you were just hungry.
walt: I was mostly hungry.
> Is anybody eating with you now? | +vance,+vance | vance(down): They bring it up on a tray.
> Throw it well today, son. Not too well. | +vance | vance: Yes, sir. I'm going to throw it pretty well, though.
@sfx crowd
vance: That kid of yours. Banks. He's got a better arm than me. Does he know?
walt: Not yet.
vance: Don't tell him till Monday.
@fade out .9`,
n04: `
@music warm
@set diner
@cast nell 4.6 .8 -110 stand
@cast freight -1.5 -2.7 90 sitS
@cast mina 1.5 -2.7 -90 sit
@cast micah -4.6 1 110 stand
@cast malik -5.6 .2 100 stand
@cast gus 3 -.4 -130 stand
@cast walt -3 2 140 stand
@cam wide
* Christmas Eve. A lot of people who'd said they were going home weren't.
nell: Kitchen's open, and nobody's paying. If anybody thanks me, they're washing up.
mina: What are those?
* There was a clothesline over the pie case. It had socks on it. Fifty-three tube socks, each with a strip of tape and a name.
gus: They're clean. Mostly.
micah: Mine says Malik.
malik: Mine says Malik too.
gus(shrug): I ran out of ways to tell.
@wait .6
@music sad
@cam close freight
freight: What's this one?
gus: That's yours.
freight: What do I do with it?
@wait 1
nell(=down): You look in it, honey.
@wait 1.2
* There was an orange, a new pair of laces and a candy cane. At the bottom there was a piece of tape. It said, "Monday, 6 a.m. Don't be late."
@wait .8
freight(=sitS): It's got a Monday in it.
gus: What did you want in it?
@wait 1
freight: No. That's... that's the right one.
@wait 1.2
@cam wide
@photo Fifty-three socks
* One sock was still on the line when they locked up. {first} took it to the hospital on the way home. It had ten candy canes in it. One for each finger.
@fx +freight,+gus,+heart
@fade out 1.4`,
n05: `
@music sad
@set suite
@cast flash 1.2 -2.6 -30 stand civ
@prop flash cup
@cast vance 5 1 -100 stand
@cam wide
* Crown City. A Tuesday. Flash had three touchdowns on Sunday and a table set for twelve.
vance: You eat fast.
flash: There's nobody to wait for.
@prop flash
@anim flash phone
@move vance 3 -1.2 2 walk flash
vance: Is that the old place? On your phone?
flash: Some man in a grocery store, crying on our kicker.
vance: You said "our."
flash: Huh?
vance: "Our kicker."
@wait .9
flash: Slip of the tongue, man.
vance: What was it like there?
flash(shrug): It was a dump. There weren't enough towels. You'd get one, and it'd have somebody else's name on it.
vance: You're smiling.
flash: It's a funny towel.
@wait 1
@walk vance 9 3 2.2
@wait 1.4
@cam close flash
* He typed, "Tell Mr. Gus hey." He deleted it.
* He typed, "You guys eat yet?" He looked at that one for a long time.
@wait 1.2
@anim flash down
* He didn't send it.
@fade out 1.4`,
n06: `
@music warm
@field str TWN day low
@crowd .5
@cast nell .6 -20.6 -20 hips
@cast rosa -1.8 -20.8 60 fold
@cast walt -3.4 -21 60 stand
@cast biscuit 2.6 -21 -40 stand
@cast maggie 4.6 -21.4 -50 stand
@cast josie -5 -21.4 60 stand
@prop josie book
@cast freight 6.4 -22 -60 stand
@cam wide
* Thanksgiving. Every year, the Strays play the town. Every year, the town cheats.
nell: Rules! Nobody tackles my cook. If the siren goes, the fire department leaves, and we play nine.
rosa: That's not a rule.
nell: It's my field.
maggie: I'm at safety. Dad, if you throw it at me, I'm changing your prescription.
josie: I'm keeping stats for both sides. I checked with myself, and there's no conflict of interest.
@cam close biscuit
biscuit: My doctor's right there, in the green hat. She says I can hike it. One hike. Then I have to go and sit down and be proud.
walt: You ready?
biscuit(=clap): Sir, I've been ready since the ambulance.
@sfx whistle
@fade out .8`,
n07: `
@music warm
@field str TWN dusk low
@crowd .6
@cast biscuit 1 -21 -60 stand
@cast walt -1 -20.8 60 stand
@cast nell 4 -21.6 -50 stand
@prop nell paper
@cast josie -4 -21.6 50 stand
@prop josie book
@cam wide
@if w_gt
* The Strays won by a touchdown. Nell was keeping score, so the town won by thirty.
@else
* The town won by one. Nell was keeping score, so the town won by thirty.
@end
josie: That is not what happened.
nell: It's what's in the ledger, sweetheart.
@cam two biscuit walt
biscuit: Did you see it?
walt: I saw it.
biscuit: It was a good hike.
walt: Barnaby, it was the best one I ever saw.
@wait 1
biscuit: I thought I'd be sad, after. I'm just hungry.
@photo One good hike
@fx +biscuit,+heart
@fade out 1.2`,
n08: `
@music sad
@set tunnel rich
@cast walt -.2 1 20 stand
@anim walt phone
@cam wide
* He called after. Like he always did.
@sfx phone
@wait 1.4
walt(=phone): June? We got it. {du} to {dt}. You'd have hated it, it was...
@wait 1
walt(=phone): Mags? Put your mother on, honey.
@wait 2.4
@anim walt down
@wait 2
* He doesn't remember sitting down.
@fade out 1.8
@field DEN SOV snow empty
@crowd 0
@cast june 1.2 -20.6 -60 stand
@prop june book
@cast walt -1.4 -20.4 60 stand
@cam wide
* In the dream, everybody has gone home. There is only one person left.
june: {du} to {dt}. You ran it on first down again.
walt: I should have been there.
june: You should have thrown it.
walt: June.
@wait 1.4
june: I wasn't by myself, {first}. You know that now. So you can quit asking me.
walt: I didn't ask you anything.
june: You've been asking for five years. You do it with your shoulders.
@wait 1.4
walt(down): What do I do?
@wait .8
june: Well, it's snowing. You've got steps.
@wait 1.2
@letter January 14|Denver {dt}, us {du}.//Mags did my hair. Good soup.//He will be in such a nice mood.//I am not one bit sorry about any of it.|No heart here. She put a whole page of them on the back.
@wait .6
june: Go home. Somebody's going to want pancakes.
@wait 1.4
@fade out 2
@set porch snow
@cast walt 1.8 1.6 200 stand
@prop walt mop
@cam wide
@music warm
* He woke up at five. It had stopped snowing. He did the steps. Then he did the neighbor's.
@fx +heart
@fade out 1.4`,
n09: `
@music warm
@set lot day
@cast denise -1 .6 70 stand
@prop denise bag
@cast gus 1.6 .8 -70 stand
@cam wide
* Sunday morning. Four hours early. For once, it wasn't raining yet.
gus: Gate opens at eleven, ma'am.
denise: I know. I wanted to be sure it was here.
gus: It's been here since 1921.
denise: My son's the quarterback. I brought sandwiches. How many of you are there?
gus: Fifty-three.
denise: I made sixty.
@wait .7
gus: You'd better come in.
@cast walt 5 2 -110 stand
@move walt 3 1.4 2.4 walk denise
walt: Mrs. Banks. I'm {first} {last}.
denise: You're the one who's going to wave.
walt: Yes, ma'am.
@cam two denise walt
@music sad
denise: I work nights at the warehouse. He'd be out there throwing at my garage door, and I'd be trying to sleep. Thump. Thump. I used to lie there and count them. That's how I knew he was all right.
@wait .8
denise: If it ever stopped, I'd get up and look.
@wait 1.2
denise: You'll look, won't you? If it stops?
@wait 1
walt: Yes, ma'am. I'll look.
@wait 1
@fade out 1.2`,
n10: `
@music tense
@set road
@cast walt -1.6 1.4 80 stand
@cast rosa .4 2 -100 fold
@cast freight 2.2 1.2 -80 stand
@cast kip 4.6 2.4 -120 stand
@cam wide
* Eleven at night, sixty miles from Minneapolis. The plane was four hundred dollars a seat. The bus was the bus.
rosa: He says there's four feet of it up ahead. He says maybe by morning. Maybe.
walt: Kickoff's at noon.
freight: We could push it.
rosa: We could push a BUS?
freight(shrug): I've pushed worse.
@wait .5
kip: Hey, is that an eleven-foot blade?
rosa: Is what a what?
@music warm
@move kip 5.6 -1 3 walk 150
kip: Oh, man. Oh, MAN. Coach. That's a county plow. That's the big one. I can drive that!
rosa: Of course he can.
kip: The driver left a note. "Gone for help. Keys in visor." They're always in the visor!
walt: Kip. That's a whole hill.
@cam close kip
kip: You don't look at the whole hill, Coach.
@sfx bighit
@qte plow Steer the plow!
@if qte
* He cleared eleven miles in two hours. He honked at every mailbox. It was the best anybody had ever seen him do anything.
@fx +kip,+kip,+heart
@else
* He hit two mailboxes and a sign that said SLOW. But the bus got through. He left a note on each mailbox with his phone number.
@fx +kip,+heart
@end
@cam wide
@photo Kip and the big one
rosa: I'm going to say something. If anybody repeats it, they're running until spring.
@wait .6
rosa: I think we might be all right.
@fade out 1`,
n11: `
@music warm
@set yard
@cast josie -.6 .8 30 stand
@prop josie book
@cast walt -3.4 1.8 80 stand
@cast rosa 3.4 1.4 -90 hips
@cast gus 5 .4 -80 stand
@prop gus mop
@pet .9 .2 -30
@cam wide
josie: There. I told you.
walt: What is that?
josie: That's Punt.
walt: Josephine. That's a dog.
josie: I wrote him in the book two Christmases ago. You said we didn't have one.
gus: He's been sleeping in the equipment shed. He didn't have a collar. So I gave him a number.
walt: What number?
gus: Fifty-four. He's not on the roster. He's just here.
rosa: No. Absolutely not. This is a professional football team.
@pet 2.7 1.7 60 sit
@wait .8
@cam free -.4 1.5 5.4 3 1.5 1.4 40
* The dog sat down on her foot.
@wait 1.4
rosa: ...He can stay until Friday.
@cam free .2 1.7 6.6 2 1.5 1.3 44
@photo Punt, number 54
* He stayed.
@fx +josie,+heart
@fade out 1`,
n12: `
@music sad
@set porch
@cast kid -2.6 -1.4 0 sitS
@cast freight 6 2.6 -110 walk civ
@prop freight bag
@cam wide
* Saturday. Nine in the morning. He had four stitches and a bag of biscuits.
@move freight .8 1 2.2 walk kid
freight: Hey. You've got your shoes on.
kid(=sitS): ...
@prop freight
@cast freight -.4 -1.6 0 sit civ
freight: I know I'm early.
@wait 1
freight: There was a guy at work this week. He said some stuff about houses.
@wait 1.2
freight: I used to do this thing. I'd get to a new place, and I'd be real bad, real fast. So they'd get it over with. You ever do that?
kid(=sitS): ...
@wait 1
freight: Yeah.
@wait 1
freight: It doesn't work on me. I just want you to know. You could burn the place down, and I'd be standing there asking if you ate.
@wait 1.6
freight(=stand): Okay. I'm going to go get a coffee, and then I'm coming back. Ten minutes.
@wait .9
@cam close kid
kid(=sit): You said that last week.
@wait 1.4
freight: ...I did.
kid: You came back.
freight: Yeah.
@wait 1.2
kid: Can I come? To get the coffee?
@wait 1.4
@cam close freight
freight(=down): Yeah, man. Yeah. Get your coat.
@fx +freight,+freight,+heart
@fade out 1.6`,
n13: `
@music sad
@set yard dusk
@cast walt -1.2 1.4 60 stand
@prop walt whistle
@pet 5.6 -.4 90 lie
@cam wide
* The dog had been lying at the gate since Thursday. At six every night he got up and looked. Then he lay down again.
@cast edie 6.6 3 -110 walk
@move edie 1.2 1.2 1.8 walk walt
edie: You're {first}.
walt: Mrs. Whitfield.
edie: Edie. He said you'd be out here. He said, "He'll be standing out there like a post, Edie. Take him a hat."
@wait 1
edie: I can't stand football. I want you to know that. Fifty years I waited on that man to come in for supper.
walt(down): I'm sorry.
edie: Oh, hush. I knew where he was. You know how many women can say that? I'd look at the clock, and it'd be ten past six, and I'd think, he's counting. And I'd put the potatoes on.
@wait 1.4
edie: What time do you blow it?
walt: Six. About ten past, by the time we get to the end.
edie: Good. Do it loud. I'm only over on Vine Street.
@wait 1.4
@cam two edie walt
edie: Here. It's a dollar. It's in dimes, the old cheat. I bet him you'd make the playoffs.
walt: What's it for?
edie: The next bet. I said you'd win the whole thing.
walt: What did Gus say?
@wait 1.2
edie: He wouldn't take the other side.
@wait 1.6
@fx +heart
@fade out 1.6`,
n14: `
@music tense
@set war
@cast josie 0 .9 180 stand
@prop josie book
@cast flash 2.2 .9 -150 stand
@cast rosa 4 .2 -120 fold
@cast nell -4.2 .4 110 stand
@cast walt -2 .9 150 stand
@cam wide
josie: Exhibit A. Mr. Sterling offered Flash a house not to play on Sunday. In writing.
flash(shrug): It's got a slide.
josie: Exhibit B came in the mail. No name on it. It's from two years ago. It's a bonus for Magnus Thorne, and it says what it's for.
@wait .8
nell: Who'd send us that?
josie: I don't know. It smells like biscuits.
@wait 1
walt: Thorne.
rosa: Send it tonight. Send it right now. They'll have lawyers in that locker room until kickoff.
@cast theo -6 2 110 stand
theo: Can I say something? It was my leg.
@wait 1
@cam close theo
theo: I don't want them to lose because they got a letter. I want them to lose because of us.
rosa: Theo. He'll come after it again.
theo: Maybe. I think I'd still rather know.
@wait .8
@cam wide
> Send it tonight. I've sat in enough hospital rooms. | f:sent | josie: I already have the stamp.//theo(down): Okay, Coach. I get it.//* The league said it took the matter very seriously. It said it would start on Monday. The Sovereigns were up all night with lawyers.
> We play them straight. It goes in the mail on Monday. | f:held,+theo,+theo,+heart,+heart | theo: Thank you.//josie: Certified mail. With tracking.//rosa(shrug): I hate it when you're all noble at once.
@fade out 1`,
n15: `
@music warm
@set motel
@cast walt -2.4 -2.1 40 sit
@cam wide
* The night before. A motel by the airport. It was the only place with fifty-three beds and a waffle machine.
@sfx door
@cast theo 4.6 1.6 -120 stand civ
theo: You up, Coach?
walt: No.
theo: Me neither.
@cast theo 2.3 -2.1 -30 sit civ
@cast flash 1.1 .9 -150 stand civ
@cast mina -4.4 .8 130 stand civ
@prop mina cup
@cast micah 4.2 .4 -120 stand civ
@cast malik 5 1.4 -120 stand civ
@cast freight -.4 1.6 170 stand civ
@cast kip 6 -1.2 -90 stand civ
@cam wide
* By midnight there were nineteen people in a room for two.
mina: I brought soup.
micah: Is it THE soup?
mina: It is not the soup. Nobody gets the soup.
kip: Why's everybody in my room?
walt: This is my room, Kip.
kip: Huh. My key worked.
@sfx door
@cast rosa 3 2.6 -140 hips
rosa: Do you people have ANY idea what time it is?
@wait .9
rosa(shrug): ...Move over.
@wait .7
@music sad
@cam close theo
theo: Coach? What happens if we lose?
@wait 1.2
walt: Monday happens.
flash: That's it?
walt: I've lost it four times. I'll tell you exactly what happens. You wake up. You're sad. Somebody makes eggs.
freight: And everybody's still here?
@wait 1.2
@cam close walt
walt: That's the only part I ever got wrong. All four times, I went home by myself, so I could be sad properly. Don't do that.
@wait 1.4
@cam wide
@photo Nineteen people, room 114
* Nobody went back to their rooms. He counted them at one in the morning. Then he did it again, because it was nice.
@fx +heart,+heart,+theo,+freight
@fade out 1.4`,
n16: `
@music villain
@set suite
@cast sterling -1.4 -2.8 20 firm
@cast guard 2.4 .2 -130 stand
@cam wide
@if sent
* Monday. The league had finished reading its mail.
@else
* Monday. A letter had reached the league office. Certified, with tracking.
@end
sterling: I own this building.
guard: You own nineteen percent, sir. The other eighty-one had a meeting. This morning, at seven.
sterling: My father bought this team with a handshake!
guard: Yes, sir. They're not asking you to shake.
@wait 1
guard: Security has a box for your things.
@wait 1.2
@cam close guard
guard: It's a nice box.
@wait 1
@cast sterling -.6 -1.6 40 carry
@prop sterling box
@music warm
@cam wide
guard: I was on the door the day Coach {last} left. It was raining. He had his hands full, and he held it open for me.
@wait 1
sterling: What is your point?
guard: No point, sir. Mind the step.
@walk sterling 7 3 2.2
@wait 2
@fade out 1.2`,
n17: `
@music warm
@set school
@cast ortega 1.2 .6 -80 stand civ
@prop ortega cup
@cam wide
* September. A Tuesday. School gets out at three. He'd been there since one.
@sfx whistle
@prop ortega
@cast lucia -7 -2 80 walk
@move lucia -.8 .8 3.4 walk ortega
@cam two lucia ortega
lucia: Papa! You're early.
ortega: I wanted a good spot.
lucia: Did you bring it?
ortega: I brought it.
lucia: Can I wear it?
ortega: It's very heavy.
@cam two lucia ortega
lucia: YOU'RE very heavy.
@wait .8
@cam free .6 1.7 6.2 .3 1.7 .6 40
lucia: What do you do now? If you're not a linebacker?
ortega: This.
lucia: What's this?
ortega: I'm in the line. With the other cars.
@wait 1.2
lucia: Is it boring?
@wait 1.4
ortega(=cry): No, mija. It's the best thing I ever did.
@anim lucia hug
@wait 1.4
@cam wide
@photo In the line, with the other cars
* It was a Tuesday. Nothing closed.
@fade out 1.8`,
p01: `
@music hub
@set press
@cast walt 0 -3 0 sit
@cast nell -4 -1.4 40 fold
@cam wide
* The Strays had been good for one whole week. There were eleven reporters. There were nine chairs.
chip: Coach! Are you surprised?
> Every morning. I'm sixty-eight. | +heart | chip: That's my headline! That's the whole headline!
> No. I've watched them practice. | +rosa,+ortega | dana: You heard it here, folks. He's not surprised.
> Ask the players. They did it. | +heart,+theo | dana: We did. They said to ask you.
dana: The Sovereigns say your roster is, quote, "a yard sale."
> You'd be amazed what people throw out. | +heart,+heart | nell(clap): HA!
> I know what they are. They're my team. | +freight,+biscuit | chip: ...I've got something in my eye.
> No comment. | +rosa | dana: Coach, you're smiling.//walt: No comment.
chip: Last one. Can this team win a championship?
@wait .8
walt: We've got practice at six.
chip: That's not an answer.
walt(shrug): It's the only one I've got.
@fade out .9`,
p02: `
@music hub
@set press rich
@cast walt 0 -3 0 sit
@cast dex 3 -2.8 -10 sit
@cam wide
* Media day in Crown City. Four hundred cameras. Somebody had come dressed as a hot dog.
dana: Coach {last}. You were fired in this building. What's it like, being back?
> The carpet's new. | +heart | dex(down): ...They did it the same week.
> It's a nice building. It was never the building. | +dex,+heart | dex: No. It wasn't.
> I parked in my old spot. | +heart | dana: Are you allowed to do that?//walt: I'll find out.
chip: Coach Malloy! He taught you everything. Any advice for him?
@wait .8
dex: Yeah. Don't change.
@wait 1
@cam wide
* The last question came from the back. She was about ten, and somebody's press badge was hanging down to her knees.
@cast lucia -4.4 2.4 150 stand
lucia: Hi. I'm from the third-grade newspaper. What's your favorite part?
@wait 1
@cam close walt
walt: Of the game?
lucia: Of any of it.
> Ten past six. When everybody's in. | +heart,+heart | lucia: How do you spell "everybody's"?//walt: There's an apostrophe. My wife was very strict about it.
> Finding out who they are. | +heart,+theo,+freight | lucia: That's a good one.//walt: You can have it.
> The pie. | +heart | lucia: What kind?//walt: I'm still on peach.
@fade out 1`,
t_nell1: `
@set diner day
@cast nell 1.5 -2.7 -90 sit
@prop nell paper
@cast walt -1.5 -2.7 90 sit
@music warm
nell: We sold some hats. We have, and I want you to sit down for this, four hundred dollars. For whatever we want.
walt: For the whole team?
nell: I could get heat in the locker room. I could get the balls that aren't from 1998. Or I could fix the sign, so it doesn't say "RUST WATE STRA S."
> Heat. They've been cold long enough. | rest,+heart | nell: I'll have it in by Friday. I know a man. He owes me for a wedding.
> New footballs. | xpos:QB:70,xpos:WR:70,xpos:TE:70 | nell: They squeak. Did you know new ones squeak?
> Fix the sign. | +heart,+heart,+nell | nell(down): ...My father painted that sign.//walt: Then he'd want the Y back.`,
t_biscuit3: `
@set gym
@cast biscuit 1.4 .4 -60 down
@cast walt -1.6 1 70 stand
@music sad
biscuit: Coach, I have to tell a boy he didn't make it. I've been out here since four. I made him a cake.
walt: What does it say on it?
biscuit: It says "Sorry."
@wait .8
walt: I've done it six hundred times. There's no good way.
biscuit: What do you say to them?
> Tell him the truth, then ask where he's sleeping. | +biscuit,+biscuit,+heart | biscuit(=stand): He could work in the kitchen. Miss Nell needs a dishwasher. He'd be right across the street.//walt: See? You're better at it than me already.
> Tell him it isn't the last door. | +biscuit | biscuit: No, sir. There's one across the street. It's got pie in it.`,
t_kip2: `
@set yard
@cast kip 1.4 .4 -50 stand
@prop kip paper
@cast walt -1.6 1.2 70 stand
@music warm
kip: I wrote a playbook, Coach. It's on napkins.
walt: How many plays?
kip: Forty. They're all to that guy at six yards. But the guy's always a different guy! So they never know who's going to be That Guy!
walt: ...Kip, this is called an offense.
kip: Oh! Okay. Cool. I thought I made it up.
> We're putting in three of these. | +kip,+kip,xpos:WR:60 | kip: Which three?//walt: The ones without gravy on them.
> Teach the rookies. | +kip,xpos:TE:80,xpos:RB:50 | kip: Teach them? Like, on purpose?`,
t_twins3: `
@set lounge
@cast micah 1.5 1.2 -80 stand
@cast malik .5 .4 -50 stand
@cast walt -1.6 1.8 70 stand
@music hub
micah: A team called. For next year. It's a lot of money.
malik: They want one of us.
walt: Which one?
micah: They said, "Whichever."
@wait 1
malik: So we thought about it.
micah: For about one second.
malik: We said they could have either one of us, as long as it was both.
> What did they say to that? | +micah,+malik | malik: They hung up.//micah: And then they called back.
> Your mother would be proud. | +micah,+malik,+heart | micah: She can't tell us apart either, Coach.`,
t_freight4: `
@set locker
@cast freight 1.2 .2 -30 sit
@prop freight paper
@cast walt -1.4 1.2 70 stand
@music sad
freight: You ever fill out a form, Coach? A long one?
walt: What kind?
freight: They want to know if my home is stable. I didn't know what to put. It's an apartment over a hardware store.
@wait .8
walt: Marcus. Is this about Eli?
freight(=sitS): There's a line that says, "How long do you intend to provide care?" There's this little tiny box. It's like, that big.
@wait 1.2
> Write small. | +freight,+freight,+heart | freight: What do I write?//walt: "Until I'm tired."//freight: ...You never got tired.//walt: No. It's a trick.
> I'll be your reference. | +freight,+freight | freight: You can't just put, "He's a good kid."//walt: Watch me.`,
t_mina3: `
@set diner
@cast mina -1.5 -2.7 90 sit
@cast walt 1.5 -2.7 -90 sit
@music warm
@if w_g15
mina: I've got a problem. I used my mother's soup. That was the best one. There's nothing left.
@else
mina: I've still got my mother's. But I tried to use it once and got scared. What if I get scared again?
@end
walt: I made something. Don't get excited. It's from a can, and I put crackers in it.
@wait .8
mina: You made me soup?
walt: I burned the first can.
@wait 1
> It's not very good. | +mina,+mina,+heart | mina(=cry): It's terrible. It's perfect. I could make a kick from the parking lot with this.
> Think about whatever you want out there. | +mina,xp:mina:120 | mina: I'll be thinking about how you burned soup.`,
t_rosa5: `
@set gm
@cast rosa 1.4 1 -70 stand
@cast walt -1.4 1.2 70 stand
@music hub
rosa: My father's coming on Sunday. He's driving. Fourteen hours, in the truck.
walt: Has he ever seen you coach?
rosa: He's never seen me do anything. He called and said, "What time does it start?" I said six thirty. He said, "I'll be there at noon."
@wait 1
rosa(down): I didn't know what to do. So I yelled at him about the traffic.
> Save him the seat next to Denise Banks. | +rosa,+rosa | rosa: Does she know football?//walt: No. She knows how to wave.
> He's going to be so proud he won't be able to talk. | +rosa,+heart | rosa: He can't talk now. It's where I get it.`
});
/* ---- extra lines dropped into scenes that already exist ---- */
{
  const ph = (id, at, line) => { if (!TALE[id].includes(at)) return console.warn('story anchor', id); TALE[id] = TALE[id].replace(at, line + '\n' + at); };
  ph('c14', '@sfx whistle\ngus(blow)', '@photo One thousand, one hundred and six days'); ph('c17', '@cam two walt rook', '@photo Coach Cole and his whistle'); ph('c24', '* The singing had gotten better.', '@photo That guy'); ph('c27', '@sfx whistle\ngus(blow)', '@photo Fifty-three'); ph('c33', '@music sad\n@cast gus', '@photo Soup'); ph('c38', 'nell: I said I could pay you in pie!', '@photo The apple'); ph('c43', '@cam close ortega', '@photo Champions'); ph('c45', 'nell: And {first} {last}.', '@photo The rings'); ph('c47', '@cam free 0 3 11', '@photo Home');
}
/* ---- where the new scenes go. Old saves are moved to the same spot in the longer story ---- */
const OLDN = NODES.slice(), XTRA = { p: 1 };
{
  const put = (after, ...l) => { let i = NODES.findIndex(n => n.id === after); for (const [k, id, o] of l) NODES.splice(++i, 0, { ch: NODES[i - 1].ch, k, id, nw: 1, ...o }); };
  put('c04', ['cine', 'n01', { t: 'Porch light' }]); put('c09', ['cine', 'n02', { t: "Don't let it be a Tuesday" }]); put('w3', ['cine', 'n03', { t: 'Sixty-eight degrees' }]); put('c12', ['cine', 'n04', { t: 'Fifty-three socks' }]); put('g6', ['cine', 'p01', { t: 'Eleven reporters, nine chairs' }]);
  put('c19', ['cine', 'n05', { t: 'You guys eat yet?' }], ['cine', 'n06', { t: 'Thanksgiving rules' }], ['game', 'gt', { opp: 'TWN', home: 1, wx: 'dusk', str: 52, post: 1, nh: 1, t: 'The Thanksgiving game', d: 'The Strays against the town. The fire department has a very good pass rush. Next touchdown wins.', mo: mo('The Thanksgiving game', 'Tied, two minutes left. Next touchdown wins.', 4, 120, [36, 36], 0, 42, 1, 10), g: [['Score before the pie gets cold', m => m.win]] }], ['cine', 'n07', { t: 'One good hike' }]);
  put('c20', ['game', 'gd', { me: 'sov', opp: 'DEN', home: 0, wx: 'snow', str: 78, t: 'Denver', d: 'Five years ago. You are up by ten, with a minute left. You cannot lose this one. That is the worst thing about it.', mo: mo('Denver', 'Up 10, one minute left', 4, 60, [17, 27], 1, 48, 1, 10), g: [['Let it end', () => true]] }], ['cine', 'n08', { t: 'You do it with your shoulders' }]);
  put('w7', ['cine', 'n09', { t: 'Sixty sandwiches' }]); put('w8', ['cine', 'n10', { t: 'The big one' }]); put('c29', ['cine', 'n11', { t: 'Number fifty-four' }]); put('c32', ['cine', 'n12', { t: 'Ten minutes' }]); put('c36', ['cine', 'n13', { t: 'A dollar in dimes' }]); put('c40', ['cine', 'n14', { t: 'Exhibit B' }], ['cine', 'p02', { t: 'Media day' }]); put('w14', ['cine', 'n15', { t: 'Room 114' }]); put('c44', ['cine', 'n16', { t: "It's a nice box" }]); put('c45', ['cine', 'n17', { t: 'In the line' }]);
  const wk = (id, dy, ...t) => { const n = NODES.find(x => x.id === id); n.talk.push(...t); if (dy) n.dy = dy; }; wk('w5', 4, 'nell1'); wk('w9', 4, 'biscuit3'); wk('w10', 4, 'kip2'); wk('w12', 4, 'twins3'); wk('w13', 3, 'freight4'); wk('w14', 5, 'mina3', 'rosa5');
}
Object.assign(TEASE, { nell1: 'She has four hundred dollars. She wants a witness.', biscuit3: 'He has been in the kitchen since four.', kip2: 'He has a stack of napkins.', twins3: 'A team called about one of them.', freight4: 'He is filling out a form.', mina3: 'She has a soup problem.', rosa5: 'Her father is on the road.' });
/* ---- texts on the coach's phone. [who, message, [your reply, their answer, effect], ...] ---- */
const TEXTS = {
  w1: [['nell', 'This is Nell. Is this how you do it. I am in the kitchen', ['Yes, Nell.', 'I KNOW I am in the kitchen'], ['Who is this?', 'You are off pie for a week']], ['josie', 'I got your number from Mom\'s phone. You are in there as "Dad (coach)". Is there another one', ['Just the one.', 'I will tell her to fix it', '+josie'], ['She has my number?', 'Since always', '+josie,+maggie']]],
  w2: [['mina', 'coach is chili a soup', ['Yes.', 'interesting. that opens up the forties', '+mina'], ['No.', 'you sound like my mother']], ['ortega', 'Lucia drew you. You have no neck.', ['Tell her it is accurate.', 'She says thank you. She says you also have no ears.', '+ortega'], ['Can I have it?', 'It is already on the fridge. She will make another.', '+ortega,+heart']]],
  w3: [['biscuit', 'Sir this is Barnaby. I made a dozen for Mr. Thorne. Do I put his name on it', ['Yes. Spell it right.', 'I put a football on it too', '+biscuit'], ['Keep one for yourself.', 'I ate one already sir. Quality control', '+biscuit']], ['gus', 'THIS PHONE WAS IN THE LOST AND FOUND. WHO IS THIS', ['It is me, Gus.', 'WHO', '+gus'], ['Whose phone is it?', 'THAT IS WHAT I AM ASKING', '+gus']]],
  w4: [['theo', 'coach are you awake', ['Yes.', 'me too', '+theo'], ['No.', 'ok. me neither', '+theo']], ['maggie', 'Your coat is at my house. It smells like a locker room.', ['I can come and get it.', 'It is fine where it is. Come Sunday.', '+maggie'], ['Keep it. It is a good coat.', 'It is a TERRIBLE coat, Dad.', '+maggie']]],
  w5: [['biscuit', 'I have been a coach for nine days and I have cried on six of them', ['That is about right.', 'Good. I was worried I was behind', '+biscuit'], ['Happy crying?', 'Four happy two flour related', '+biscuit']], ['rosa', 'Tell Biscuit he cannot name the drills after breads.', ['What are they called?', 'Rye. Sourdough. The other one is just called Steve.', '+rosa'], ['I like Sourdough.', 'You would.', '+biscuit']]],
  w6: [['nell', 'Someone from CALIFORNIA bought a hat', ['What size?', 'I did not ask I just screamed', '+heart'], ['Raise the price.', 'I already did. I told him it was a dollar more on account of the distance', '+heart']], ['josie', 'I need a permission slip signed. It is for a museum. Mom is asleep and she worked a double', ['Bring it over.', 'I am on your porch', '+josie,+josie'], ['Let her sleep. I will sign it.', 'You have to write "grandparent". There is a box for it', '+josie,+maggie']]],
  w7: [['theo', 'she bought a hat coach. my mom. it has my number on it. she wore it to work', ['As she should.', 'she works in a freezer section. she says it is also warm', '+theo'], ['Get me one.', 'she already got you one', '+theo,+heart']], ['freight', 'whats a good thing to say to a kid who doesnt talk', ['Nothing. Just stay.', 'ok. thats kind of my whole thing', '+freight'], ['When you are coming back.', 'huh. yeah. thats the one', '+freight,+freight']]],
  w8: [['theo', 'the nurse says im not allowed to throw a ball in here. i was throwing a sock', ['Did you hit anything?', 'a nurse. she said it was a good throw', '+theo'], ['Listen to the nurse.', 'its maggie', '+theo,+maggie']], ['kip', 'Coach quick question. When they say hut do I go on that one', ['Yes. That one.', 'Awesome. Thanks. Big if true', '+kip'], ['Kip, you have been here two years.', 'And I have learned SO much', '+kip']]],
  w9: [['flash', 'you guys eat yet?', ['Not yet. Come over.', 'already in the parking lot', '+flash,+flash,+heart'], ['There is a plate with your name on it.', 'is it my name or is it somebody elses name like the towels', '+flash,+heart']], ['gus', 'FOUND THE OWNER OF THIS PHONE. IT WAS ME', ['Good work.', 'BUTTON IS STUCK. NOT YELLING', '+gus'], ['You can keep it, then.', 'I SHOULD HOPE SO', '+gus']]],
  w10: [['rosa', 'The dog ate my game plan.', ['The whole thing?', 'He left the blitzes. He has good judgment.', '+rosa'], ['Is it Friday already?', 'Do not start.', '+rosa,+heart']], ['maggie', 'Jo has a recital on the 14th. It is the same night as film. I am just telling you. I am not asking.', ['I will be there.', 'You do not have to.\nShe is the third tree.', '+maggie,+maggie,+josie'], ['What time?', 'Seven. Dad. Really?', '+maggie,+josie']]],
  w11: [['josie', 'Is Gus going to be ok', ['I do not know, Jo.', 'Thank you for not saying yes', '+josie'], ['He asked about you.', 'I am bringing the big calculator', '+josie,+gus']], ['ortega', 'The boys want to know who is doing the count tonight.', ['Freight has the key.', 'He is already at the gate. He has been there an hour.', '+freight,+ortega'], ['I will.', 'We will wait for you, Coach.', '+heart']]],
  w12: [['kip', 'I set the phone in the shed to auto reply so nobody would be sad if they text it. I hope thats ok', ['What does it say?', 'EVERYBODYS IN', '+kip,+heart'], ['That is kind, Kip.', 'Its just what he would say. In caps', '+kip,+heart']], ['flash', 'coach my sister is a DENTIST. like officially. she sent a photo of the diploma and also my teeth', ['Congratulate her for me.', 'she says you grind yours', '+flash'], ['You did that, Dashawn.', 'nah. i just caught some balls', '+flash,+flash']]],
  w13: [['maggie', 'I found your flannel. The one you were married in. Why were you married in flannel', ['It was cold.', 'It was JUNE, Dad.', '+maggie'], ['Your mother picked it.', 'Of course she did. I am keeping it out for you.', '+maggie']], ['mina', 'coach what is the most serious soup', ['French onion.', 'wow. ok. you are ready', '+mina'], ['Ask me Sunday.', 'i will have already used it by sunday', '+mina']]],
  w14: [['dex', 'Good luck, Coach. I mean that.', ['Tie your tie, Dex.', 'Yes, sir.', '+dex'], ['You too, son.', '...', '+dex,+dex']], ['nell', 'If you win this I am giving you the apple. I want it in writing that I said so', ['I am saving this.', 'I have never been so frightened of a pie in my life', '+heart'], ['I like the peach, Nell.', 'I know you do. That is why you get the apple', '+heart']], ['josie', 'Grandma\'s page for tomorrow is blank. I put the date on it. That is all I did', ['Leave room for the score.', 'I left room for everything', '+josie'], ['Bring two pencils.', 'I am bringing NINE', '+josie']]]
};
/* ---- June's notes, from the margins of the scorebook. One turns up in each chapter ---- */
const JUNE = [
  ['September 9, 1979', 'Lost 31 to 3. He called from a pay phone and told me about a bird he saw.//I did not ask about the score. I think that is the trick.', 1],
  ['October 3, 1987', 'Lost by 20. He ran it on first down EVERY TIME.//If he asks, I had a lovely afternoon.', 1],
  ['December 14, 1991', 'Won 24 to 10. Mags lost a tooth in the third quarter. She was so brave.//He does not know about the tooth yet. I am saving it for when he is sad.', 1],
  ['November 2, 1994', 'Won 17 to 16. He did not call.//Pot roast. Mags and I danced to the radio.', 0],
  ['January 8, 1995', 'He got to the last game. He lost it.//He came home and sat in the car for an hour. I took him his coat. I sat in it too.', 1],
  ['August 20, 1999', 'Preseason. A boy on the bench had no socks. {first} gave him his.//I married the right one.', 1],
  ['October 29, 2001', 'Won big. Everybody wanted to shake his hand.//He was looking over their heads the whole time. He was looking for me.', 1],
  ['December 24, 2006', 'No game today. I am writing in this anyway.//He burned the ham. We had cereal. Best one yet.', 1],
  ['September 17, 2012', 'Lost 28 to 27. He says he is getting old.//He says it every September. He is always better by October.', 1],
  ['November 30, 2015', 'There is a new boy, Dexter. He cannot tie a tie.//They were at it in the kitchen for an hour. I heard them laughing.', 1],
  ['October 11, 2018', 'I counted hearts tonight. There are more than I thought.//Not as many as I would like. But more than I thought.', 1],
  ['January 2, 2021', 'Doctor today. I did not write down what she said, because this is a football book.//I bought peppermints. The whole box.', 1]
];
/* ---- the Rustwater Ledger, the morning after ---- */
const PAPER = {
  g1: [['STRAYS WIN. YES, REALLY.', 'Editor checks score twice, then calls his brother'], ['STRAYS LOSE, BUT RUN', 'Team seen moving quickly in both halves']], g2: [['CLEVELAND, WE ARE SORRY', 'We are not sorry'], ['AN HOUR UP THE ROAD, A LONG WAY HOME', 'Bus stopped twice for snacks']], g3: [['ONE YARD', 'Four tries. No, thank you.'], ['SO CLOSE IT HURT', 'Defense gives them everything but the last inch']],
  g4: [['THE MOUSE ROARS', 'Rustwater wins in Crown City. Get well, Biscuit.'], ['GET WELL, BISCUIT', 'The score is on page nine. It does not matter.']], g5: [['1,106 DAYS', 'WE WON. WE WON. WE WON.'], ['1,106 DAYS', '']], g6: [['SOLD OUT', 'Strays win opener. Nell Harrow finds more chairs.'], ['SOLD OUT ANYWAY', 'Strays drop opener. Nobody leaves early.']], g7: [['BALTIMORE, WITHOUT BOONE', 'The kid from the shelves finds a way'], ['ONE SHORT', 'Boone to return next week. The weight room is open.']],
  gt: [['TOWN BEATS STRAYS BY THIRTY', 'Mrs. Harrow kept score'], ['TOWN BEATS STRAYS BY THIRTY', 'Actual margin disputed by local fourth grader']], g8: [['ICE COLD', 'Strays win in Green Bay. Kicker had chowder.'], ['FROZEN OUT', 'Ball reported to weigh forty pounds']], g9: [['THEY BEAT THEM', 'And it is the quietest this town has ever been. Pray for Theo.'], ['PRAY FOR THEO', 'His mother says to thank everyone for the sandwiches']], g10: [['PLAYOFFS', 'First time since 1974. Snowplow driver throws to That Guy.'], ['PLAYOFFS', '']],
  g11: [['KIP DOES IT', 'A backup, a wild card and a very long horn'], ['FOUR HUNDRED AT THE GATE', 'Season ends at three in the morning. Nobody was in bed.']], g12: [['PRIME TIME', 'Nation learns to spell Rustwater'], ['THE WHOLE COUNTRY WATCHED', 'We have had better Thursdays']], g13: [['HE STOOD IN THERE', 'Banks throws with a man in his face. Biscuit weeps.'], ['NEXT TIME', 'Banks stays in the pocket. That is the news.']], g14: [['ONE HOME', 'Boone answers Dugan with his feet'], ['STILL OUR HOUSE', 'Lost the game. Kept their heads.']], g15: [['FIFTY-FOUR YARDS', 'It was soup'], ['OFF THE UPRIGHT', 'Our thoughts are with Gus Whitfield tonight']],
  g16: [['FOR GUS', 'They ran off the field'], ['FOR GUS', '']], g17: [['WE BEAT THE BLIZZARD', 'Two more'], ['', '']], g18: [['THE SUPER BOWL', 'We ran out of big letters'], ['', '']], g19: [['EVERYBODY\'S IN', 'RUSTWATER STRAYS, CHAMPIONS OF THE WORLD'], ['', '']]
};
const DINER = ['Special: meatloaf. Ask about the meatloaf. Do not ask what is in it.', 'Special: tomato soup, by request of the kicker.', 'Lost: one mitten. Found: one mitten. They do not match.', 'The jukebox is working. It only has four songs. You know which four.', 'Biscuit Cole will be signing biscuits from nine to noon.', 'The apple is not for sale. Stop asking.', 'Free coffee for anyone who can fix a scoreboard.', 'Reminder: Tuesdays are half price. Come in on Tuesday.', 'Reward for the return of the letter Y.', 'Chairs wanted. Any kind.'];
/* what happened so far, for anyone coming back after a break */
const RECAP = ['', 'Fired by the richest team in football, {first} takes over the worst one. His wife June was born in Rustwater.', 'The Strays have lost every game anyone can remember. Rex Dugan is picking on Theo, and Freight is waiting to be sent away.', 'The schedule sends {first} back to Crown City, to the team that fired him.', 'Biscuit was hurt protecting Theo. He will never play again. The Strays have not won a home game in 1,106 days.', 'They won one. Then Flash left for Crown City. It is year two, and there is a draft in the laundry room.', 'The Strays are good. Nobody quite knows what to do about it. Maggie is almost ready to talk.', 'Maggie told {first} about the night June died. Now the Sovereigns are coming to Rustwater, and Sterling has a plan.', 'Thorne ended Theo\'s season. The only quarterback left is Kip, who drives a snowplow.', 'Sterling bought the land under Foundry Field. The only way to save it is to win the Super Bowl this year.', 'Flash came home, and Theo is throwing again. Gus is sick, and only {first} knows how bad it is.', 'Gus collapsed while he was counting them in.', 'Gus is gone. The Strays are in the Super Bowl, against the Sovereigns, in the building where it all started.'];
