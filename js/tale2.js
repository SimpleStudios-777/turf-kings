'use strict';
/* ---------- STORY: The Last Whistle. Seasons two and three ---------- */
Object.assign(TALE, {
c17: `
@music train
@set yard
@title Chapter 5|Year Two
@cast freight -6 -2 90 push
@cast micah 5 -3 0 ladder
@cast malik 7 -3 0 ladder
@cast rook 2.6 -4.4 0 hiknee
@cast ortega -2.4 -4 0 squat
@cast rosa 9 .6 -100 hips
@cast walt -.8 2.2 180 fold
@cam orbit 0 -2 13 5 20 -.09 1.6
* August. A hundred and one degrees. They ran until the mill's shadow reached the fence.
rosa: That's not a push-up, that's a nap! Again!
@cast biscuit 8.6 3 -110 stand
@cam wide
@music warm
micah: Biscuit?
biscuit: That's Coach Cole to you. I've got a whistle and everything.
walt: He called me in June. Said he couldn't block anybody, but he could still stand next to them.
biscuit: Doctor says no hitting, no lifting, no roller coasters. She didn't say one thing about yelling. Line up!
@sfx whistle
@cam two walt rook
rook: Coach? I'm {pick1}. You drafted me. I don't know where to stand.
walt: Nobody did, on their first day. Stand next to him.
rook: Who's he?
walt(shrug): That's the point. Go find out.
@fade out .8`,
t_theo3: `
@set yard dusk
@cast theo 1.4 .4 -50 stand
@cast josie -1.2 1 60 stand
@prop josie book
@cast walt -3.8 1.8 80 fold
@music warm
josie: You're sixty-eight percent when you've got a clean pocket. When you hear footsteps, you're thirty-one.
theo: I know.
josie: So I asked Grandma's book. You know who else was thirty-one? Everybody. It says so. She did it for forty years. The good ones got to fifty.
theo: That's it? Fifty?
josie(shrug): It's not a brave thing. It's a math thing. You only have to be scared half as well.
> I should put you on the payroll. | +theo,+josie | josie: I'd need a desk.
> Hear that? Half as well. | +theo,xp:theo:90 | theo(stand): I can do half.`,
t_gus1: `
@set locker
@cast gus 1.2 .8 -60 stand
@prop gus mop
@cast walt -1.4 1 70 stand
@music hub
walt: Fifty years, Gus. You never wanted to go anywhere?
gus: I went to Toledo once.
walt: How was it?
gus(shrug): They already had one of me.
walt: What's in the cabinet?
gus: Shoes. Every fella that ever got cut left in a hurry. I keep the shoes. Some come back for them.
walt: How many?
gus: Four. In fifty years. But it was a good four.
> You're a good man, Gus. | +gus,+heart | gus: I'm a good mop. It's close.
> Let me help you with that bucket. | +gus,+gus | gus: Don't you tell Rosa. She'll want you on Tuesdays.`,
t_twins1: `
@set gym
@cast micah 1.8 .4 -70 stand
@cast malik .6 -.4 -40 stand
@cast walt -1.8 1.2 70 stand
@music warm
micah: Coach, settle something. Who's faster?
walt: You run the same time. To the hundredth.
malik: See, but his feels slower.
micah: We've been roommates since before we were born.
walt: What happens if somebody trades for one of you?
@wait .5
malik: ...We don't joke about that one.
> Then neither will I. You're a pair. | +micah,+malik,+heart | micah: ...Okay.//malik: Okay. Thanks, Coach.
> Race. Now. Loser washes towels. | xp:micah:70,xp:malik:70,+micah | micah: GO!//malik: He said now! You cheated!`,
c18: `
@music tense
@set yard night
@cast freight 3 -1 90 stand
@prop freight bag l
@cast walt -4 2.4 80 stand
@cam wide
* The league suspended Boone for a game. A man in a gas station had said something about Biscuit's neck.
walt: Your truck's running.
freight: I hit a guy, Coach. A regular guy. Not even in pads.
walt: I heard. I also heard you drove him to the hospital.
freight: So do it. Call the lady with the folder.
walt: Marcus.
freight(firm): You KEEP doing that! You keep being nice, and I keep waiting, and it's worse! Just do it! Everybody does it! I'm making it easy!
@wait 1
@music sad
walt: My turn?
freight(down): ...
walt: You're suspended for a game. You're going to pay that man's bill, and you'll shake his hand, and he won't want you to, and you'll do it anyway.
walt: And then on Monday you'll use your key, because the weight room sticks, and nobody else can get it open.
@wait 1.2
freight: That's it?
walt: That's it.
freight: You're not going to...
walt: I don't send people back.
@wait 1
@prop freight
@anim freight cry
@move walt 1.9 -.6 2.2 walk freight
@anim walt hug
@cam two walt freight
@wait 2.4
@sfx whistle
* Gus had been standing at the gate the whole time. He hadn't wanted to interrupt.
@fx +freight,+freight,sus:freight
@fade out 1.2`,
c19: `
@music warm
@set diner day
@title Chapter 6|Cold Road
@cast nell 4.6 .8 -110 stand
@prop nell cup
@cast walt -1.5 -2.7 90 sit
@cast josie 1.5 -2.7 -90 sit
@prop josie book
@cast ortega -4.6 .6 100 stand
@cast mina -6 1.6 90 stand
@cam wide
* The Strays were {rec}. Nell had to buy more chairs.
nell: There's a line out the door, {first}. For FOOTBALL. I had to look it up. I didn't know what a line was.
josie: Your playoff odds are forty-one percent. Last year they were zero. Not a small number. Zero.
mina: A man stopped me in the soup aisle and cried on my coat.
ortega: Lucia's class made a banner. They spelled my name with a K.
walt: Where's the K?
ortega(shrug): We're still looking.
nell(=stand): June would've liked this.
@wait .8
walt: She'd have hated the noise.
nell: She'd have hated the noise and stayed until close.
@fade out .8`,
t_ortega2: `
@set office
@cast walt 0 -3 0 sit
@cast ortega 1.6 1 -165 stand
@music hub
ortega: I got the scan back. There's no cartilage left. The doctor used the word "sculpture."
walt: Ruben. You can stop. Nobody in this building would say a word.
ortega: Lucia would.
walt: What would she say?
ortega: She'd say, "Good, Papa." That's what kills me.
> Two more years. I'll rest you every Wednesday. | +ortega,cd:ortega | ortega: Wednesday is taco day. I accept.
> What do you want when it's over? | +ortega,+ortega | ortega: I want to pick her up from school. Every day. In the line, with the other cars.`,
t_josie2: `
@set porch
@cast josie -2.6 -1.4 0 sit
@cast walt -.4 -1.6 0 sit
@music warm
josie: Grandpa? What was Grandma like when nobody was looking?
walt: Bossy.
josie: Mom says I'm bossy.
walt: You come by it honestly. She used to fix the grammar on restaurant menus. With a pen.
josie(=sit): That's amazing.
walt: We got banned from a pancake house.
> She'd have been crazy about you. | +josie,+josie | josie: I remember her hands. Is that weird?//walt: No. I do too.
> What's my number now? | +josie | josie: Six and a half. You put marshmallows in without being asked.`,
t_rosa3: `
@set locker
@cast rosa 1.4 .8 -70 stand
@cast walt -1.4 1 70 stand
@music hub
rosa: Pittsburgh called. They want me for head coach. An interview.
walt: When?
rosa: Friday.
walt: Take my car. Yours sounds like a lawn mower.
rosa: You're not going to talk me out of it?
> You're ready. You were ready before I got here. | +rosa,+rosa | rosa(=down): ...I hate when you do that.
> I'd be lost without you. Go anyway. | +rosa,+heart | rosa: They wanted a yes by Monday. I said I had a team.//walt: You already went?//rosa(shrug): It was a phone call.`,
c20: `
@music night
@set porch snow
@cast walt -3.8 -1.4 0 sit
@prop walt tin
@cast maggie 5.4 2.6 -110 stand
@cam wide
* December. The first real snow.
maggie: Jo's asleep?
walt: Since nine. She put the dog's name in the scorebook. We don't have a dog.
@move maggie -2.5 -.2 2.2 walk walt
@cast maggie -2.4 -1.4 0 sit
@wait .8
maggie: Is that Mom's tin?
walt: There's one left. She gave it to me before Denver. I never could eat it.
@wait 1
maggie(=sit): I'm ready now. I think.
walt: All right.
@music sad
maggie: It was the third quarter. She was awake. She asked me the score, and I said you were up by ten. She said, "Good. He'll be in a nice mood."
@wait 1
maggie: Her breathing changed. I knew. I'm a nurse, Dad, I know what that is. And I had the phone in my hand.
@wait 1.2
maggie: She said, "Don't you call him. Not until it's over. He'll only drive too fast."
@wait 1.4
maggie(=cry): She made me promise. And you'd have had time. You could've been on a plane, you could've been on the phone. You could've said goodbye. And I didn't call.
walt: Maggie...
maggie: I've been so angry at you for not being there. All this time. And it was me. I'm the one who didn't call.
@wait 1.8
@cam two walt maggie
walt: Did she hurt?
maggie: No. She was watching the game with the sound off. She was holding my hand, and she was keeping score.
@wait 1.4
walt: Then she wasn't by herself.
maggie: No.
walt: You were there. You were the one who was there, Mags. I've been wanting to say thank you for five years, and I didn't know how to say it without making you talk about it.
@anim maggie hug
@anim walt hug
@cast walt -3.5 -.4 90 hug
@cast maggie -2.55 -.4 -90 hug
@cam two walt maggie
@wait 3
* They stayed out until the snow covered the steps. He'd have to shovel in the morning. He didn't mind.
@fx +maggie,+maggie,+maggie,f:talked
@fade out 1.6`,
c21: `
@music villain
@set suite
@title Chapter 7|Rain
@cast sterling -2.4 -3.3 30 stand
@prop sterling cup
@cast dex 2 .8 -140 stand
@cast thorne 5 -.6 -100 fold
@cam wide
sterling: They're winning, Dex. The bake sale is winning. Do you know what people are calling us? "The team that fired {last}."
dex: We'll beat them on Sunday.
sterling: I'm sure. But I don't like maybe. Their whole season is one shy boy with a nice arm. What does he stand on?
dex: Sir?
sterling: What does the boy stand on, when he throws?
@wait 1
dex: His left leg.
sterling(point): You see? You're a wonderful coach. Magnus, there's a bonus in your envelope.
thorne: For what?
sterling: For Sunday. For the left leg.
@wait 1.2
dex: That's not football.
sterling: No. It's business. Would you like to be in business, Dex? Or would you like to be in a box, in the rain?
@cam close dex
dex(down): ...
@wait 1.4
@fade out 1`,
t_theo4: `
@set yard dusk
@cast theo 1.4 .4 -50 stand
@cast walt -1.6 1.2 70 stand
@music warm
theo: My mom's coming Sunday. She got the night off. She's never seen me play. She works Sundays.
walt: Where's she sitting?
theo: I got her the forty. She wanted to know if she could bring a sandwich.
> Tell her to look for me. I'll wave. | +theo,+theo | theo: She'll wave back. She'll wave the whole game, Coach. You don't know what you've started.
> Throw it like it's the garage door. | +theo,xp:theo:90 | theo: Yes, sir. Garage door.`,
t_freight2: `
@set gym
@cast freight 1.4 .2 -60 stand
@cast walt -1.6 1 70 stand
@music hub
freight: I paid that guy's bill. I shook his hand.
walt: How'd it go?
freight: He asked for an autograph. Then he asked me to sign his X-ray.
walt: Did you?
freight(shrug): It was a really good X-ray.
> I'm proud of you, son. | +freight,+freight | freight: ...Nobody's going to make a big thing about you saying that, right?//walt: Not me.
> How's the door? | +freight | freight: Still sticks. I like it, though. You have to know it.`,
t_mina2: `
@set diner
@cast mina -1.5 -2.7 90 sit
@cast walt 1.5 -2.7 -90 sit
@music warm
walt: What's today's?
mina: Tomato. But I'm not eating it, I'm auditioning it.
walt: For what?
mina: For the big one. You said I'd get another kick that matters.
walt: What are the finalists?
mina: Tomato, beef barley, and my mother's. My mother's isn't in the running. I'm saving hers. You only get to use it once.
> You'll know when. | +mina,+mina | mina: That's what worries me. I'll be starving.
> Try it from fifty tomorrow. | +mina,xp:mina:90 | mina: Fifty's a stew, Coach. Pay attention.`,
e_theo: `
@here
@music sad
@crowd .02
@cast theo 0 -20.2 90 lie
@y theo -.14
@cast freight -2 -19.4 110 knee
@cast walt 1.9 -19 -130 knee
@cast thorne 6 -21.4 -80 down helm
@cast ortega -4 -21 90 back2
@sfx whistle
@cam wide
* It was after the throw. Everyone saw it. It was a full second after the throw.
theo: Did he catch it?
walt: He caught it. Lie still.
theo: Coach, my mom's here. Don't let her come down. She'll come down here. She doesn't know you're not supposed to.
@wait .7
freight(firm): THORNE! LOOK AT HIM! You look at him!
@cam close thorne
thorne: ...
@wait 1.4
@cam wide
walt: Marcus. Stay here with me. He needs you here.
@wait .8
@anim freight knee
freight: I'm here. I got you, Shelf Boy. I got you.
* On the visitors' sideline, Dex Malloy took off his headset and held it, like he'd forgotten what it was for.
@fx out:theo:30:Torn knee
@fade out 1.4`,
c22: `
@music sad
@set ward night
@cast theo 1.2 -1.0 0 lieUp civ
@cast walt -1.3 -1.6 80 sitS
@cam wide
theo: Nine months, they said. Maybe ten.
walt: I know.
theo: My mom's getting a coffee. She said you waved.
walt: She waved back. She waved for three hours.
@wait .8
theo(=lieUp): I didn't hear him coming, Coach. That's what's funny. It's the first time all year I wasn't listening.
@wait 1.6
@fade out 1
@set locker
@cast walt 0 .2 0 sitS
@cast gus 5.6 1.6 -90 stand
@prop gus mop
@cam wide
* Two in the morning.
gus: Lights are on.
walt: I'm done, Gus. I put that boy out there. First Biscuit, now him. I keep putting them out there.
@wait .8
@prop gus
@move gus 1.7 .2 2 walk 0
@cast gus 1.7 .2 -20 sit
gus: You never asked me why I count.
walt: You said somebody ought to know if you didn't come home.
gus: I had a boy. Daniel. Nineteen. He played one year here, special teams, slow as a church. January of '99, he drove home after practice in the snow.
@wait 1
gus: Everybody figured he was with somebody else. Nobody noticed till morning. He was four miles from here. He'd been there all night.
@wait 1.6
walt: Gus. I'm so sorry.
gus: He might've been fine, they said. If somebody'd counted.
@wait 1.4
gus: So I count. I can't stop the snow. I can't stop fellas getting hurt. That was never the job. The job is, you don't let them be out there by themselves.
@wait 1
gus: You sat with Biscuit all night. You sat with Theo. That's the job, {first}. You're the first one we ever had who knew it.
@wait 1.4
gus(=stand): Now come on. I can't lock up till you're in.
@fx +gus,+gus,+heart
@fade out 1.6`,
c23: `
@music hub
@set locker
@title Chapter 8|Kip
@cast kip 2.6 -2.6 0 sitS
@y kip -.5
@cast rosa -1.8 1.6 120 fold
@cast walt 0 2.6 180 stand
@cast josie -3.4 2.6 140 stand
@cast freight 5.4 -1 -80 fold
@cam wide
* One game left. Win, and the Strays were in the playoffs for the first time since 1974.
rosa: That's our backup quarterback.
walt: Is he asleep?
josie: He's been here two years. He's thrown four passes. He completed one of them. To a referee.
walt(firm): Sutter!
kip(=stand): Yes! Blue! Forty-two! What are we doing?
walt: You're starting on Sunday.
@wait .8
kip: ...Like, the game?
freight: Like the game, Kip.
kip: Okay. Okay! Cool. I drive a snowplow in the off-season. So I'm good with, like... going forward.
@wait .6
rosa(down): I'm going to go lie down in the road.
walt: Kip. What do you do when the plow gets stuck?
kip: You don't look at the whole hill. You just do the next ten feet.
@wait .6
walt: Rosa, get that boy a helmet.
@fade out .8`,
t_kip1: `
@set yard
@cast kip 1.4 .4 -50 stand
@cast walt -1.6 1.2 70 stand
@music warm
kip: Coach, I should tell you, I know everybody's sad it's me.
walt: Nobody's sad it's you.
kip: Freight hugged me and said, "It's okay."
walt: ...He's working on that.
> You've watched every snap for two years. What do you see? | +kip,+kip | kip: Everybody runs deep because it looks cool. There's always a guy at six yards. He's just standing there. I feel like we never talk to that guy.//walt: Son. Throw it to that guy.
> Ten feet at a time. | +kip,xp:kip:90 | kip: Ten feet. That's like a first down if you do it three times. That's literally what it is!`,
t_ortega3: `
@set locker
@cast ortega 1.2 .2 -30 sit
@cast walt -1.4 1.2 70 stand
@music hub
ortega: I told the defense if Kip gives us ten points, we'll make ten points enough.
walt: That's a lot to promise.
ortega: You know what they said? Micah said, "What if he gives us six?" And everybody just nodded.
> You did that. That's your defense. | +ortega,+ortega | ortega: Don't tell Rosa. She thinks it's hers.
> Six it is, then. | +ortega,+heart | ortega: Six it is.`,
c24: `
@music win
@set bus
@cast kip -1.4 -2 80 sit
@y kip .16
@cast freight 1.4 -2 -90 sit
@y freight .16
@cast walt -4.2 -2 90 sit
@y walt .16
@cast gus -4.2 1.9 90 sit
@y gus .16
@cast mina 4.2 -2 -90 sit
@y mina .16
@cam wide
* The Rustwater Strays. The playoffs. In that order, in a sentence.
kip: I threw it to that guy, Coach! I threw it to that guy like fourteen times!
freight: He did. He threw it to that guy.
gus: Fifty years. My wife bet me a dollar. She's going to be insufferable.
walt: You never said you were married.
gus: You never asked. Forty-nine years, Friday. She hates football.
walt(=sit): They're the best ones.
@wait .6
* The singing had gotten better. It still wasn't good.
@fade out 1`,
c25: `
@music sad
@set office night
@cast walt 0 -3 0 sitS
@cast nell 1.5 1 -165 stand
@prop nell paper
@cam wide
@if w_g11
* They won in Kansas City. The week after, in Baltimore, with Kip's thumb taped to a popsicle stick, it ended, 31 to 10.
@else
* It ended in Kansas City. When they got home at three in the morning, there were four hundred people at the gate.
@end
nell: It's from Crown City. Sterling bought the mill.
walt: The mill's empty.
nell: He didn't buy it for the mill. Our field's on mill land. My father had a handshake lease. He's giving us one more season, then he's putting up a warehouse.
walt: He can't move a football team.
nell: He's not going to move it. He's going to fold it. He said, and I quote, "It's a kindness."
@sfx door
@cast josie -3 2.4 140 stand
@prop josie book
josie: Page two hundred and twelve.
walt: Josie, it's eleven o'clock.
josie: League bylaws. Page two hundred and twelve. "The home field of a reigning champion may not be sold, moved or altered for a term of ten years."
@wait .9
nell: Reigning champion of what?
josie(shrug): Of everything.
@wait 1
walt: So all we have to do is win the Super Bowl.
nell: Oh. Is that all?
@fade out 1.2`,
c26: `
@music train
@set gym
@title Chapter 9|Comebacks
@cast theo .4 .6 40 limp
@prop theo crutch l
@cast maggie 2.4 1 -90 stand
@cam wide
* March. April. May.
maggie: Again.
theo: You said that was the last one.
maggie: I lied. Nurses lie. Again.
@anim theo squat
@prop theo
@sfx weights
* June.
theo: Does it ever stop hurting?
maggie: Which part?
@wait .8
theo(=stand): I keep hearing it. Not the footsteps. The quiet, after. When everybody stopped.
maggie: My mother used to say the worst thing already happened, so you might as well have lunch.
@wait .7
theo: Did it work?
maggie(shrug): I had a lot of lunch. Again.
@anim theo hiknee
@sfx weights
* July. He ran. It wasn't fast. Freight cried, and then said he had something in both eyes.
@fx +theo
@fade out .9`,
c27: `
@music sad
@set lot
@cast gus -1 .6 60 stand
@cast walt -2.8 1.4 70 stand
@cam wide
* The last night before camp. It was late. Gus hadn't blown the whistle.
walt: Everybody's in, Gus. Lock it up.
gus: Count's off.
walt: Fifty-two. That's the number.
gus: It's fifty-three. It's been fifty-two since a year ago January. I've been leaving the gate open.
@wait 1
@cast flash 11 2.4 -90 walk civ
@prop flash bag l
@move flash 2 1 2.4 walk gus
@wait .6
flash(down): Hey, Mr. Gus.
gus: You're wet.
flash: Yeah.
@wait .8
flash: They cut me in May. I had a bad hamstring and a good lawyer. I had the car, Coach. I had this car. You'd be at a light, and people would wave, and I'd look over at the other seat.
@wait 1
flash: Nobody in it. That's all. There was just nobody in it.
walt: Your sister?
flash: Second year. She pulled a tooth. She sent me the tooth.
@wait .8
flash: I don't need my number. I don't need to start. I'll carry the water. I just...
> You've still got a locker. Gus never cleaned it out. | +flash,+flash,+heart | flash(cry): ...//gus: I kept your shoes.
> You'll have to tell Theo to his face. | +flash,+theo | flash: I called him from the road. He said, "Took you long enough." He said it really quiet. You know how he does.//gus: I kept your shoes.
@sfx whistle
gus(blow): ...
gus: There. Fifty-three. Everybody's in.
@fx join:flash
@fade out 1.6`,
c28: `
@music hub
@set war
@cast josie 0 .9 180 stand
@prop josie book
@cast rosa 1.9 .8 -150 stand
@cast walt -1.9 .8 150 stand
@cast nell 4.4 .4 -120 stand
@cast biscuit -4.6 .4 110 stand
@cam wide
nell: Four picks. And this year we've got twenty-six dollars.
rosa: People are asking to come here, {first}. An agent called me. On purpose.
josie: I combined my numbers with Coach Delgado's tape.
rosa: It turns out we agree on almost everybody.
josie: She's thirty-one percent of my personality now.
walt: Who'd have thought. All right. Who got left out in the rain this year?
@fade out .7`,
c29: `
@music train
@set yard
@cast theo -3.6 -2 50 throwd
@cast flash 3 -3.6 -40 hiknee
@cast freight 6 -2 -90 push
@cast rook -6 -4 40 ladder
@cast rook2 -8 -4 40 ladder
@cast walt -.6 2.4 180 fold
@cast rosa 1.6 2.4 -140 hips
@cast gus 10 1.6 -90 stand
@cam orbit 0 -2 13 5 -20 .09 1.6
* The third year. The Vegas books gave them forty to one. Josie took it personally.
rosa: They look like a football team.
walt: Don't say it loud. They'll hear you.
@cam two walt rosa
walt: Rosa, this is my last one.
rosa: What?
walt: Win or lose. I'm seventy in March, and I've got a kid who wants to teach me fractions. I told Nell. I told her who comes next, too.
@wait .8
rosa(down): Don't you make me cry on a practice field, {first}. I have a reputation.
@cam close gus
gus: ...
@anim gus chest
@wait 1.2
@anim gus stand
walt: Gus? You all right?
gus: Went down the wrong way.
walt: You weren't eating anything.
gus(shrug): Well. That'd explain it.
@fx +rosa
@fade out 1`,
t_theo5: `
@set gym
@cast theo 1.4 .4 -60 stand
@cast flash 3.2 .2 -80 fold
@cast walt -1.6 1 70 stand
@music warm
flash: Tell him what you told me.
theo: No.
flash: He bought his mom the garage door, Coach. The actual door. He had it taken off the house and put up in her new one.
theo(down): It had all my marks on it.
> That's the best thing anybody ever did with a signing bonus. | +theo,+flash | flash: I bought a jet ski. In OHIO.
> How's the knee? | +theo,cd:theo | theo: It knows when it's raining. Ortega says welcome to the club.`,
t_flash2: `
@set locker
@cast flash 1.2 .2 -30 sit
@cast walt -1.4 1.2 70 stand
@music hub
walt: What was it like? Playing for them?
flash: Everybody had their own room. Their own trainer, their own chef. I ate dinner by myself for five months. It was the best food I ever had.
@wait .6
flash: Vance, the quarterback? He asked me once what it was like here. I said it was a dump and nobody had enough towels. He said, "You're smiling."
> What do you want this year? | +flash,+flash | flash: I want to drop a pass and have somebody yell at me who's going to eat lunch with me after.
> Tell me how they run their defense. | +flash,xp:flash:120 | flash: Oh, I drew it all up. I had a lot of quiet evenings, Coach.`,
t_gus2: `
@set yard dusk
@cast gus 1.4 .8 -60 stand
@cast walt -1.4 1 60 stand
@music night
walt: Maggie says you missed your appointment. Twice.
gus: I had towels.
walt: Gus.
gus: They told me in the spring, {first}. It's the heart. It's just old. They offered me a new valve and a lot of pudding.
walt: And?
gus: And I'd be in a chair by a window in October. I've never once been in a chair in October.
> You should've told me. | +gus | gus: You'd have counted me twice.
> What do you need? | +gus,+gus | gus: Let me finish the season. And don't tell the boys. They'd be nice to me, and I couldn't stand it.`,
c30: `
@music tense
@set yard night
@cast theo 0 .2 0 ready helm
@cast biscuit 3.4 -1.4 -60 stand
@cast walt -4 2.2 80 fold
@cam wide
* On paper he was healthy. On film, he was throwing the ball a half second early, every time.
biscuit: One more, Theo. I'm just going to walk at you. That's all. Walking.
@move biscuit 1.6 -.4 1.4 walk theo
@anim theo back2
@move theo -1.8 .8 3 walk biscuit
theo: I can't. I'm sorry. I can hear it. I can hear it before it's there.
@wait .8
@music sad
biscuit: You know what I heard? When I was lying there?
theo: What?
biscuit: You. I heard you say, "Hey, get up, man." You had such a stupid voice about it. And I thought, well, I'm not alone, then.
@wait 1
biscuit: I'd do it again, Theo. I'd do it right now. I'd do it for a dollar. You think I'd have done that for somebody who wasn't worth it?
@wait 1
theo(=down): I don't know how to not be scared.
walt: Nobody's asking you to. Josie's got the math on it.
theo: ...Half as well.
walt: Half as well.
@wait .8
theo(=stand): Walk at me again.
@move biscuit .2 0 1.4 walk theo
@wait .6
theo(=stand): Again.
@fx +theo,+theo,+biscuit
@fade out 1`,
c31: `
@music tense
@set press
@title Chapter 10|The Brawl
@cast walt 0 -3 0 sit
@cast freight 2 -3 -10 sitS
@cast nell -4 -1.2 40 fold
@cam wide
chip: Coach, Sunday it's Las Vegas. Rex Dugan's team now. He told a radio show you're "running a petting zoo."
walt: It's a very good zoo.
dana: Marcus, he's also said some things about you. About your childhood.
@cam close freight
freight(=sitS): ...
@wait 1
freight(=sit): I've got a key to the weight room. It sticks.
dana: I'm... sorry?
freight(shrug): I'm just saying. I know where I live.
@cam wide
walt: That's all the questions. Somebody get this man a biscuit.
@fade out .8`,
t_freight3: `
@set diner
@cast freight -1.5 -2.7 90 sit
@cast walt 1.5 -2.7 -90 sit
@music warm
freight: I signed up for a thing. You go to a house on Saturdays. There's a kid, he's eleven. Been in five places.
walt: What do you two do?
freight: Nothing. He doesn't talk. I just say when I'm coming back, and then I come back.
@wait .5
freight(=sit): Last week he had his shoes on already.
> You know who you sound like? | +freight,+freight | freight: Some old guy who mops grass.
> That's the most important job there is. | +freight,+heart | freight: Yeah. It pays terrible.`,
t_twins2: `
@set locker
@cast micah 1.6 .8 -80 stand
@cast malik .4 -.2 -40 stand
@cast walt -1.8 1.2 70 stand
@music hub
malik: Coach, hypothetical. If somebody switched jerseys at halftime last week...
micah: Hypothetically.
walt: I knew.
malik: You did not.
walt: Micah chews his mouthpiece on the left. I've known since the first week. I also know who ate Rosa's yogurt.
> And I'm not telling her. | +micah,+malik | micah: You're the greatest coach who ever lived.
> Two extra laps. Each. I'll count. | xp:micah:100,xp:malik:100 | malik: Which one of us does which two?`,
t_maggie2: `
@set porch
@cast maggie -2.6 -1.4 0 sit
@cast walt -.4 -1.6 0 sit
@music warm
maggie: Jo wants to know if you're staying. After.
walt: What did you tell her?
maggie: I told her to ask you. She said she didn't want to scare you off.
> Tell her I already bought the snow shovel. | +maggie,+maggie | maggie(=sit): You bought a shovel?//walt: A good one.//maggie: ...Okay. Okay, Dad.
> I'd like to. If there's room. | +maggie,+josie | maggie: There's a room, you old fool. You're sitting on its porch.`,
e_brawl: `
@here
@music villain
@cast rex 1.6 -20.4 -90 firm helm
@cast theo -1.2 -19.6 90 knee
@cast freight -7 -20 90 run helm
@cast ortega -6 -22 90 run
@sfx whistle
@cam wide
* The whistle had blown. Dugan hit him anyway.
rex: Stay down, Shelf Boy! Stay DOWN!
@move freight -.2 -20.6 6.5 run rex
@anim freight shove
@sfx bighit
@shake 1
rex(shove): There he is! There's my guy! Come on, Nine Houses! Do it! Do it, and you're GONE!
@cam two rex freight
@qte break Hold Freight back! Give him time to think!
@if qte
@anim freight stand
freight: ...
@wait .7
freight(=stand): No.
rex: What?
freight: I've got a kid on Saturday.
@move freight -1.6 -19.8 3 walk theo
@anim freight knee
freight: Up you come, Shelf Boy.
* Dugan was thrown out of the game. Freight carried his helmet to the sideline for him. It was the meanest nice thing anybody had ever seen.
@fx +freight,+freight,+heart
@else
@anim freight brawl
@anim rex brawl
@sfx bighit
@wait 1.2
* Both benches emptied. It took ten minutes and six officials. When it was over, Freight was the one apologizing, to everyone, twice.
@fx +freight
@end
@fade out .8`,
c32: `
@music night
@set tunnel
@cast rex 1.4 -1.6 -10 sitS
@y rex -.7
@cast walt -1.4 1.6 150 stand
@cam wide
* Afterward.
rex: Come to gloat?
walt: I came to see if you had a ride.
@wait .8
rex: I wasn't with you long. You know you're the only coach who ever asked me what I ate for breakfast?
walt: What did you eat for breakfast?
rex(down): Nothing. I didn't eat anything. That's why I remember.
@wait 1
rex: I look at those kids, and they've got each other, and I just want to... I don't know. Break it. So it'd be fair.
walt: You ever try sitting down with them?
rex: Nobody ever saved me a seat.
> The diner's open till two. | +heart,f:rexok | rex: ...They got eggs?//walt: They've got everything but apple. That's for people she likes.
> You've got to save your own sometimes. | f:rexno | rex: Yeah. Well. I'm a slow learner.
* He was at the end of the counter when the team came in. Nobody said anything. Biscuit slid him a plate. The ones on the left.
@fade out 1.2`,
c33: `
@music win
@field str SEA dusk
@crowd 1
@cast mina 0 -21 0 cheer
@cast micah -1.8 -21.6 40 cheer
@cast malik 1.8 -21.6 -40 cheer
@cast theo -3.6 -21 60 clap
@cast flash 3.6 -21 -50 dance
@cast walt -6 -22.6 80 clap
@cam wide
@if w_g15
chip: FIFTY-FOUR YARDS! MINA PARK! FROM ANOTHER ZIP CODE!
micah: WHAT SOUP?
malik: WHAT SOUP WAS IT?
mina: My mother's.
@wait .7
@else
chip: It hit the upright. It hit the upright and stayed out. Oh, that's cruel.
micah: What soup was it?
mina(down): Tomato. I didn't use hers. I got scared, and I used the tomato.
walt: Then you've still got hers.
@end
@music sad
@cast gus 7.6 -23 -100 chest
@cam close gus
gus: Theo... Flash... that's fifty... fifty-one...
@crowd .3
@wait .9
@cam wide
@anim gus knee
walt(firm): Gus? GUS!
@move walt 6 -22.6 5 run gus
@anim walt knee
@crowd .02
gus: Don't fuss. I'm just... I lost count. {first}, I lost count.
walt: I've got it. I've got the count. Maggie! Somebody get Maggie!
@fade out 1.4`,
c34: `
@music sad
@set ward night
@title Chapter 11|Last One Out
@cast gus 1.2 -1.0 0 lieUp
@cast walt -1.3 -1.6 80 sit
@prop walt tin
@cam wide
@sfx beep
gus: There was a fella in here before me left a sock. One sock. I asked the nurse to hold on to it.
walt: He might come back for it.
gus: You never know.
@wait 1
@sfx beep
gus: Did you lock up?
walt: Freight did. He's got a key.
gus: That's good. That's a good one to have a key.
@wait 1.2
gus: What've you got there?
walt: It was June's. There's one left. I've been carrying it six years.
gus: What's it for?
walt: The last two minutes. She said I forget to breathe.
@wait 1.6
@cam two walt gus
walt(=sitS): Here.
gus: I can't take that. That's your last one.
walt: I know what it is.
@wait 1.4
gus: Break it in half.
@wait 1.8
* He did.
@wait 1
gus: ...That's a good mint.
walt: She got them at the hardware store.
gus: That'd explain it.
@wait 1.4
@sfx beep
gus: {first}? I had fifty-two years of last whistles. You know what the good part was?
walt: What?
gus: It wasn't the whistle. It was looking around after. And everybody's in.
@wait 2
@fx +gus,+heart
@fade out 2`,
t_gus3: `
@set ward
@cast gus 1.2 -1.0 0 lieUp
@cast walt -1.3 -1.6 80 sit
@cast josie -3.6 1.4 110 stand
@prop josie book
@music warm
gus: Read me the numbers, Josephine.
josie: You've been to eight hundred and thirty-one Strays games. They won two hundred and four.
gus: Two hundred and four! That many?
josie: You've blown the last whistle about eighteen thousand times.
gus(=lieUp): Is that good?
josie: It's a record. I checked. Nobody else has any.
> You're in the book now, Gus. | +gus,+josie | josie: I put a heart by it.
> What do you want us to do Sunday? | +gus,+heart | gus: Run off the field. Win or lose. You run off.`,
t_rosa4: `
@set locker
@cast rosa 1.4 1 -70 down
@cast walt -1.4 1.2 70 stand
@music sad
rosa: I went to check the towels. They were folded. He'd folded them for the whole month. He labeled the weeks.
@wait .8
rosa: He knew, didn't he?
walt: Since spring.
rosa(down): I yelled at him in August about the ice machine.
> He loved it when you yelled. | +rosa,+rosa | rosa: He used to say, "Yes, General." Stupid old man. I loved that stupid old man.
> Go and see him. He's awake till eight. | +rosa | rosa: I'll bring the ice machine report. He'll want to hear it.`,
c35: `
@music sad
@set office
@cast walt 0 -3 0 sitS
@cast maggie 3.6 2.6 -140 stand
@cam wide
* Thursday, a little after five in the morning.
maggie: Dad.
@wait 1.6
walt: When?
maggie: Ten minutes ago. I was there. His wife was there. He wasn't by himself.
@wait 1.8
walt(=sitS): Did he say anything?
maggie(down): He asked if everybody was in.
@wait 1.4
maggie: I said yes. I said everybody's in, Gus.
@wait 2.2
@fade out 1.6
@set grave
@cast walt -.9 -.4 180 stand
@cast freight 1 -.2 190 down
@cast theo -2.8 .4 170 down
@cast rosa 2.8 .4 195 down
@cast biscuit -4.6 .8 160 down
@cast flash 4.6 .8 200 down
@cast ortega -6.2 1.4 155 down
@cast mina 6.2 1.4 205 down
@cam free 0 3.4 9 0 1.4 -2.4 40
@wait 2
* They buried him on the hill, where you can see the field. It rained. Nobody had to be asked to come.
@cam free 1.6 2.4 -6.6 0 2 -.2 44
@wait 2.4
freight(=down): He never asked me anything. Two years. He'd just say, "There you are."
@wait 1.8
@fade out 1.8
@set yard dusk
@cast theo -4.6 -1.6 90 stand
@cast freight -2.4 -2.6 60 stand
@cast flash 2.4 -2.6 -60 stand
@cast ortega 4.8 -1.6 -90 stand
@cast mina -6.6 -.6 90 stand
@cast micah 6.4 -.4 -90 stand
@cast malik 7.6 -1.2 -90 stand
@cast walt 0 3 180 stand
@cam wide
* Practice ended at five. At six, they were still standing there. Nobody had blown the whistle.
@wait 1.4
ortega: We can't go home, Coach. It's not... we don't know how.
@wait 1.4
@prop walt whistle
* His wife had given it to {first} that morning, in an envelope. There was a note. It said, "Last one out."
@anim walt read
@wait 1.8
walt(=stand): Fifty.
@wait .8
walt: Fifty-one. Fifty-two.
@wait 1.4
freight(down): It's fifty-two now, Coach. That's all of us.
@wait 1.6
@cam close walt
walt: No.
@wait 1
walt: Fifty-three.
@wait 1.6
@anim walt blow
@sfx whistle
@wait 2.4
walt: Everybody's in.
@fx +heart,+heart,f:gus
@fade out 2.4`,
c36: `
@music warm
@set locker
@cast walt 0 3 180 stand
@prop walt whistle
@cast freight 3.6 .2 180 sitT
@cast theo -4 .2 180 sit
@cast ortega 1.2 -2.4 0 stand
@cast flash -1.6 -2.6 10 stand
@cast mina 6 -2 -40 stand
@cast kip -6.4 -2 40 clap
@cam wide
* Gus's game. They ran off the field.
walt: He'd have said it was sloppy.
ortega: He'd have said our socks didn't match.
kip: Mine never match.
walt: We're in the playoffs. Three more, and they can never touch that field.
@wait .8
theo(=stand): There's one locker we're not using, Coach. We voted. We're taking it with us. The mop and everything.
walt: On the plane?
flash(shrug): It's got its own seat. Miss Nell paid. She said something about the budget, but she was crying, so nobody could make it out.
@fade out 1`,
t_dex: `
@set diner
@cast dex -1.5 -2.7 90 sitS
@cast walt 1.5 -2.7 -90 sit
@music night
* He'd driven four hours. He was still wearing the suit.
dex: I heard about your equipment man.
walt: That's kind of you, Dex.
dex: I heard it, is the thing. I heard Sterling tell Thorne. The left leg. I was standing right there, {first}, and I looked at the carpet.
@wait 1.2
walt: I know.
dex: You know?
walt: I taught you to tie a tie. I know what you look like when you're choking on one.
> Why did you come here? | +dex,+dex | dex: I don't know. I think I wanted somebody to be disappointed in me who'd earned it.
> You looked at the carpet once. Don't do it twice. | +dex,+dex,+dex | dex(=sitS): ...Yes, Coach.`,
t_theo6: `
@set yard dusk
@cast theo 1.4 .4 -50 throwd
@cast walt -1.6 1.2 70 fold
@music warm
walt: You're holding it longer.
theo: I counted. In Gus's voice. One, two... "There you are." Then I throw it.
walt: Does it work?
theo: Thirty-one percent is fifty-four now. Josie put a sticker on my locker.
> She doesn't give those out. | +theo,+theo | theo: I know. It's a turtle. I don't know what it means, and I'm afraid to ask.
> You've stopped looking at the ground. | +theo,xp:theo:120 | theo: Huh. There's a whole field up here.`,
t_ortega4: `
@set gym
@cast ortega 1.4 .4 -60 stand
@cast walt -1.6 1 70 stand
@music hub
ortega: Lucia asked what I'm going to do when I'm not a linebacker. I said I'll be a papa who's early.
walt: You've told the team it's your last?
ortega: No. They've had enough goodbyes this month.
> They'd want to know. | +ortega,+heart | ortega: After. I'll tell them after. With the ring on.
> One more big one, Captain. | +ortega,xp:ortega:120 | ortega: Three more. Don't you shortchange me.`,
c37: `
@music night
@set bus
@cast josie -1.4 -2 80 sit
@y josie .3
@cast walt -4.2 -2 90 sit
@y walt .16
@cast maggie -4.2 1.9 90 sit
@y maggie .16
@cast biscuit 4.2 -2 -90 sit
@y biscuit .16
@cam wide
* Buffalo was behind them. Rosa's defense had stopped speaking, out of superstition.
josie: Your odds are twenty-two percent, Grandpa.
walt: That's pretty good.
josie: It's one in five. That's bad.
walt: Kid, two years ago, it was zero. Not a small number.
josie(=sit): ...Zero.
@wait .6
maggie: Dad? You're humming.
walt: I am not.
maggie: That's the song Mom used to hum. When she did the dishes.
@wait 1
walt: Is it?
@wait 1.4
@fade out 1.2`,
t_maggie3: `
@set porch
@cast maggie -2.6 -1.4 0 sit
@cast walt -.4 -1.6 0 sit
@music warm
walt: I ate it. Well, half. The last one of June's.
maggie: With Gus?
walt: I thought I'd feel terrible. I've been hauling it around like a stone.
maggie: And?
> It was just a peppermint. | +maggie,+maggie | maggie(=sit): She'd have been so mad you let it go stale.
> I think she'd have liked him. | +maggie | maggie: Dad, she'd have had him over for dinner and made him take leftovers.`,
t_flash3: `
@set office
@cast walt 0 -3 0 sit
@cast flash 1.5 1 -165 stand
@music hub
flash: Sterling's guy called. If I sit out the big one with a hamstring, there's a house in it.
walt: A house.
flash: With a pool. In the shape of a football.
walt: What did you tell him?
flash(shrug): I told him I already live somewhere.
> Dashawn. Thank you. | +flash,+flash | flash: Don't get mushy, Coach. I'm still going to ask for a raise.
> Tell him to put it in writing. | +flash,+heart | flash: Oh, I did. Then I gave it to Josie. She's got a folder. She says it's "for later."`,
c38: `
@music win
@field KC str night
@crowd .8
@cast ortega -1.6 26 160 trophy
@cast theo 1 26 180 cheer
@cast freight 3 26.4 200 flex
@cast flash -4 26.4 150 dance
@cast rosa 5.4 26.8 210 cry
@cast walt -6.4 27 140 clap
@cast nell 7.4 27 220 cheer
@cam free 0 3.4 17 0 1.8 27 44
@confetti
@firework
@sfx horn
chip: I have run out of voice, and I have run out of words. The Rustwater Strays are going to the Super Bowl.
dana: And waiting for them, sixteen and one, in their own building, are the Crown City Sovereigns.
nell: I said I could pay you in pie! What am I supposed to pay you with now?
walt: Apple.
@wait .6
nell(cry): Oh, you old goat. You can have the apple.
@fade out 1.2`,
c39: `
@music sad
@set grave june
@title Chapter 12|The Last Two Minutes
@cast walt 0 -.4 180 stand
@prop walt flowers
@cam free 1.6 2.2 -6.4 0 2 -.4 40
* The morning they flew out, he went up the hill by himself.
walt: Hello, June.
@wait 1.2
walt: I shoveled the steps. Maggie's laughing again. She's got your laugh, did you know that? I'd forgotten it was yours.
@wait 1.4
walt: I should have asked you to come to more things that weren't football.
@wait 1.6
@prop walt
@anim walt down
@wait 1
@fade out 1.6
@music warm
@set porch dawn
@cast june -2.6 -1.4 0 sit
@prop june tin
@cast wyoung -.4 -1.6 0 sit
@cam wide
* Forty years before. The same porch.
june: You've got your game face on. It's six in the morning.
wyoung: I've got a preseason game in Akron, June. It could be the one that gets me noticed.
june: I noticed you.
wyoung(=sit): You only noticed because the bus broke down.
june: The bus broke down, and thirty men stood around it with their hands on their hips. And you were the only one who went to see if the driver was all right.
@wait 1
june: I don't care if you ever win one, {first}. I like how you count people.
@wait 1.2
june: Here. For the last two minutes. You forget to breathe.
@wait 1.8
@fade out 2
@set grave june
@cast walt 0 -.4 180 stand
@cam free 0 2.8 7 0 1.6 -2.4 40
@wait 1
walt: All right. I'm breathing.
@wait 1.6
@fx +heart
@fade out 1.6`,
c40: `
@music villain
@set suite
@cast sterling -2.4 -3.3 30 stand
@cast dex 2 .8 -140 stand
@cast thorne 5 -.6 -100 stand
@cam wide
sterling: It worked last time.
dex: He was in a hospital bed for a month.
sterling: And we won a championship. I'm told it's in the case downstairs. The left leg, please, Magnus. Same envelope.
@cam close thorne
thorne: The fat kid sent me biscuits.
sterling: I beg your pardon?
thorne: After. From the hospital. A dozen, with cheese. There was a note. "No hard feelings, that was a heck of a hit."
@wait 1.4
thorne(down): I've had them in my freezer for two years. I can't eat them. I can't throw them out.
@cam wide
sterling: How moving. Sunday, gentlemen.
@fade out 1`,
t_theo7: `
@set locker
@cast theo 1.2 .2 -30 sit
@cast walt -1.4 1.2 70 stand
@music warm
theo: They're going to come for my leg again.
walt: They might.
theo: I thought about it all night. And then I thought, Freight's on my left. Flash is on my right. Biscuit's going to be yelling. My mom's going to be waving.
@wait .6
theo(=stand): I'm still scared, Coach. There's just not as much room for it.
> I'd take you over anybody in the league. | +theo,+theo,+theo | theo: Even Vance?//walt: Vance never owned a garage door.
> Go throw it like nobody's watching. | +theo,xp:theo:150 | theo(stand): No. I think I want them to watch.`,
t_josie4: `
@set porch
@cast josie -2.6 -1.4 0 sit
@prop josie book
@cast walt -.4 -1.6 0 sit
@music warm
walt: Go on, then. What are the odds?
josie: I'm not telling you.
walt: That bad?
josie(=sit): I stopped doing them. After Gus. The book doesn't have a place for him. It's got yards and points. It doesn't have a place for who came back for their shoes.
@wait 1
> So make a new column. | +josie,+josie,+heart | josie: What would I call it?//walt: "Everybody's in."
> What's my number, Josephine? | +josie,+josie | josie: You're a nine.//walt: What's the last one for?//josie: You have to have somewhere to go.`,
c41: `
@music night
@set locker
@cast walt 0 3.2 180 stand
@cast theo -4.6 .2 180 sit
@cast freight -3 .2 180 sit
@cast flash 3 .2 180 sit
@cast ortega 4.6 .2 180 sit
@cast mina 6.8 -1.4 -50 stand
@cast micah -7 -1.6 60 stand
@cast malik -6 -2.6 50 stand
@cast biscuit -2 -2.8 0 stand
@cast kip 6 -2.8 -20 stand
@cast rosa 2 -2.8 0 stand
@cam wide
* The Super Bowl. Through the wall, it sounded like the ocean.
walt: I've done this speech four times. I always talked about destiny. I don't know a thing about destiny.
@wait .7
walt: Look at you. Shelf boy. Nine houses. A cook who can't block, and a kicker who thinks about soup. A quarterback who drives a plow. A pair of brothers who still think I can't tell.
micah: Wait...
walt: Every one of you, somebody looked at and said no thanks.
@cam close walt
@wait .8
> Nobody picked us. So we picked each other. | +heart,+heart,+theo | walt: That's not a slogan. Gus painted it in 1981, because the first sign fell down.
> Go play like somebody's keeping score at home. | +heart,+heart,+ortega | walt: Mine always was. Yours is too. Go find them in the stands and wave.
> I'm not worried. I already won. | +heart,+heart,+freight | walt: I got to know you. There's no ring for it. I checked.
@cam wide
@wait .6
freight(=stand): Who's got the count?
josie: Fifty-three!
rosa: Who let her in here?
theo(=stand): Everybody's in.
@sfx crowd
@fade out 1`,
c42: `
@music night
@set tunnel
@cast walt .2 .6 180 down
@cast maggie 1.4 7 180 stand
@cast josie 2.4 7.4 190 stand
@cam wide
* Halftime. He'd told them everything he knew. Now he stood by himself and tried to remember how lungs worked.
@move maggie .9 2.2 2.6 walk walt
@move josie 2 2.4 3.4 walk walt
@cast walt .2 .6 20 stand
maggie: You're not breathing.
walt: I'm breathing.
maggie: I'm a nurse, Dad.
@wait .7
josie: Where's Grandma's tin?
walt: It's right here. It's empty, Jo. I carry it out of habit.
josie: Open it.
@wait 1
@prop walt tin
@anim walt read
@wait 1.4
* It was full. Somebody had cut a piece of scorebook paper to fit inside the lid. It said, "Breathe." It was in June's handwriting.
@wait 1.4
walt(=read): Where did you...?
maggie: It was in the back of the scorebook. She'd written a whole page of them. I think she was planning to refill it for years.
@wait 1.8
@cam two maggie walt
walt: Mags.
maggie: I know.
@wait 1
josie: They're from the hardware store. I had to use my own money.
@anim walt hug
@cast maggie .85 1.4 200 hug
@wait 2
walt(=stand): ...All right. I've got a second half to coach.
@fx +heart,+heart,+maggie,+josie
@fade out 1.2`,
e_dex: `
@here
@music tense
@crowd .15
@cast sterling -1.8 -24 60 firm
@cast dex 1 -23.6 -100 stand
@cast thorne 3.4 -22.8 -110 stand helm
@cam wide
* Sterling had come down to the sideline. Owners aren't supposed to do that.
sterling: The left leg! NOW! What am I paying you for?
@wait .7
@cam close thorne
thorne: No.
sterling: What did you say?
thorne: I said I did that once.
@wait 1
@cam wide
sterling(point): Dex! Take him out! Put in somebody who wants to WORK here!
@cam close dex
@wait 1.4
dex: You know what he taught me, sir? {last}? He taught me to tie a tie.
@sfx door
dex(=firm): Get off my sideline.
@wait 1.2
@cam wide
sterling(back2): You're finished! You're BOTH finished!
dex: Yes, sir. In about seven minutes.
@walk sterling -12 -25 3.4
@wait 1
dex: Magnus. Clean. As hard as you can. But clean.
thorne: That's all I ever wanted, Coach.
@cast walt -6 24 180 stand
* Across the field, {first} {last} had seen the whole thing. He touched the brim of a hat he wasn't wearing.
@fx f:dexok
@fade out 1`,
c43: `
@music win
@field sov str night bowl
@crowd 1.2
@cast walt 0 -21 0 stand
@cast theo -2 -20.4 40 cheer
@cast freight 2.2 -20.4 -30 cheer
@cast ortega -4 -21 50 knee
@cast flash 4.4 -21 -40 dance
@cast mina 6 -21.6 -50 cheer
@cast rosa -6.4 -21.8 60 cry
@cast biscuit 7.8 -22 -60 clap
@cam wide
@confetti
@firework
@sfx horn
chip: ...
dana: Chip can't speak, folks. So I'll do it. The Rustwater Strays are the champions of the world.
@firework
@cam close ortega
ortega(=knee): Lucia! LUCIA! It wasn't in the cereal!
@cam two theo freight
freight: You were scared the whole time, weren't you?
theo: The whole time.
freight: Yeah. Me too.
@confetti
@firework
@cam wide
@cast maggie -1.4 -22.8 30 clap
@cast josie 1.2 -22.6 -30 cheer
josie: Grandpa! You did it! You won the last game!
@cam close walt
walt: ...
@wait 1.4
walt: June, did you get that one down?
@wait 1.6
@sfx whistle
@firework
@fade out 1.8`,
c44: `
@music night
@set tunnel rich
@cast dex 1.2 -.6 -30 sitS
@y dex -.72
@cast walt -1.4 5 170 walk
@move walt -.6 1.4 2 walk dex
@cam wide
dex: He fired me in the third quarter. By text.
walt: That's worse than a box.
dex: Congratulations, Coach. I mean it.
@wait 1
dex(=sitS): I had one good minute in two years.
walt: I saw it. It was a heck of a minute.
@wait 1.2
walt: Rosa's going to need somebody who knows offense. The pay's terrible. There's pie.
dex: After what I did?
walt: You'd have to tell Theo to his face. All of it. And then you'd start at the bottom.
dex: Doing what?
walt: There's a low spot on the forty. If you don't push it toward the drain, it freezes.
@wait 1.4
@anim dex cry
@wait 1.6
@fade out 1.4`,
c45: `
@music warm
@set hall
@title The Rings|Rustwater High School gymnasium. June.
@cast nell 0 -4.2 0 stand
@y nell .4
@prop nell ring
@cast walt -1.7 -3.9 20 stand
@y walt .4
@cast ortega -4 1 160 stand
@cast theo -2.4 1.4 170 stand
@cast freight -.8 1.2 180 stand
@cast flash .8 1.4 180 stand
@cast mina 2.4 1.2 190 stand
@cast micah 4 1.4 200 stand
@cast malik 5.2 1 205 stand
@cast biscuit -5.6 1.6 150 stand
@cast rosa 6.6 1.6 210 stand
@cast maggie -7.4 2.4 140 clap
@cam wide
nell: Ruben Ortega.
ortega: It's heavy. Lucia, feel this. It's HEAVY.
nell: Theo Banks. Marcus Boone. Dashawn Wynn, who asked if his could spin.
flash: Does it spin?
nell: It does not spin.
nell: Mina Park. Micah and Malik, whichever is which. Kip, wake up. And Barnaby Cole.
@cam close biscuit
biscuit: I only played nine games, Miss Nell.
freight: You played all of them.
@wait 1
@cam wide
nell: There's one more. It goes in a locker with a mop.
@wait 1.8
* Everybody stood. It took a while before anybody wanted to sit down.
@wait .6
nell: And {first} {last}. Who never won the last one.
@cam close walt
@prop walt ring
@wait 1.2
walt(=down): It's a nice ring.
@wait 1
walt: I promised it to somebody. I think I'll go show her.
@fade out 1.6`,
c46: `
@music warm
@set yard dusk
@cast walt -1 .8 70 stand
@prop walt whistle
@cast rosa 1 .8 -70 stand
@cast theo -5 -3 60 throwd
@cast flash 5.6 -4 -40 hiknee
@cast freight 7.6 -2.4 -70 stand
@cast kid 6.4 -2 60 stand
@cast dex -8 -5 90 stand
@prop dex mop
@cam wide
* The first day of the next season.
rosa: You're late, old man. Practice was at six.
walt: I'm retired. I had pancakes. We got un-banned.
@wait .6
@cam two walt rosa
walt: This is yours.
rosa(down): {first}, no. That's Gus's.
walt: He'd have given it to you himself, but he was afraid you'd make a report about it.
@wait 1
walt: You know how it works. You look around. And you don't blow it till you know.
@prop walt
@prop rosa whistle
@wait 1.4
rosa(=stand): What if somebody's missing?
walt: Then you leave the gate open.
@wait 1.4
@cam wide
@fade out 1.4
@set yard dusk
@cast rosa 0 2 180 stand
@prop rosa whistle
@cast freight 3 -1.4 -60 stand
@cast kid 1.9 -1 60 stand
@cam back rosa
rosa: Fifty-one. Fifty-two.
@wait 1
rosa: Freight, who's that with you?
freight: This is Eli. He's eleven. He's with me.
@wait 1.2
rosa: ...Fifty-three.
@anim rosa blow
@sfx whistle
@wait 1.6
@fade out 1.6`,
c47: `
@music night
@set porch
@cast walt -.4 -1.6 0 sit
@prop walt tin
@cast josie -2.2 -1.4 0 sit
@prop josie book
@cast maggie -3.3 -1.4 0 sit
@cam wide
josie: I finished the page. Do you want to see?
walt: Read it to me.
josie: "Strays, champions." Then the score. Then there's a column I made. It says, "Everybody's in." And I put a check.
@wait 1.2
josie: And I put a heart. Because you came home after.
@wait 1.8
walt(=sit): What's my number, Josephine?
@wait 1
josie: Ten.
@wait 2
maggie: Porch light on or off, Dad?
walt: Leave it on a while.
@wait 1.2
walt: You never know.
@cam free 0 3 11 0 2 -2 40
@wait 2.4
@title The Last Whistle|The End
@fx f:end
@fade out 2.6`
});
