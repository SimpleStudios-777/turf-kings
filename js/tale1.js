'use strict';
/* ---------- STORY: The Last Whistle. Prologue and season one ---------- */
const TALE = {
c01: `
@music tense
@field sov KC night
@cast walt -1.2 -27.4 0 fold
@cast dex 1.2 -27.6 0 stand
@cam orbit 0 0 50 20 30 .06 2
@crowd .7
@title The Last Whistle|A Turf Kings story
* Crown City. January. The Sovereigns are playing for a trip to the Super Bowl.
* {first} {last} has coached this team for twenty-two years. He has never won the last game.
@cam wide free
dex(point): Forty-five seconds, no wind. Everyone in the building knows we have to throw it.
walt: Good. Then nobody's going to be surprised.
dex: That was a joke. You made a joke in January.
walt(think): June used to give me a peppermint for the last two minutes. Said I forgot to breathe.
dex: You've still got the tin?
walt: Still got the tin. There's one left in it.
dex: So eat it.
walt: No.
@sfx whistle
walt(firm): Go get me one good drive, Dex.
@sfx crowd
@crowd 1`,
c02: `
@music villain
@set suite
@cast sterling -2.6 -3.3 30 stand
@cast walt 2 1.2 -140 stand
@cam wide
* The next morning. Forty-one floors above the field.
sterling: Do you know what this team is worth, {first}?
walt: I know what it's worth on third and six.
sterling: Four point one billion. My father bought it with a handshake and a check from the family bank. He called it a hobby. I don't have hobbies.
@if w_g0
walt: We won last night, Preston. We're going to the Super Bowl.
sterling: You did win. And I'm still letting you go. Think about how little that means I need it to be about football.
@else
walt: We lost by one play last night. I'll own it.
sterling: You would. That's the trouble with you. You think it was about the play.
@end
walt: Twenty-two years.
sterling: Twenty-two years, and the case downstairs has no ring in it. You're sixty-seven. You draw plays with a pencil. Our partners would like someone who looks good standing next to a car.
walt: Who?
sterling(point): He's a little embarrassed, so he's taking the stairs.
walt(down): Dex.
sterling: He signed at seven this morning. Before you get sentimental, he asked for less money than I'd planned to give him.
walt: I taught that boy to tie a tie.
sterling: And look how well it fits him. Security has a box for your things. It's a nice box.
> I built this place. | f:proud | sterling: You decorated it. We're knocking it down in the spring.
> Take care of my players. | f:kind | sterling: They're not yours. That's the whole meeting, really.
> Say nothing and leave. | f:quiet | sterling: Nothing? I'd rather hoped for a speech. I cleared ten minutes.
@walk walt 6 3.6 2.4
@wait 1.2
@fade out .8`,
c03: `
@music sad
@set lot rich
@cast walt 1.6 .4 20 carry
@prop walt box
@cam wide
* He carried it out himself. One box. Twenty-two years.
@cast dex -5.6 2.4 90 walk
@move dex -1 1.6 3 walk walt
dex: {first}. Hey. Let me get that.
walt: I've got it.
dex(shrug): I told him you'd earned another year. I want you to know I said that.
walt: Did you say it before you signed, or after?
dex(down): ...
walt: It's raining, Dex. Go inside. You'll ruin the suit.
dex: You always said a man takes the job in front of him.
walt: I did say that. I say a lot of things.
@walk dex -9 4 2.6
@wait 1.4
@prop walt
@cast walt -1.8 -.4 40 stand
@sfx phone
@wait .7
@anim walt phone
walt: If this is a reporter, I'm dead. Quote me.
nell: This is Nell Harrow. I own a diner, and God help me, a football team.
walt: Which team?
nell: The Rustwater Strays.
walt: Ma'am, I saw the Strays lose a preseason game to the weather.
nell: Twenty-nine straight, not counting weather. I can pay you about a third of what you're used to, and all the pie you can stand. You know the town?
walt(=phone): My wife was born there.
nell: I know. June taught my nephew to read. He's forty now and he's still insufferable about it.
nell: She used to say you couldn't leave a dog at the side of the road. Well. I've got fifty-three of them. Think it over.
@anim walt down
@wait 1
walt: June, that's a dirty trick.
@fade out 1`,
c04: `
@music warm
@set yard
@cast gus 1.4 -1.2 -30 stand
@prop gus mop
@cast walt -7 2.6 80 walkC
@title Chapter 1|Rustwater
* Rustwater, Ohio. Population nine thousand, and falling. The mill closed in '09. Nobody told the football team.
@move walt -1 .4 2.2 walk gus
walt: Are you mopping the grass?
gus: Low spot. If you don't push it toward the drain, it freezes, and then somebody's knee goes.
walt: Where's the grounds crew?
gus: You're looking at him. Equipment, too. And laundry, Tuesdays. Gus Whitfield. I've been here since I was twenty-four.
walt: {first} {last}.
gus: I know who you are. You're the fella that never won the big one.
walt: That's what it says on the box.
gus: Well. We never won a little one, so you'll be a step up.
@prop gus
gus(blow): ...
@sfx whistle
gus: That's the last whistle. I blow it at the end of every day. Means everybody's in, everybody's got two shoes, and I can lock the gate.
walt: You count them in?
gus: Every night. Somebody ought to know if you didn't come home.
walt: Nobody's out here, Gus.
gus: You are.
@fade out .8`,
c05: `
@music hub
@set locker
@cast walt 0 3.3 180 stand
@cast theo -5.4 -2.6 40 fold
@cast freight 4.9 -2.4 -40 stand
@cast flash 2.9 -3 0 flex
@cast biscuit -2.9 -3 20 stand
@cast ortega .1 -2.4 0 fold
@cast rex 6.8 -1.4 -60 hips
@cast rosa -3.4 2.6 120 fold
@cast mina -7 -1 60 stand
@cam wide
* The first team meeting. Eleven people were on time.
walt: My name's {first} {last}. I was fired on Monday. I hear you all know how that feels.
flash: Dashawn Wynn. They call me Flash. You can put me on the poster now, save you some time.
walt: What are you fast at?
flash(shrug): Leaving.
biscuit: Barnaby Cole, sir. Everyone says Biscuit. I play guard and I bake. Those are for the room. The ones on the left have cheese.
walt: You brought biscuits to a football meeting.
biscuit: You can't be mad with a warm biscuit, sir. It's been studied.
rex: Look at this. Grandpa and a bake sale. Dugan. Eleven years in the league. I'm the only man in here anybody's heard of.
ortega: And look where it got you.
walt: And you are?
ortega: Ruben Ortega. Linebacker. I'm the captain because I'm the oldest. I've got a daughter in second grade and a knee that knows when it's raining.
freight(fold): Boone.
walt: Just Boone?
freight: You going to be here next year?
walt: I don't know, son.
freight: Then just Boone.
mina: I'm Mina. I kick. I made thirty-one in a row, and then I missed one, and I'm told that's the one people remember.
walt: They do that.
@cam two theo walt
walt: And you, in the corner. You holding up that wall?
theo(down): Theo. Theo Banks. Quarterback. I guess.
rex: He guesses! That's our quarterback, Coach. He was stocking shelves in March. Throws the prettiest ball you ever saw, as long as nobody's looking at him.
walt: Dugan.
rex: What?
walt(firm): I didn't ask you.
@wait .6
@cam wide
walt: Here's what I know. Every one of you got cut, or passed over, or forgotten. Me too. So nobody in this room gets to feel sorry for himself, because we'd never get out of here.
walt: We practice at six.
flash: In the morning?
rosa: That's Coach Delgado to you, and yes. In the morning.
@fade out .8`,
c06: `
@music warm
@set diner
@cast walt -1.5 -2.7 90 sit
@cast nell 1.5 -2.7 -90 sit
@cam wide
nell: That's peach. The apple's for people I like.
walt: I met your defensive coach. She looked at me like I'd parked on her foot.
nell: Rosa Delgado has run that defense for six years. She thought the job was hers. Honestly, so did I, until the bank asked who'd sell a ticket.
walt: So I took her job.
nell: You took a sad old job nobody else wanted. She'll get over it. Or she'll poison you. Eat your pie.
@sfx door
@cast maggie 5.6 1.4 -110 stand
@cast josie 6.4 1.9 -110 stand
@wait .8
@anim walt sit
@cam two maggie walt
maggie: ...Dad.
walt: Maggie.
nell: Well. I have something in the kitchen. Anything at all.
@out nell
@cast walt 1.6 .4 80 stand
walt: I was going to call. I'm staying at your grandmother's old place on Cinder Street.
maggie: I know. Somebody turned the porch light on. I drove past it twice.
josie: Mom, is that him?
maggie: That's him.
josie: You're shorter than on TV.
walt: The TV adds a hat. You must be Josephine. You were this big.
josie: Josie. That was three years ago. At Grandma's funeral. You left before the food.
walt(down): I did.
maggie: He had a game, Jo. He always had a game.
@wait .8
maggie(fold): I work nights at Rustwater General. We've got a life here, and it's a good one. If you came to coach, coach. If you came to fix something, you should've called first.
> I came to coach. | f:honest | maggie: Well. That's honest, at least.
> I came because of your mother. | +maggie | maggie: Don't. Don't use her for that.
> I don't know why I came. | +maggie,+heart | maggie: ...That's the first time I've ever heard you say you don't know something.
@walk maggie 9 3.4 2.4
josie: They've lost twenty-nine games in a row. I looked it up. Statistically, you're due.
@fade out .8`,
t_theo1: `
@set yard dusk
@cast theo .6 .4 -60 throwd
@cast walt -4.4 2.4 70 fold
@music hub
@cam wide
* He'd been out there an hour. He never missed. There was nobody else on the field.
walt: That's a nice ball.
theo(down): Sorry, Coach. I'll put them away.
walt: I didn't say stop. Who taught you?
theo: My mom's garage door, mostly. I'd do it nights, after my shift.
walt: Where does it go when there's people around? That arm?
theo(shrug): I hear them coming. I know they're coming, and my feet just... go home.
> Everybody's scared. The good ones throw anyway. | +theo | theo: Even you?//walt: Son, I once threw up in a trophy.
> We'll fix your feet. Feet are easy. | +theo,xp:theo:60 | theo: Yes, sir. Is there a drill?//walt: There's always a drill.`,
t_biscuit1: `
@set gym
@cast biscuit 1.6 .6 -50 stand
@cast walt -1.6 1 70 stand
@music warm
biscuit: Coach, can I ask you a football question? What do the other linemen eat?
walt: The other linemen?
biscuit: The good ones. In Crown City.
walt: They had a chef. And a second chef, for his feelings.
biscuit(shrug): My grandmother raised five of us on flour and nerve. She said if you feed a man, he'll stand next to you.
walt: That's better blocking advice than I've ever given.
> Teach the line to bake. I'm serious. | +biscuit,+heart | biscuit: Sir, I have been waiting my entire life for somebody to say that.
> Just protect the boy's back. | +biscuit | biscuit: Theo? Nobody's touching Theo. Not while I'm upright.`,
t_rosa1: `
@set office
@cast walt 0 -3 0 sit
@cast rosa 1.4 1 -165 fold
@music hub
rosa: I drew up the defense for Sunday. You can sign it, or you can change it and be wrong.
walt: Sit down, Rosa.
rosa: I'm fine.
walt: You should've had this job.
rosa(fold): ...Yes. I should have.
> I'll run the offense. The defense is yours. All of it. | +rosa,+rosa | rosa: All of it?//walt: I won't even ask.//rosa(shrug): You'll ask.//walt: I'll ask. But I'll feel bad.
> Then help me not waste it. | +rosa | rosa: I've been not wasting it for six years. Try to keep up.`,
c07: `
@music night
@set yard night
@cast walt -1.4 1 60 stand
@cast gus 1.4 .8 -60 stand
@if w_g1
* They'd been down twenty at the half. They won. Grown men sat on the bus and cried.
gus: Fifty years, I never saw anything like that.
walt: Don't get used to it.
gus: Too late.
@else
* They'd been down twenty at the half. They lost. But nobody quit, and nobody could remember the last time that was true.
gus: They ran off the field tonight. You see that? They usually walk.
walt: They lost, Gus.
gus: They lost running.
@end
walt: One of your players is still out there.
@cast freight 8 -5 90 sitS
@cam two walt gus
gus: Boone. He sits out there after every game. Nine foster homes by the time he was sixteen. He told me once he likes a place best when it's empty. Nobody can ask you to leave.
walt: You going to blow that whistle?
gus: Not until he's in.
walt: It's cold.
gus(shrug): So you'd better sit down.
@wait .6
@fade out 1`,
c08: `
@music tense
@set locker
@title Chapter 2|Nobody Goes Home
@cast rex 1.3 .2 -90 firm
@cast freight -1.3 .2 90 stand
@cast theo -6 -2.6 60 sitS
@cast biscuit -4.4 2 90 stand
@cast ortega 5 2 -90 stand
@cam wide
rex: Say it again. I want everybody to hear.
freight: I said leave him alone. He took nine hits today, and you laughed.
rex: I laughed because it was funny! Shelf boy drops back like he's lost his mom in a store!
freight: Rex.
rex(point): And you. What are you getting brave for? What is it, nine houses? Nine families had a look at you and said no thanks.
@wait .7
@music villain
freight(=shove): ...
@sfx hit
@shake 1
@anim rex shove
@move rex .7 .2 5 run freight
@move freight -.7 .2 5 run rex
@anim rex brawl
@anim freight brawl
@cast walt 0 3.6 180 stand
@cam free 0 2.6 7.6 0 1.7 0 40
walt(firm): Break it up! NOW!
@qte break Get between them!
@if qte
@move rex 3.4 .4 5 run freight
@move freight -3.4 .4 5 run rex
@anim rex back2
@anim freight back2
* {first} got between them. He was sixty-seven. It worked mostly because neither of them could believe it.
@fx +heart
@else
@sfx bighit
@anim rex back2
@anim freight back2
* It took Biscuit, Ortega and a trash can to pull them apart. {first} had a split lip.
@end
@music sad
walt: Everybody out. Not you two.
@out theo biscuit ortega
@cam wide
walt: Dugan. What you said to him.
rex(shrug): It's true, isn't it?
walt: That's what makes it filthy.
@walk rex 9 3 2.8
@wait 1
freight(fold): So, where are you sending me?
walt: Sending you?
freight: I hit a teammate. That's when they call the lady with the folder.
walt: There's no folder.
@wait .7
walt: I don't send people back, Marcus. You could burn the place down, and I'd be standing in the ashes asking if you'd eaten.
freight(down): ...
walt: Practice is at six. You'll run until I'm tired.
* That night, the phone on {first}'s desk started to ring. Other teams had heard about Dugan.
@fade out .8`,
t_freight1: `
@set yard dusk
@cast freight 1 .4 -50 sitS
@cast walt -1.6 .8 60 stand
@y freight -.72
@music hub
freight: You didn't have to come out here.
walt: I like the view. Is that a tire?
freight: That's the weight program.
walt: What do you want out of this, Marcus? If it all worked.
freight(=sitS): A door I've got the key to.
> Here. That's the key to the weight room. | +freight,+freight | freight(=stand): ...This is real?//walt: It sticks. Lift and turn.
> Then stay. That's the whole trick. | +freight | freight: People always say it like it's my idea to leave.`,
t_mina1: `
@set yard
@cast mina 1.2 .2 -60 hips
@cast walt -1.6 1.2 70 stand
@music warm
walt: What do you think about, right before you kick?
mina: Soup.
walt: Soup.
mina(shrug): If I think about the kick, I miss. So I plan dinner. Fifty-yarders are usually a stew.
walt: What about the one you missed?
mina: I'd already eaten.
> Keep a cookbook on the sideline. | +mina | mina: I do. It's in the first aid kit.
> You'll get another one that matters. | +mina,xp:mina:60 | mina: I know. I'm saving a really good soup for it.`,
t_ortega1: `
@set gym
@cast ortega 1.4 .4 -60 stand
@cast walt -1.6 1 70 stand
@music hub
ortega: Lucia lost a tooth at breakfast. I heard about it by phone, from the ice bath. I'm thirty-three, Coach. My knees are fifty.
walt: Why do you still do it?
ortega: I promised her a ring. She thinks they come in the cereal.
> I promised somebody a ring too. | +ortega | ortega: You ever get it to her?//walt(down): No.
> Then we'd better get you home early and win late. | +ortega,xp:ortega:60 | ortega: I like the first part.`,
c09: `
@music warm
@set porch
@cast walt -.4 -1.6 0 sit
@sfx door
@cast maggie -3.4 2.2 150 stand
@cast josie -2.2 2.4 160 stand
@cam wide
maggie: My sitter's got the flu and I'm on at seven. It's one night. She's eaten. She'll tell you she hasn't.
walt(=stand): One night's fine.
maggie: Bed at nine. No coffee.
josie: He'd give me coffee?
maggie: He gave me coffee.
@walk maggie -9 4 2.6
@wait 1
@cast josie -2.9 -1.4 0 sit
@cast walt -.4 -1.6 0 sit
@prop josie book
@cam two walt josie
walt: What have you got there?
josie: Grandma's scorebook. She kept every game you ever coached. In pencil. Even preseason.
walt: ...Every one?
josie: There's a little heart next to the ones where you called home after.
@wait 1
walt: How many hearts are there?
josie(=sit): Want me to count?
walt(=sitS): No.
@wait .8
josie: I've been doing the Strays now. You run on first down seventy-one percent of the time. Everybody knows, Grandpa.
walt: Seventy-one.
josie: I'd throw it. Nobody'd expect you to be interesting.
walt: You want a job?
josie: What's it pay?
walt: Coffee.
josie: Deal.
@fx f:josie,+josie,+heart
@fade out .9`,
c10: `
@music warm
@set bus
@cast micah -1.4 -2 80 sit
@cast malik 1.4 -2 -90 sit
@y micah .16
@y malik .16
@cast biscuit 4.2 -2 -90 sit
@y biscuit .16
@cast walt -4.2 -2 90 sit
@y walt .16
@cam wide
@if w_g3
micah: One yard, Coach. They had four tries at one yard.
malik: And the Price brothers said...
micah: No.
malik: I was going to say that.
micah: I know. I've met you.
@else
micah: We almost had them.
malik: Four tries, Coach. It took them all four.
micah: Last month it would've taken one.
@end
walt: Which one of you is Malik?
malik: Depends. Did he do something good?
biscuit: Anybody want the last cheese one?
micah: Me.
malik: Me.
biscuit(shrug): This is how the war started.
@wait .5
* Somewhere past Akron, the back of the bus started singing. It was terrible. {first} turned off his reading light so they wouldn't see him smile.
@cam close walt
@wait 1.2
@fade out 1`,
c11: `
@music villain
@set press rich
@title Chapter 3|Crown City
@cast dex 0 -3 0 sit
@cast sterling 2.6 -2.9 -30 stand
@cast thorne -4 -1.4 40 fold
@cam wide
* Week nine. The schedule makers have a sense of humor.
dana: Coach Malloy, your team is undefeated. Sunday you play the man you replaced. Any feelings?
dex: Coach {last} taught me everything I know.
sterling: Not quite everything.
@sfx crowd
dana: Mr. Sterling, the Strays' whole payroll is less than what you pay Julian Vance to throw a football. Is it a fair fight?
sterling: I never said fair. I said Sunday.
chip: Magnus Thorne! You've got nineteen sacks. What do you say to Theo Banks?
@cam low thorne
thorne: Tell him to pack light.
@fade out .7
@set locker
@cast walt 1.4 .8 -90 fold
@cast rosa -1.4 .8 90 stand
@cam wide
@music hub
rosa: I've watched six of their games. I found a weakness.
walt: What is it?
rosa: The left tackle looks sad.
walt: That's it?
rosa(shrug): I only found one.`,
t_biscuit2: `
@set diner
@cast biscuit -1.5 -2.7 90 sit
@cast walt 1.5 -2.7 -90 sit
@music warm
biscuit: Miss Nell says after I'm done playing I can have the corner. Put an oven in. "Biscuit's Biscuits." Theo said that's too many biscuits, but Theo's young.
walt: When you're done. That's ten years off.
biscuit: Yes, sir. I just like knowing where I'm going to stand.
walt: You nervous about Sunday?
biscuit: Thorne? He's the strongest man I ever saw. I'm going to make him a dozen with cheese.
> You're a strange man, Barnaby. | +biscuit | biscuit: Thank you, sir.
> Stay low and keep your feet. He comes inside. | +biscuit,xp:biscuit:60 | biscuit: Inside. Yes, sir. I'll be standing there.`,
t_josie1: `
@set office
@cast walt 0 -3 0 sit
@cast josie -2.4 1.2 160 stand
@prop josie book
@music warm
josie: Crown City blitzes when it's third and long. Eighty-four percent. So don't have third and long.
walt: That's your advice?
josie: It's good advice.
walt: It's the best I've had all week. What did your mother say about you being here?
josie: She said I could come if my homework's done and if you're nice.
> Am I nice? | +josie | josie: You're getting there. You're like a five.
> What does she say about me? | +josie | josie(shrug): She doesn't. That's how I know she's thinking it.`,
t_flash1: `
@set yard
@cast flash 1.4 .4 -50 flex
@cast walt -1.6 1 70 stand
@music hub
flash: You know what they pay a number one receiver in Crown City, Coach?
walt: I know what it costs him.
flash: My mom cleans two offices and a church. My sister wants to be a dentist. You know what dentist school costs?
walt: No.
flash(shrug): Me neither. I was too scared to look.
> I'll tell you if I ever hear of something better for you. | +flash,+flash | flash: ...For real? Nobody tells you that.
> You're worth more here than you think. | +flash | flash: Yeah. But they don't take that at the bank, Coach.`,
e_biscuit: `
@here
@music sad
@cast biscuit 0 -20.2 90 lie
@y biscuit -.1
@cast theo -1.8 -19.4 110 knee
@cast walt 1.9 -19 -130 knee
@cast thorne 6.4 -21 -80 stand helm
@crowd .02
@sfx whistle
@cam wide
* Thorne came inside. Biscuit was standing there.
theo: Biscuit. Hey. Hey, get up, man. Biscuit?
biscuit(=lie): Coach? Did he get to Theo?
walt: No, son. He never touched him.
biscuit: Okay. That's good, then.
@wait .6
biscuit: Coach, I can't feel my hands.
@wait 1.2
walt: Look at me. Look right here. Breathe with me.
@qte breathe Help him breathe
@if qte
biscuit: That's better. That's... okay. Tell them the ones on the left have cheese.
@else
biscuit: It's all right, Coach. It's all right. You're doing fine.
@end
@cam close theo
* Eighty thousand people went quiet. It was the kindest thing that building ever did.
@wait .8
@fade out 1.2`,
c12: `
@music sad
@set ward night
@cast biscuit 1.2 -1.0 0 lie civ
@cast walt -1.3 -1.6 80 sitS
@cam wide
* Rustwater General. Ten past four in the morning.
@sfx beep
biscuit: They let me wiggle my fingers for the doctor. Ten for ten.
walt: Ten for ten.
biscuit: She said I'm lucky. She said another one like that, and I wouldn't be. She said it real nice.
@wait .6
biscuit: So that's that, I guess.
walt(=sitS): Barnaby...
biscuit: I'm twenty-four. I had it all figured out where I was going to stand.
@wait 1.4
@sfx beep
biscuit: Would you sit a while? You don't have to say anything.
walt: I'm sitting.
@fade out 1
@set ward night
@cast biscuit 1.2 -1.0 0 lie civ
@cast maggie -4 1.6 60 fold
@cast walt -1.6 2 -70 stand
@cam two maggie walt
maggie: You've been here nine hours.
walt: I'm all right.
maggie: I'm not asking. I'm just... noticing.
@wait .7
maggie: You stayed. The whole night. I kept coming by to see if you'd gone.
walt: He asked me to sit.
maggie(down): She asked too, Dad.
@wait 1.6
walt(down): I know it.
maggie: There's coffee at the desk. It's bad.
@walk maggie -9 3 2.2
@wait 1.6
@fade out 1.2`,
c13: `
@music sad
@set locker
@title Chapter 4|One
@cast ortega 1.2 .2 180 sitS
@cast theo -4.6 .2 170 sitS
@cast freight 4.4 .2 190 sitS
@cast mina 6.8 -1 -60 down
@cast micah -7 -1.6 70 down
@cast malik -6 -2.6 60 down
@cast walt 0 -3.2 0 stand
@cam wide
* Week seventeen. One game left. Biscuit's locker still had flour in it.
walt: Foundry Field hasn't seen a win in one thousand, one hundred and six days.
flash: You counted?
walt: My granddaughter did.
walt: I'm supposed to say something about winning. I've got a good one. I've used it four times, and I lost all four.
@wait .5
walt: So I'll tell you about my wife instead.
@cam close walt
walt: Her name was June. She was from here. Third-grade teacher. She came to every home game for thirty-four years, and she didn't like football one bit.
walt: Four years ago this January, she was sick. We had a playoff game in Denver. I asked her, should I go? She said, go on, I'll keep score.
@wait .7
walt: And I went.
@wait 1.2
walt: We won by ten. I called after, like I always did. Maggie picked up.
@wait 1.4
walt(down): I can't tell you the score of any other game I ever won. I know that one. It wasn't worth it. None of them were ever worth one more hour in that room.
@cam wide
walt: So don't win for me. And don't win for Biscuit, he'd be embarrassed. Just look at who's sitting next to you. That's all there is. That's all there ever was.
@wait .8
ortega(=stand): One.
freight(=stand): One what?
ortega: Let's go get one.
theo(=stand): One.
@sfx crowd
@fx +heart,+theo,+ortega
@fade out .8`,
t_theo2: `
@set ward
@cast biscuit 1.2 -1.0 0 lieUp civ
@cast theo -1.3 -1.6 80 sitS
@cast walt -4 1.4 80 stand
@music sad
theo: It was supposed to be me, Coach. He was coming for me.
biscuit: Theo. I've got one job, and I did it. Don't you take that away from me.
theo(=sitS): Okay.
biscuit: And eat something. You look like a coat hanger.
> Throw one for him Sunday. | +theo,+biscuit | theo: Yes, sir.
> He'd do it again. That's what you're worth to him. | +theo,+theo | theo: ...I don't know what to do with that.//biscuit: Complete a pass, dummy.`,
t_rosa2: `
@set gym
@cast rosa 1.3 .6 -70 fold
@cast walt -1.5 1 70 stand
@music hub
rosa: That story. In there. Did you plan that?
walt: No.
rosa: Good. If you'd planned it, I'd have quit.
@wait .5
rosa: My father drove a truck. He missed all of it. Every birthday. He used to say he was doing it for us. I never knew how to tell him we'd have taken less.
> What would you have wanted him to say? | +rosa,+rosa | rosa: "I'm home." That's it. That'd do it.
> I'm sorry, Rosa. | +rosa | rosa(shrug): Win on Sunday. I'll forgive the whole gender.`,
t_maggie1: `
@set diner
@cast maggie -1.5 -2.7 90 sit
@cast walt 1.5 -2.7 -90 sit
@music sad
maggie: Josie told her whole class that you're a five.
walt: I was hoping for a six by Christmas.
maggie: I'm not ready to do this, Dad. The big talk. I want you to know I'm not ready.
walt: All right.
maggie: That's it? All right?
> I'll be here when you are. | +maggie,+maggie | maggie: You've never been anywhere when I was, but... all right.
> I've got nowhere else to be. | +maggie | maggie: Ha. That, I believe.`,
c14: `
@field str DET snow low
@music win
@cast walt 0 -23 0 stand
@cast gus 1.5 -23.2 -40 stand
@cast theo -3.4 -21 40 cheer
@cast freight 3.6 -20.6 -30 flex
@cast ortega -5.6 -22 60 cheer
@cast mina 5.6 -22.4 -40 clap
@cam wide
@crowd 1
@confetti
@sfx horn
* One thousand, one hundred and six days.
chip: They've done it! The Strays have won a home game! Somebody check the calendar! Somebody check on ME!
dana: Chip is crying, folks. I'm not. It's snow.
@cam two gus walt
gus: Listen to that. I'd forgotten it made that noise.
walt: What noise?
gus: The place. When it's happy.
@cast biscuit -8 -24 70 stand
@cam close biscuit
biscuit: I made two hundred. I didn't know how many people come to a win.
@sfx whistle
gus(blow): ...
gus: Everybody's in, Coach. First time in a long time. Everybody's in.
@firework
@wait 1.6
@fade out 1.2`,
c15: `
@music sad
@set lot
@cast flash -.4 1 60 stand civ
@prop flash bag l
@cast walt 2 1.4 -100 stand
@cam wide
* Two days later.
flash: It's four years. It's forty million dollars.
walt: Crown City.
flash: They sent a plane, Coach. It had a cheese plate.
walt: You need my permission?
flash(down): I need you to yell at me. It'd be easier.
@if flash2
walt: I told you that if I heard of something better, I'd tell you. This might be it.
@else
walt: I'm not going to yell at you, Dashawn.
@end
flash: My sister starts in the fall. My mom quit the church job. She sat down. I've never seen her sit down in the daytime.
> Then go. And I'm glad. | +flash,+heart | walt: You did right by them.
> They'll love you till you drop one. | f:flashwarn | flash: Yeah. I know. I've met rich people. I park their cars.
walt: Gus know?
flash: I couldn't. He'd count.
@wait .6
flash: Tell Theo it wasn't about him.
walt: Tell him yourself.
flash(shrug): I'm only fast at one thing, Coach.
@walk flash -12 4 3.4
@wait 1.6
@fx leave:flash
* That night, Gus stood at the gate for a long time before he blew the whistle.
@sfx whistle
@fade out 1.4`,
c16: `
@music hub
@set war
@cast walt -1.6 .8 150 stand
@cast rosa 1.8 .8 -150 fold
@cast josie 0 1.4 180 stand
@prop josie book
@cast nell 4.4 .6 -120 stand
@cam wide
* April. The draft room. It is also the laundry room.
nell: We've got four picks and eleven dollars. Make me proud.
rosa: I've got tape on every one of them.
josie: I've got numbers on every one of them.
walt: What do the numbers say?
josie: That tape is for people who can't do numbers.
rosa(point): I like her.
walt: Find me the ones somebody gave up on too early. They'll be cheap, and they'll be angry.
@fade out .7`
};
