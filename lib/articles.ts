export interface Block {
  h?: string;
  p?: string[];
  list?: string[];
  diagram?: "shell" | "timing" | "cooling" | "burst";
  caption?: string;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string;
  blocks: Block[];
}

export const ARTICLES: Article[] = [
  {
    slug: "how-blastsky-simulates-fireworks",
    title: "How BlastSky Simulates Fireworks: The Physics Explained",
    description:
      "How a fireworks simulator works: launch, burst, drag, gravity, colour cooling, shapes and sound, explained with diagrams from the BlastSky engine.",
    date: "2026-12-09",
    blocks: [
      {
        p: [
          "BlastSky draws fireworks on a flat screen, but the way it moves each spark is based on real ideas from physics. This guide explains what happens inside the simulator, step by step, and why a few simple rules make a show look convincing. It is written for curious visitors, students, and anyone who wants to build something similar.",
          "Everything here describes how BlastSky itself works. It is a simulation for fun and learning, not a guide to making real fireworks.",
        ],
      },
      {
        h: "A shell's journey",
        p: [
          "Each shell starts near the bottom of the screen and climbs to a target height. The climb takes longer for higher shots, so every shell rises at a calm, steady pace. A shell starts fastest and slows as it rises, which is how a real one behaves, because gravity and air slow it down.",
          "A real shell is a dark object, so what you see from the ground is a thin hot streak at the front and a shower of small orange sparks falling away behind it. The simulator draws exactly that, and not a solid glowing line.",
        ],
        diagram: "shell",
        caption: "A simplified cross-section of a real aerial shell and its mortar. The time fuse burns during the climb and sets off the burst charge near the top.",
      },
      {
        h: "The burst: a ball of sparks",
        p: [
          "When the shell reaches its target, the simulator creates a few hundred sparks at that point. Each one is given a direction picked at random on a sphere, and the sphere is then flattened onto your screen. Because a flattened sphere has more points near its edge, the burst looks denser at the rim, just like a real peony.",
          "Each spark also gets a speed that is only slightly different from the others, so the ball looks round but not perfect.",
        ],
        diagram: "burst",
        caption: "Sparks leave the centre fast, slow down because of drag, and curve downward because of gravity.",
      },
      {
        h: "Drag and gravity",
        p: [
          "On every frame, about sixty times a second, each spark's speed is multiplied by a number slightly below one, often around 0.975. That is a simple model of air drag. Fast sparks lose speed quickly and slow ones lose very little, so a spark shoots outward and then seems to glide to almost a stop.",
          "Gravity then adds a small downward push each frame. Willows and kamuro use stronger gravity and longer lifetimes, so their sparks droop into long golden strands. Some shells also shed tiny dust sparks along the path of each spark, which draws the long trails you see on chrysanthemums and willows.",
        ],
      },
      {
        h: "Colour changes as a spark cools",
        p: [
          "A spark's colour depends on how old it is. In the first tenth of its life it is nearly white and very bright, like a freshly lit star. It then takes its main colour, and in the last part of its life it shifts toward a second colour or an orange ember and fades out. A colour-change shell does this on purpose by switching to a new colour halfway through.",
        ],
        diagram: "cooling",
        caption: "A simplified view of one spark's colour over its lifetime.",
      },
      {
        h: "Making shapes",
        list: [
          "Rings are points spaced evenly on a circle, squashed vertically and tilted.",
          "Spirals use two arms that curve outward from the centre.",
          "Dahlias use a petal formula, where the distance from the centre rises and falls six times as you go around.",
          "Peonies, willows and most others use the random sphere described above.",
        ],
      },
      {
        h: "Why shapes need identical sparks",
        p: [
          "When we first built the shaped bursts, every spark got a little random variation in speed, drag and lifetime. The outlines smeared into blobs. To keep a ring or a spiral clean, every spark in those bursts now gets exactly the same speed, drag and life, and gravity is weakened so the shape holds for longer. This is also true of real shaped shells, where the stars must behave in the same way.",
        ],
      },
      {
        h: "Light first, then sound",
        p: [
          "Light arrives almost instantly, but sound travels at roughly 340 metres per second, which is about three seconds for every kilometre. A real burst a kilometre away booms about three seconds after you see it.",
          "BlastSky does not wait that long. It delays the boom by a fraction of a second, between about 0.06 and 0.28 seconds, and it uses a longer delay for higher bursts. It is not real distance, but it is enough to feel right without making you wait.",
        ],
        diagram: "timing",
        caption: "Why you see the flash before you hear the boom.",
      },
      {
        h: "Smoke, flashes and wind",
        p: [
          "After each burst a few soft grey puffs appear. They grow slowly, drift sideways on a gentle wind that changes over time, and fade within a few seconds. At the moment of a burst, a brief white flash lights the sky, and a few very fast white sparks mark the instant the shell opens. The smoke is drawn at a lower resolution, because it is soft and does not need to be sharp.",
        ],
      },
      {
        h: "Keeping it smooth",
        p: [
          "A busy moment can have several thousand sparks on screen. Drawing each one with its own style was slow, so BlastSky groups sparks by colour and draws each group together. In our own headless test of a busy scene, the number of drawing calls per frame fell from about 920 to about 20. That test measures drawing calls, not the frame rate on a real phone, so results on your device may differ.",
          "If a device slows down, the simulator reduces the decorative sparks and slightly shrinks the bursts, and it reserves room so that a shell always opens.",
        ],
      },
      {
        h: "What the simulation leaves out",
        list: [
          "It is two-dimensional. There is no moving camera, and distance is only suggested.",
          "It does not model chemistry, so colours are chosen, not calculated.",
          "Wind affects the smoke but not the flight of the shells.",
          "Sizes and timing are tuned to look good, not measured from real displays.",
        ],
      },
    ],
  },
  {
    slug: "building-blastsky-what-we-changed",
    title: "Building BlastSky: What We Changed and Why",
    description:
      "Notes from building a browser fireworks simulator: the launch trails, empty bursts, distorted shapes, smoke and speed problems we found, and how we fixed them.",
    date: "2026-12-09",
    blocks: [
      {
        p: [
          "BlastSky is a small independent project. It began as a simple page where rockets burst on a dark canvas, and it became more detailed through repeated testing and feedback. This is a log of the problems we found along the way and how we fixed them. We hope it is useful to anyone building something similar, and it explains why the show looks the way it does.",
        ],
      },
      {
        h: "Rockets looked like pen strokes",
        p: [
          "The first rockets climbed as a thick, smooth, solid line. It looked more like a laser than a firework. A real shell is mostly invisible, and what you see is a thin hot streak and a shower of small sparks. We replaced the thick line with a hairline streak and a tail of falling orange sparks.",
        ],
      },
      {
        h: "Shells launched too fast",
        p: [
          "On a full-screen display, the early shells reached a top speed of about 1,800 pixels per second, which looked like a blur. We made the climb time depend on the height and slowed the whole launch, so the same shell now tops out at about 730 pixels per second at the default setting. There is also a Launch menu for visitors who want it slower or faster.",
        ],
      },
      {
        h: "Some shells did not blast",
        p: [
          "At busy moments, some shells opened with almost no sparks. The cause was a limit on the number of sparks, which the rocket tails could use up before a burst needed the room. When we lowered the limit in a stress test, four of thirteen shells opened empty. Bursts can now always use reserved space, and the same test gave no empty shells.",
        ],
      },
      {
        h: "Shapes lost their outline",
        p: [
          "Rings, spirals and similar shapes were smeared, because every spark had a small random speed and lifetime. The fix was to give every spark in those shapes identical values. The spiral was also drawn as rings by mistake, so we rebuilt it as two curved arms.",
        ],
      },
      {
        h: "The smoke became a yellow blob",
        p: [
          "Our first smoke grew for ten seconds or more and was lit by every burst, until it turned into a large yellow cloud. We made the puffs smaller, shorter-lived and unlit, so the smoke is now a faint haze that clears within a few seconds.",
        ],
      },
      {
        h: "Lag and slow-motion bursts",
        p: [
          "Drawing every spark on its own was slow, and when frames got slow the whole show slowed down as well. We grouped sparks by colour and drew them together, and allowed longer time steps so a slow frame no longer slows a burst. In a headless test of a busy scene, the drawing calls per frame fell from about 920 to about 20, and the script time per frame from about 1.4 to about 0.5 milliseconds. These are test numbers, not real frame rates.",
        ],
      },
      {
        h: "Making it easier to use",
        list: [
          "Pressing Space or Enter launches a shell, so the simulator works without a mouse or touch screen.",
          "If your device asks for reduced motion, the automatic show stays off until you start one.",
          "A warning about bright flashes and loud booms appears before the show starts.",
          "A City menu adds famous skylines behind the fireworks.",
        ],
      },
      {
        h: "What we still want to improve",
        list: [
          "More testing on a wide range of phones and tablets.",
          "More shell types, and better ways to build your own show.",
          "More depth in the sky, so distance feels more natural.",
          "More guides that are accurate, useful and written with care.",
        ],
      },
      {
        p: [
          "If you notice a bug, an error in a guide, or an idea you would like to see, please tell us through the contact page. Feedback like this is how most of the changes above started.",
        ],
      },
    ],
  },
  {
    slug: "how-fireworks-work",
    title: "How Fireworks Work: Inside an Aerial Shell",
    description:
      "A plain-language look inside an aerial firework shell: the stars, burst charge, fuse and lift charge, and why you see the flash before the boom.",
    date: "2026-10-10",
    blocks: [
      {
        p: [
          "Every big firework you see in the sky starts as a small, carefully packed ball or cylinder called a shell. A shell is basically a delivery system: it carries glowing pellets high into the air, then opens at exactly the right moment. Understanding what is inside makes every show more fun to watch.",
        ],
      },
      {
        h: "The parts of a shell",
        list: [
          "The casing: a strong shell of layered paper or cardboard that holds everything together until it bursts.",
          "The stars: small pellets that burn with colour and light. These are what you actually see glowing in the sky.",
          "The burst charge: a powder packed in the middle or around the stars. When it ignites it breaks the casing open and throws the stars outward.",
          "The time fuse: a slow-burning fuse that sets how long the shell flies before it bursts.",
          "The lift charge: a separate charge at the bottom that fires the shell out of its tube, called a mortar.",
        ],
      },
      {
        h: "From launch to burst",
        p: [
          "At launch, the lift charge is lit and burns very fast. The gas it makes pushes the shell out of the mortar and up into the sky. At the same time, the flame lights the time fuse. The fuse burns while the shell climbs, and it is timed so that the shell reaches near its highest point before the burst charge goes off.",
          "When the burst charge ignites, it splits the casing and throws the stars out in every direction. The stars catch fire from the same flame, glow, and travel outward until they slow down in the air and fall under gravity.",
        ],
      },
      {
        h: "How the pattern is made",
        p: [
          "The shape you see depends on how the stars are arranged inside the shell. Stars packed evenly around a central charge make a round ball. Stars arranged in a ring make a ring. Smaller shells packed inside the main shell can create a second burst, or a different coloured core. Makers plan these layouts very carefully so the burst opens evenly.",
        ],
      },
      {
        h: "Why you see the flash before you hear the boom",
        p: [
          "Light travels almost instantly, while sound moves at roughly 340 metres per second, which is about 1,100 feet per second. If you hear the boom three seconds after the flash, you are roughly one kilometre, or a little over half a mile, from the burst. This is also why the sound seems to arrive late at big displays, and why the very first sparks look silent.",
        ],
      },
      {
        h: "Shell sizes and how high they go",
        p: [
          "Shells are measured by their diameter, usually in inches or millimetres. A bigger shell holds more stars and more burst charge, so it climbs higher and opens much wider. Small shells make a modest burst fairly low in the sky, while the largest shells used at big displays burst far higher and spread across a huge part of the sky. That is why crews place the largest shells furthest from the crowd.",
        ],
      },
      {
        h: "How modern shows are fired",
        p: [
          "Most professional displays no longer rely on a person lighting each fuse with a flame. Instead, each shell has an electric igniter wired to a control board, and a computer fires them in a planned order. This lets the crew stand at a safe distance and time every burst to the fraction of a second, which is how shows are matched to music.",
        ],
      },
      {
        h: "Why smoke hangs in the sky",
        p: [
          "The powder that lifts and bursts a shell makes a lot of smoke. On a still night it can hang over the show and block the view, and on a windy night it drifts away quickly. Smoke is also why later bursts sometimes look softly lit from behind: the flash of each new burst lights the cloud left by the one before it.",
        ],
      },
    ],
  },
  {
    slug: "types-of-fireworks-explained",
    title: "Types of Fireworks: Peony, Willow, Kamuro and More",
    description:
      "A simple guide to common firework effects, from peonies and chrysanthemums to willows, brocades, kamuro, crossettes and pistils.",
    date: "2026-10-10",
    blocks: [
      {
        p: [
          "Fireworks fans use special names for the different bursts. Once you know them, you can pick out each effect in the sky. Here are the main ones you will see at displays and on BlastSky.",
        ],
      },
      {
        h: "Peony",
        p: [
          "A peony is a round ball of bright stars with no tails. The stars glow evenly in all directions, like the petals of the flower. It is the classic shape that most people picture when they think of a firework.",
        ],
      },
      {
        h: "Chrysanthemum",
        p: [
          "A chrysanthemum looks like a peony, but each star leaves a trailing tail of sparks behind it. The tails curve slightly as the stars slow down, so the burst looks like the fine, curling petals of the flower.",
        ],
      },
      {
        h: "Willow and kamuro",
        p: [
          "Willow shells use heavy, long-burning gold stars that burst outward, then droop and fall in long, glowing strands, like the branches of a weeping willow. Kamuro is the Japanese name for a very large, rich version of this effect, with thick golden trails that hang in the sky for several seconds.",
        ],
      },
      {
        h: "Brocade",
        p: [
          "A brocade looks like a golden shower of glittering sparks that arch outward and drift down. The sparks often twinkle as they fall, which gives the effect a woven, shimmering look.",
        ],
      },
      {
        h: "Pistil and colour change",
        p: [
          "A pistil shell has a smaller burst of a different colour in the centre of the main burst, like the centre of a flower. A colour-change shell has stars that begin in one colour and switch to another while they are still flying.",
        ],
      },
      {
        h: "Crossette, ring and palm",
        list: [
          "Crossette: bright stars that split into several smaller stars part-way through their flight, making a pattern of crossing lines.",
          "Ring: stars arranged in a circle, which looks like an oval or a full ring depending on the angle you see it from.",
          "Palm: thick, rising stars with heavy trails that arch out and down, like the fronds of a palm tree.",
        ],
      },
      {
        h: "Crackle, strobe and others",
        p: [
          "Crackle stars end with many tiny bangs. Strobe stars blink on and off as they fall. Comets are large single stars that fly out with long tails. Many displays mix all of these together so each burst feels different.",
        ],
      },
      {
        h: "A quick guide to spotting them",
        list: [
          "Round ball of dots with no tails: peony.",
          "Round ball where every dot has a curling tail: chrysanthemum.",
          "Long gold strands drooping down like a weeping tree: willow, or kamuro if it is huge and heavy.",
          "Glittering gold that arches out and twinkles as it falls: brocade.",
          "A different coloured centre inside the burst: pistil.",
          "Lines that split and cross: crossette.",
          "Dots that blink on and off: strobe.",
        ],
      },
      {
        h: "Easy mix-ups",
        p: [
          "The most common mix-up is between a peony and a chrysanthemum. Look for tails: if the stars leave streaks behind them, it is a chrysanthemum. Willow and brocade are also easy to confuse. A willow droops in long, soft strands, while a brocade tends to look more sparkly and arched. Even experts sometimes disagree, so do not worry about being perfect.",
        ],
      },
      {
        h: "Aerial shells, cakes and ground effects",
        p: [
          "Not every firework is a shell fired high into the sky. An aerial shell is launched from a tube called a mortar and bursts at height. A cake, also called a barrage, holds many small tubes that fire one after another from a single fuse. Ground effects such as fountains, wheels and sparklers stay at ground level and throw sparks or spin. A large display usually mixes all three.",
        ],
      },
      {
        h: "How shapes are made",
        p: [
          "A round burst comes from stars packed evenly around a central charge. A shaped shell arranges its stars in a pattern, for example in a ring, so they fly out in that outline. Clean shapes are hard to make, because every star has to leave at the same speed and burn the same way, and the shell can turn a little in flight. That is why a perfect ring or heart in the sky is a sign of skilled work.",
        ],
      },
      {
        h: "Layers and sequences",
        p: [
          "Some shells have several chambers that burst one after another, so a single shell can make two or three different effects. Designers also think about rhythm: slow, large shells, a run of quick small ones, and then a finale where many shells fire together. Knowing the effect names helps you notice this pattern the next time you watch a show.",
        ],
      },
      {
        h: "What looks best from far away",
        p: [
          "Large, bright effects such as peonies, willows and kamuro are easy to see from a distance. Fine details such as glitter, crackle and small strobes are best enjoyed closer. If you watch from far away, expect the long gold effects to give you the most impressive view.",
        ],
      },
    ],
  },
  {
    slug: "fireworks-colours-explained",
    title: "Fireworks Colours: What Makes Red, Green and Blue",
    description:
      "How firework colours are made: the metals behind red, orange, yellow, green and blue, why blue is hardest, and what makes white and gold sparks.",
    date: "2026-10-10",
    blocks: [
      {
        p: [
          "The colours in fireworks come from chemistry. When certain metal compounds are heated until they glow, they give off light of a particular colour. This is the same effect that gives a gas flame a green or orange tint when some salts fall into it. Here is a simple overview.",
        ],
      },
      {
        h: "The main colour makers",
        list: [
          "Red: compounds of strontium.",
          "Orange: compounds of calcium.",
          "Yellow: compounds of sodium, which burns bright yellow and can easily wash out other colours.",
          "Green: compounds of barium.",
          "Blue: compounds of copper, which is the hardest colour to get right.",
          "Purple: made by mixing a red-making and a blue-making compound.",
        ],
      },
      {
        h: "Why blue is so difficult",
        p: [
          "A rich blue needs the copper compound to stay at a fairly narrow range of temperatures. If the star burns too hot, the colour breaks down and turns pale. If it burns too cool, it is too weak to see. Making a deep, pure blue that holds its colour has long been one of the hardest challenges for firework makers, which is why a really good blue burst gets a special reaction from the crowd.",
        ],
      },
      {
        h: "White, silver and gold",
        p: [
          "Bright white and silver sparks come from burning metals such as aluminium, magnesium or titanium. They make very hot, bright sparks that can also add flashes and strobe effects. Gold sparks come from slower-burning materials such as charcoal or iron, which glow orange-gold as they fall. That is why willow and brocade effects look golden.",
        ],
      },
      {
        h: "Why colours change as sparks fall",
        p: [
          "Even a single star changes appearance as it burns. It begins white-hot and very bright, then settles into its main colour, and finally dims toward a red-orange ember as it cools. BlastSky copies this on screen, so you can watch the stars cool as they fall.",
        ],
      },
      {
        h: "Why colours look different from the ground",
        p: [
          "Colours can look different depending on where you stand. Distance, smoke, haze and the light from the city behind a burst all change how bright and how pure a colour looks. A deep blue that looks perfect on a dark, clear night can look pale in a hazy sky. Pale colours also show up less against the bright flash of a white or gold burst next to them.",
        ],
      },
      {
        h: "Why yellow can take over",
        p: [
          "Sodium makes a very strong yellow-orange light. Even a tiny amount of sodium in a mixture can add a yellow tint to other colours, so makers have to keep their ingredients very clean when they want a pure red, green or blue. This is one reason clean colours are a sign of high-quality work.",
        ],
      },
      {
        h: "A note about safety",
        p: [
          "Making fireworks is dangerous and is tightly regulated. This page is only a general explanation of why fireworks look the way they do. Only trained, licensed professionals should make or handle them.",
        ],
      },
      {
        h: "The idea comes from flame tests",
        p: [
          "If you have done a flame test in a chemistry lesson, you have seen the basic idea. When certain metal compounds are heated in a flame, they give off light in a colour that is typical for that metal. Heat gives the atoms extra energy, and they release it as light of particular wavelengths. Firework makers use the same effect on a much larger scale, with the metal compounds packed into the stars.",
        ],
      },
      {
        h: "Heat and chemistry have to match",
        p: [
          "A star is more than a coloured powder. It also needs fuel to burn and an ingredient that helps the colour appear strongly. Makers often include a chlorine-containing material, which helps form the molecules that glow in the right colour. Each colour works best within a certain range of temperatures, so a good star is a balance. This is part of the reason pure, deep colours are harder to make than bright, simple ones.",
        ],
      },
      {
        h: "How your eyes see the colours",
        p: [
          "Our eyes are not equally sensitive to every colour in low light, and a bright background makes pale colours harder to see. A deep blue can look faint next to a bright white burst, while gold and white stand out easily. If one colour looks weaker than the others, that is partly how eyes and the night sky work, and not necessarily a fault in the firework.",
        ],
      },
    ],
  },
  {
    slug: "fireworks-safety-tips",
    title: "Fireworks Safety Tips for Families and Pets",
    description:
      "Practical firework safety tips: why public displays are safest, rules if fireworks are legal near you, handling duds, and keeping children and pets safe.",
    date: "2026-10-10",
    blocks: [
      {
        p: [
          "Fireworks are beautiful, but they cause burns, eye injuries and fires every year. The safest way to enjoy them is to watch a show run by trained professionals. If you do use consumer fireworks, make sure they are legal where you live and follow these basic rules.",
        ],
      },
      {
        h: "The safest choice: watch a public display",
        p: [
          "Professional displays are planned, permitted and fired from a safe distance by trained crews. You get bigger and better effects, and you can enjoy the show with no risk to yourself. This is the option we recommend for families.",
        ],
      },
      {
        h: "If you use consumer fireworks",
        list: [
          "Check your local laws first. Rules about what is allowed, and when, vary widely.",
          "Read and follow the instructions on every item.",
          "Only an adult who is sober should light fireworks.",
          "Use them outdoors on a flat, open area, away from buildings, trees, dry grass and vehicles.",
          "Keep a bucket of water or a garden hose close by.",
          "Light one at a time, and move away right after lighting.",
          "Never hold a lit firework, and never aim one at a person, an animal or a building.",
          "Wear eye protection, and keep spectators well back.",
        ],
      },
      {
        h: "Duds and leftovers",
        p: [
          "If a firework does not go off, do not go back to it or try to relight it. Wait a good while, then soak it in water and follow the guidance on its packaging for disposal. Never carry fireworks in your pockets.",
        ],
      },
      {
        h: "Sparklers",
        p: [
          "Sparklers look harmless, but they burn at about 1,100 degrees Celsius, or about 2,000 degrees Fahrenheit. They cause many injuries to young children. Keep young children away from them, give older children one at a time, and place the used wire in a bucket of water.",
        ],
      },
      {
        h: "Pets, children and noise",
        list: [
          "Keep pets indoors in a quiet room, with the curtains closed and some background sound playing.",
          "Make sure pets are wearing identification, in case they bolt.",
          "Use ear protection for young children and for anyone sensitive to noise.",
          "Warn neighbours and people with health issues, and think about veterans and others who can find loud bangs distressing.",
        ],
      },
      {
        h: "A quick checklist before the night",
        list: [
          "Confirm the fireworks are legal where you live and where you plan to use them.",
          "Choose an open, flat, clear area and check the wind. Do not use fireworks in strong wind.",
          "Fill a bucket of water and keep a hose or extinguisher close by.",
          "Agree who is in charge, and keep everyone else well back.",
          "Tell neighbours in advance, and keep the noise within the local rules.",
          "Plan how you will clear up afterwards, once everything has cooled and been soaked.",
        ],
      },
      {
        h: "If someone is hurt",
        p: [
          "This is general information, not medical advice. For a burn, cool it under cool running water for at least ten minutes, do not use ice, and get medical help for anything serious. If clothing catches fire, the person should stop, drop to the ground and roll. If anyone is hit in the eye, they should not rub it, and should get emergency medical care straight away. Call your local emergency number whenever you are unsure.",
        ],
      },
      {
        h: "Weather and wind",
        list: [
          "Do not use fireworks in strong wind, because burning pieces can travel a long way.",
          "Avoid dry grass, woods and dry weather when fire risk is high, and follow any fire bans.",
          "Rain can make lighting unreliable and can leave you with more duds.",
          "Check which way the wind blows before you choose where people stand.",
        ],
      },
      {
        h: "Buy only legal, labelled products",
        p: [
          "Buy from licensed sellers, and choose products with clear labels that show the safety distance and the instructions. Avoid unlabelled or homemade items, and never take fireworks apart or combine them. Products that are cheap and unmarked are the ones most likely to behave in an unexpected way.",
        ],
      },
      {
        h: "After the show",
        list: [
          "Wait a good while before you go near any firework that did not fire.",
          "Soak spent fireworks and duds in a bucket of water, and follow the disposal advice on the label or from your local authority.",
          "Check the area for debris, and keep children and pets away until it is cleared.",
          "Put the used items in a metal container, not an indoor bin, until they are fully cold.",
        ],
      },
      {
        h: "Alcohol and fireworks do not mix",
        p: [
          "The person who lights fireworks needs a clear head. Anyone who has been drinking should stay well back, and a sober adult should take charge.",
        ],
      },
    ],
  },
  {
    slug: "festival-fireworks-guide",
    title: "Festival Fireworks Around the World",
    description:
      "The biggest festivals that use fireworks, from New Year and Diwali to Independence Day and Bonfire Night, plus tips for watching and photographing a show.",
    date: "2026-10-10",
    blocks: [
      {
        p: [
          "Fireworks are part of celebrations in almost every part of the world. Here are some of the best-known occasions, followed by simple tips for watching and photographing a display. Dates for some festivals change every year, so check a calendar for the current one.",
        ],
      },
      {
        h: "Festivals with fireworks",
        list: [
          "New Year: cities around the world mark midnight with shows, from big harbour displays to local fireworks in town squares.",
          "Diwali: the Festival of Lights, celebrated by Hindus, Sikhs, Jains and some Buddhists, falls in autumn and uses lamps, lights and, in many places, fireworks. Some cities restrict fireworks because of air quality, so check local rules.",
          "Lunar New Year: celebrated across East and Southeast Asia, where loud firecrackers have long been used to welcome the new year and chase away bad luck.",
          "Independence Day in the United States, on 4 July, is famous for fireworks shows in towns across the country.",
          "Canada Day, on 1 July, and Bastille Day in France, on 14 July, also feature large displays.",
          "Bonfire Night in the United Kingdom, on 5 November, combines bonfires and fireworks.",
        ],
      },
      {
        h: "Tips for watching",
        list: [
          "Arrive early to find a good spot with a clear view of the sky.",
          "Choose a position upwind of the smoke, so your view stays clear.",
          "Bring ear protection for children, and something warm to sit on.",
          "Check the exact start time and the weather, since shows can be delayed in strong wind or rain.",
        ],
      },
      {
        h: "Tips for photographing fireworks",
        list: [
          "Use a tripod or rest your camera on something steady.",
          "Use a slow shutter speed of a few seconds, so the trails draw out into streaks.",
          "Set a low ISO, and a mid-range aperture, so the bright bursts do not wash out.",
          "Focus manually, set to infinity, so the camera does not hunt in the dark.",
          "Use a timer or remote so pressing the button does not shake the camera.",
          "Include some of the skyline or landscape for scale.",
        ],
      },
      {
        h: "A short history",
        p: [
          "Fireworks began in China, after people discovered black powder, and were used in celebrations and ceremonies for many centuries. The craft then spread along trade routes to the rest of Asia, the Middle East and Europe, where makers added new colours and larger shells. Today the tradition is shared around the world, and many families have a favourite festival that is not complete without fireworks.",
        ],
      },
      {
        h: "Being a considerate spectator",
        list: [
          "Take your litter home, and keep to the marked paths and viewing areas.",
          "Keep noise down late at night, and be aware that some neighbours, animals and people find loud bangs upsetting.",
          "Respect local rules, because some places limit fireworks to protect air quality, wildlife or fire safety.",
          "Leave plenty of time to travel home, since roads near large shows get crowded.",
        ],
      },
    ],
  },
  {
    slug: "host-a-virtual-fireworks-display",
    title: "Host a Virtual Fireworks Display at Home or a Party",
    description:
      "How to run a virtual fireworks display at home or a party: set up the screen and sound, plan a short show with a countdown, and ideas for any occasion.",
    date: "2026-10-13",
    blocks: [
      {
        p: [
          "A virtual fireworks display gives you the excitement of a show with none of the risk, smoke or noise complaints. It works for a quiet family evening, a birthday, a New Year's Eve gathering or a call with relatives who live far away. Here is how to set one up with a free fireworks simulator such as BlastSky.",
        ],
      },
      {
        h: "What you need",
        list: [
          "A screen: the bigger the better. A laptop works, and a TV is even better.",
          "Speakers: the booming sound is half the fun, so use speakers or a sound bar if you can.",
          "A dark room: close the curtains or dim the lights so the bursts stand out.",
          "A web browser and an internet connection. There is nothing to download or install.",
        ],
      },
      {
        h: "Getting it onto the big screen",
        p: [
          "You can connect a laptop to a television with an HDMI cable, or use your browser's cast option if your television supports it. Once it is on the screen, use the Full screen button so the sky fills the display. Before your guests arrive, press Start once and check that the sound plays at a comfortable volume.",
        ],
      },
      {
        h: "Plan a short programme",
        p: [
          "A good show has a beginning, a build-up and a finale. Here is a simple plan that takes about ten minutes:",
        ],
        list: [
          "Start with the Today's show button for a ready-made show that builds up slowly.",
          "Let everyone take a turn tapping the sky to launch a shell of their choice, using the Tap shell menu to pick a type.",
          "For a special moment, type a message such as a name or a wish and press Write in sky.",
          "Finish with the Finale or the Grand show, which ends with a big barrage.",
        ],
      },
      {
        h: "Ideas for different occasions",
        list: [
          "New Year's Eve: choose the New Year theme and use the Countdown button, which counts from ten and ends with a message and a finale.",
          "Diwali: pick the Diwali gold theme for warm golden bursts.",
          "Birthdays: write the birthday person's name in the sky, and save a photo of it.",
          "Long-distance celebrations: use Share greeting to send a link, so a friend sees your message written in their own sky.",
          "Children's parties: let each child choose a shell type and see who can find the biggest burst.",
        ],
      },
      {
        h: "Tips for children and pets",
        p: [
          "A virtual show is much gentler than real fireworks, but the booms can still surprise young children and some pets. Turn the volume down a little at first, sit close to the children, and keep pets in a calm room if loud noises upset them.",
        ],
      },
      {
        h: "A safe alternative",
        p: [
          "If fireworks are not allowed where you live, or the weather is bad, or you simply do not want the risks, a virtual display is a good alternative. For real fireworks, the safest choice is always a public show run by trained professionals. Our guide to fireworks safety has more tips.",
        ],
      },
    ],
  },
  {
    slug: "diwali-fireworks-guide",
    title: "Diwali Fireworks: Meaning, Traditions and Greener Ideas",
    description:
      "What Diwali celebrates, how families mark the festival of lights, why fireworks are part of it, and gentler ways to celebrate, including a virtual show.",
    date: "2026-10-18",
    blocks: [
      {
        p: [
          "Diwali, also called Deepavali, is the festival of lights. It is celebrated by hundreds of millions of people around the world each autumn. The date changes every year because it follows a lunar calendar, but it usually falls between October and November. Homes are filled with lamps, families gather, sweets are shared, and in many places the night sky is lit with fireworks.",
        ],
      },
      {
        h: "What Diwali celebrates",
        p: [
          "Diwali means different things in different communities, but the heart of it is the victory of light over darkness and good over evil. Many Hindus link the festival to the return of Rama to Ayodhya, or to the goddess Lakshmi, who is associated with prosperity. Jains observe the day as a remembrance of Mahavira's liberation. Sikhs mark Bandi Chhor Divas, which remembers the release of Guru Hargobind. Some Buddhist communities in Nepal also take part.",
        ],
      },
      {
        h: "How families celebrate",
        list: [
          "Lighting rows of small oil lamps called diyas, as well as lanterns and electric lights.",
          "Drawing colourful patterns called rangoli at the door of the home.",
          "Cleaning and decorating the house, and wearing new clothes.",
          "Offering prayers, especially on the main evening of the festival.",
          "Sharing sweets and gifts, and visiting family and friends.",
          "Setting off sparklers and fireworks, or watching a community display.",
        ],
      },
      {
        h: "Why fireworks are part of Diwali",
        p: [
          "Bright lights and loud celebration are a long tradition of the festival. For many families, the glow and the noise mean joy and a welcome to good fortune. Children in particular love sparklers and the bright colours of the evening sky.",
        ],
      },
      {
        h: "Air quality, noise and safety",
        p: [
          "In recent years, many cities have raised concerns about smoke, noise and fire risks around Diwali. Smoke can add to air pollution and is hard on people with breathing problems, and the loud bangs can frighten pets, children and elderly people. Some places restrict or limit fireworks, and India has promoted so-called green crackers, which are designed to reduce emissions and noise. Rules vary from place to place, so always check what is allowed where you live, and read our fireworks safety guide before using anything at home.",
        ],
      },
      {
        h: "Greener ways to celebrate",
        list: [
          "Watch a public display run by trained professionals, instead of lighting your own.",
          "Fill your home with diyas, lanterns and LED string lights.",
          "Host a virtual fireworks show. On BlastSky, choose the Diwali gold theme for warm golden bursts.",
          "Write a greeting such as Shubh Deepavali in the sky, and send the link to relatives who live far away.",
          "Keep pets in a quiet room, and give them something comforting to chew.",
        ],
      },
      {
        h: "A happy Diwali, wherever you are",
        p: [
          "However you celebrate, the spirit of the festival is warmth, family and light. If you cannot be with loved ones this year, a shared greeting link can make the distance feel smaller.",
        ],
      },
    ],
  },
  {
    slug: "new-years-eve-fireworks-around-the-world",
    title: "New Year's Eve Fireworks Around the World",
    description:
      "How the new year travels around the world, which cities are famous for midnight fireworks, New Year traditions, and tips for watching in person or at home.",
    date: "2026-10-18",
    blocks: [
      {
        p: [
          "At midnight on New Year's Eve, cities around the world mark the moment with fireworks. Because of time zones, the new year does not arrive everywhere at once. It begins in the Pacific and then travels westward around the planet, so you can follow celebrations for about a day.",
        ],
      },
      {
        h: "How the new year travels",
        p: [
          "The world's time zones stretch across about 26 hours, from the earliest places in the Pacific to the last. Small island nations in the Pacific are among the first to welcome the new year. Large cities in Australia and Asia follow, then Europe and Africa, and finally the Americas. That is why people in one country can already be sharing photos of fireworks while others are still eating dinner.",
        ],
      },
      {
        h: "Famous New Year displays",
        p: [
          "These are long-running traditions, but organisers can change, shorten or cancel shows, so always check the plans for the current year.",
        ],
        list: [
          "Sydney: fireworks over the harbour, with the Harbour Bridge and Opera House as the backdrop.",
          "London: a show along the River Thames near the London Eye, usually with ticketed viewing areas.",
          "Dubai: displays around the Burj Khalifa, the world's tallest tower.",
          "Edinburgh: the Hogmanay street party, with fireworks above the castle.",
          "Rio de Janeiro: a huge beach party on Copacabana, where many people wear white.",
          "Taipei: fireworks launched from the sides of the Taipei 101 tower.",
        ],
      },
      {
        h: "Traditions beyond fireworks",
        list: [
          "Spain: eating twelve grapes, one with each stroke of midnight, for good luck in the new year.",
          "Japan: temple bells are rung 108 times to clear away worldly worries.",
          "Scotland: singing Auld Lang Syne with arms linked in a circle.",
          "Many countries: making resolutions, a midnight toast and a countdown out loud.",
        ],
      },
      {
        h: "Tips for watching in person",
        list: [
          "Arrive early. The best spots fill up hours ahead of the show.",
          "Plan your journey home before you go, since public transport is crowded afterward.",
          "Dress warmly and wear comfortable shoes.",
          "Agree a meeting point in case you are separated in the crowd.",
          "Bring ear protection for children, and check the weather forecast.",
        ],
      },
    ],
  },
  {
    slug: "how-to-photograph-fireworks",
    title: "How to Photograph Fireworks on a Phone or Camera",
    description:
      "Practical tips for photographing fireworks: preparing before the show, simple phone settings, starting camera settings, composition and common mistakes.",
    date: "2026-10-18",
    blocks: [
      {
        p: [
          "Fireworks are fast, bright and happen in the dark, which makes them tricky to photograph. The good news is that a few simple habits make a big difference. This guide covers both phones and cameras.",
        ],
      },
      {
        h: "Before the show",
        list: [
          "Arrive early and pick a spot with a clear view and, if you like, an interesting foreground such as a skyline, a bridge or water.",
          "Check which way the wind blows, and stand upwind so smoke does not drift into your shot.",
          "Bring a tripod or something steady to rest on, and a fully charged battery.",
          "Wipe your lens clean. A smudge turns every burst into a blur.",
        ],
      },
      {
        h: "On a phone",
        list: [
          "Turn the flash off. It cannot reach the sky and only spoils the exposure.",
          "Use night mode if your phone has it, and keep the phone as still as you can.",
          "Tap the sky to set focus, then hold to lock it. If the bursts look too bright, lower the exposure slider a little.",
          "Try video as well. You can pull still frames from it afterward.",
          "On some phones, a long-exposure option turns a live photo into a streaky light trail.",
          "Avoid digital zoom, which makes the picture grainy. Move closer or crop later.",
        ],
      },
      {
        h: "On a camera: a starting point",
        p: [
          "Every show and every camera is different, so treat these as starting values and adjust after a few test shots.",
        ],
        list: [
          "Use manual mode, and put the camera on a tripod.",
          "Set a low ISO, such as 100 to 200.",
          "Choose a mid-range aperture, such as f/8 to f/11.",
          "Try a shutter speed of two to six seconds, so the trails of the burst draw out.",
          "Switch to manual focus and set it to a distant light or to infinity.",
          "Use a timer or a remote, so pressing the button does not shake the camera.",
          "Shoot in RAW if you can, so you can recover details later.",
        ],
      },
      {
        h: "Composition tips",
        list: [
          "Include some of the landscape so the bursts have a sense of scale.",
          "Leave empty sky above the skyline, because bursts can rise higher than you expect.",
          "Try both horizontal and vertical shots.",
          "For several bursts in one frame, keep the shutter open and cover the lens with a black card between bursts.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "A shutter open for too long turns the sky white.",
          "Hand-held shots come out blurry and shaky.",
          "Autofocus hunts in the dark and misses the burst.",
          "Spending the whole show looking at the screen, so you miss the display.",
        ],
      },
    ],
  },
  {
    slug: "history-of-fireworks",
    title: "The History of Fireworks: Ancient China to Today",
    description:
      "A short history of fireworks, from bamboo crackers and gunpowder in China to Renaissance Europe, the arrival of colour, and today's computer-timed shows.",
    date: "2026-10-18",
    blocks: [
      {
        p: [
          "Fireworks are among the oldest forms of entertainment still enjoyed in much the same way. The story starts in China and travels across the world over many centuries. Some dates are debated by historians, so the dates here are approximate.",
        ],
      },
      {
        h: "Bamboo and the first bangs",
        p: [
          "Long before gunpowder, people in China threw green bamboo stalks into fires. As the air inside the hollow sections heated and expanded, the bamboo burst with a loud crack. The sound was believed to scare away evil spirits, and the habit became part of celebrations such as the New Year. The idea of using noise to drive away bad luck is still part of festivals today.",
        ],
      },
      {
        h: "Gunpowder is discovered",
        p: [
          "Historians believe that Chinese alchemists, who were searching for an elixir of life, discovered gunpowder around the ninth century. It is a mixture of saltpetre, sulphur and charcoal. Packed into paper or bamboo tubes, it gave a much louder bang than bamboo alone, and these tubes became the first firecrackers. Over the following centuries, makers learned to add effects, including sparks and flashes.",
        ],
      },
      {
        h: "Fireworks travel west",
        p: [
          "Knowledge of gunpowder spread along trade routes through the Middle East and into Europe by about the thirteenth century. During the Renaissance, Italian craftsmen developed fireworks into an art form, with displays at royal weddings, victories and festivals. Makers began building the aerial shells that burst high in the sky.",
        ],
      },
      {
        h: "Fireworks and national celebrations",
        p: [
          "Fireworks became tied to national days and public events. Many accounts describe the first anniversary of American independence in 1777 as being marked with fireworks, which helped start a tradition that continues on 4 July. Elsewhere, fireworks mark everything from royal events to harvest festivals.",
        ],
      },
      {
        h: "The arrival of colour",
        p: [
          "For a long time, fireworks were mostly orange, gold and white, because the available materials burned those colours. In the nineteenth century, chemists began adding new metal compounds, which brought strong reds and greens. Rich blue was the hardest colour to get right and came last. Our guide to firework colours explains the chemistry in simple terms.",
        ],
      },
      {
        h: "Fireworks today",
        list: [
          "Electric igniters and computer control let crews fire hundreds of shells in a precise order.",
          "Shows are timed to music to the fraction of a second.",
          "Designers plan patterns carefully, such as rings, hearts and layered bursts.",
          "Drone light shows have appeared as a quieter option that uses light and no powder.",
          "Virtual fireworks, such as BlastSky, let anyone enjoy a show with no smoke, noise or risk.",
        ],
      },
      {
        h: "Why we still love them",
        p: [
          "After more than a thousand years, the appeal is the same: a bright moment shared with other people under the night sky. Whether you watch a huge public show or a small virtual one with your family, you are taking part in one of the oldest celebrations we have.",
        ],
      },
      {
        h: "From weapons to wonder",
        p: [
          "The early history of gunpowder is tied to both entertainment and war. The same mixtures that produced bangs and sparks were also used in weapons. Over time, craftspeople separated the two uses, and specialised makers focused on creating light, colour and sound for celebrations.",
        ],
      },
      {
        h: "Japan's tradition of hanabi",
        p: [
          "Japan developed a rich tradition of fireworks, called hanabi, which is well known for large, perfectly round bursts and for summer festivals held beside rivers. Many visitors to Japan time their trip to see one. The care that makers put into round, symmetrical shells influenced fireworks around the world.",
        ],
      },
    ],
  },
  {
    slug: "fourth-of-july-fireworks-guide",
    title: "4th of July Fireworks: History, Traditions and Safety",
    description:
      "Why Americans celebrate Independence Day with fireworks, how the tradition began, the famous shows, safety tips, and a way to enjoy a virtual show at home.",
    date: "2026-11-09",
    blocks: [
      {
        p: [
          "Every year on July 4, towns and cities across the United States light up the night sky. Fireworks are so closely tied to Independence Day that many families plan their whole evening around them. This guide explains where the tradition comes from, how people celebrate, and how to stay safe.",
        ],
      },
      {
        h: "What the holiday marks",
        p: [
          "July 4 celebrates the adoption of the Declaration of Independence in 1776. The document announced that the American colonies considered themselves free from British rule. It is a federal holiday, so many people have the day off for cookouts, parades and family gatherings.",
        ],
      },
      {
        h: "How fireworks became part of it",
        p: [
          "Fireworks and celebration were linked from the very beginning. Many accounts say that the first anniversary in 1777 was marked with fireworks and illuminations, including in Philadelphia. Over the following decades the habit spread, and by the nineteenth century a July 4 without fireworks was hard to imagine.",
        ],
      },
      {
        h: "Famous July 4 shows",
        p: [
          "Details change from year to year, so check local listings, but these shows are well known:",
        ],
        list: [
          "New York City: a large show over the water, often broadcast on television.",
          "Boston: a concert and fireworks on the Charles River Esplanade.",
          "Washington, DC: a show over the National Mall near the monuments.",
          "Thousands of smaller shows: in parks, lakes and fairgrounds in towns of every size.",
        ],
      },
      {
        h: "Traditions beyond fireworks",
        list: [
          "Parades with marching bands and floats.",
          "Barbecues, picnics and family reunions.",
          "Red, white and blue decorations and clothing.",
          "Concerts and patriotic music.",
          "Small-town games, races and community events.",
        ],
      },
      {
        h: "Stay safe",
        p: [
          "Laws about consumer fireworks differ by state and by city, and some places ban them completely. Check your local rules before you buy anything, and follow the instructions on the label. The safest choice is a professional show. Our guide to fireworks safety has more tips, including how to handle duds and keep children and pets safe.",
        ],
      },
    ],
  },
  {
    slug: "bonfire-night-guide",
    title: "Bonfire Night Explained: Guy Fawkes, Fireworks and Safety",
    description:
      "What Bonfire Night is, the story of the Gunpowder Plot, how people celebrate on 5 November in the UK, and how to enjoy fireworks safely or virtually.",
    date: "2026-11-09",
    blocks: [
      {
        p: [
          "On the evening of 5 November, people across the United Kingdom gather around bonfires and watch fireworks. It is known as Bonfire Night, Guy Fawkes Night or Fireworks Night. The celebration is more than four hundred years old, and parts of it are also known in some other countries.",
        ],
      },
      {
        h: "The story behind it",
        p: [
          "In 1605, a group of conspirators planned to blow up the Houses of Parliament in London while the king was inside. The plot was discovered, and Guy Fawkes was found guarding barrels of gunpowder in a cellar beneath the building on the night of 4 to 5 November. People were told to light bonfires to celebrate the king's survival, and the custom has continued ever since.",
        ],
      },
      {
        h: "How people celebrate",
        list: [
          "Large community displays with a bonfire and fireworks in parks and fields.",
          "A figure called the guy, traditionally burned on the bonfire.",
          "Food such as toffee apples, jacket potatoes, sausages and parkin cake.",
          "Sparklers for children, with an adult watching.",
          "Torchlit processions in some towns, with Lewes in East Sussex being especially famous.",
        ],
      },
      {
        h: "Fireworks rules in the UK",
        p: [
          "The rules are strict, and they can change, so check the official government guidance. In general, fireworks cannot be sold to anyone under 18, and there is a night-time curfew on setting them off, with extended hours on a few special nights such as Bonfire Night and New Year's Eve. Many people choose a public display, which is run by trained organisers and usually raises money for a local group.",
        ],
      },
      {
        h: "Staying safe on Bonfire Night",
        list: [
          "Go to a licensed public display when you can.",
          "Keep a bucket of water or a hose close by.",
          "Stand well back, and never relight a firework that did not go off.",
          "Keep animals indoors. Loud bangs frighten many pets, so close the curtains and play some background sound.",
          "Keep a safe distance from the bonfire, and never use petrol or other fuel to light it.",
        ],
      },
    ],
  },
  {
    slug: "canada-day-fireworks-guide",
    title: "Canada Day Fireworks: Traditions and How to Celebrate",
    description:
      "What Canada Day celebrates, the traditions that go with it, other Canadian fireworks occasions such as Victoria Day, and ways to watch or enjoy a virtual show.",
    date: "2026-11-09",
    blocks: [
      {
        p: [
          "On 1 July, Canadians gather in parks, waterfronts and city squares to celebrate Canada Day. Fireworks after dark are one of the most popular parts of the day. This guide covers the holiday, the traditions, and some safe ways to enjoy the show.",
        ],
      },
      {
        h: "What Canada Day marks",
        p: [
          "Canada Day marks the anniversary of 1 July 1867, when three colonies joined to form the Dominion of Canada. It was originally called Dominion Day, and was renamed Canada Day in 1982. It is a national holiday, and many communities hold events all day long.",
        ],
      },
      {
        h: "How people celebrate",
        list: [
          "Wearing red and white, and waving the maple leaf flag.",
          "Free concerts, parades and community festivals.",
          "Barbecues, picnics and time at the lake or cottage.",
          "Citizenship ceremonies, where new Canadians are welcomed.",
          "Fireworks displays in cities and towns in the evening.",
        ],
      },
      {
        h: "Other Canadian fireworks occasions",
        p: [
          "Canada Day is not the only time. Victoria Day, held in late May, has long been associated with fireworks in many parts of the country. New Year's Eve shows are held in cities from coast to coast, and some places have summer fireworks festivals. Dates and rules vary, so check your local listings.",
        ],
      },
      {
        h: "Fireworks safety in Canada",
        p: [
          "Fireworks rules in Canada depend on the province and the municipality, and many towns restrict or ban consumer fireworks, especially in dry weather. Check your local rules first, follow the label, and prefer a professional public display. For a few extra tips, read our fireworks safety guide.",
        ],
      },
    ],
  },
  {
    slug: "australia-fireworks-guide",
    title: "Fireworks in Australia: New Year's Eve and Other Occasions",
    description:
      "Australia's best-known fireworks occasions, from Sydney Harbour on New Year's Eve to local celebrations, with notes on safety rules and virtual shows at home.",
    date: "2026-11-09",
    blocks: [
      {
        p: [
          "Australia has some of the most famous fireworks in the world, mostly because of the way the new year arrives. Because Australia is in a time zone far ahead of Europe and the Americas, its shows are among the first big displays that people around the world see on New Year's Eve.",
        ],
      },
      {
        h: "Sydney on New Year's Eve",
        p: [
          "Sydney's harbour display is the best known. It is launched around the Harbour Bridge and the Opera House, with an early family-friendly show in the evening and a larger show at midnight. Many people watch from parks and foreshores, and large numbers watch it on television and online. Other cities, including Melbourne, Brisbane, Perth and Adelaide, hold their own shows.",
        ],
      },
      {
        h: "Other occasions",
        list: [
          "Australia Day, on 26 January, features fireworks in many cities. The day has different meanings for different people, and many Aboriginal and Torres Strait Islander people mark it differently, so some communities hold other events.",
          "Local festivals, sporting events and city celebrations often end with fireworks.",
          "In the Northern Territory, Territory Day on 1 July has been known as an occasion when the public could use fireworks under strict rules. Check the current rules before you plan anything.",
        ],
      },
      {
        h: "Fireworks rules",
        p: [
          "In most of Australia, fireworks are not sold to the general public. Displays are run by licensed operators with permits. Summer fire danger is a serious issue, and bans are common during hot, dry and windy weather. Always follow your state's guidance and the instructions of local fire authorities.",
        ],
      },
      {
        h: "Tips for watching the Sydney show",
        list: [
          "Arrive very early. The best spots fill up hours before the show.",
          "Check the official event site for road closures and public transport changes.",
          "Bring water, sun protection and something to sit on.",
          "Plan how you will get home, since transport is very busy afterwards.",
        ],
      },
    ],
  },
  {
    slug: "new-zealand-fireworks-guide",
    title: "Fireworks in New Zealand: New Year, Matariki and Guy Fawkes",
    description:
      "How New Zealanders celebrate with fireworks, from one of the first New Year's Eve shows in the world to Matariki and Guy Fawkes Night, with safety notes.",
    date: "2026-11-09",
    blocks: [
      {
        p: [
          "New Zealand sits near the International Date Line, so it is one of the first countries to welcome each new year. That makes its fireworks displays some of the earliest on New Year's Eve. This guide covers the main occasions and how to enjoy them safely.",
        ],
      },
      {
        h: "New Year's Eve",
        p: [
          "Auckland is best known for its midnight show, which is launched from the Sky Tower, the tall tower in the city centre. Other places around the country also hold celebrations and displays. Because the new year arrives early, people elsewhere often watch the New Zealand shows online first.",
        ],
      },
      {
        h: "Matariki",
        p: [
          "Matariki is the Māori New Year. It is marked when the Matariki star cluster appears in the sky in mid-winter, and it became a public holiday in New Zealand in 2022. It is traditionally a time to remember those who have died, to celebrate the present and to look ahead to the new year. Many events focus on stars, light and storytelling, and some places hold fireworks or light shows, so check local listings.",
        ],
      },
      {
        h: "Guy Fawkes Night",
        p: [
          "On 5 November, many New Zealanders celebrate Guy Fawkes Night with fireworks, a tradition that came from Britain. Fireworks are sold to the public only for a short period around that date, and there are rules on who may buy them, so check the current regulations. Many families prefer to attend a community display.",
        ],
      },
      {
        h: "Safety",
        list: [
          "Choose a public display when possible.",
          "If you use fireworks, follow the instructions, keep water nearby and keep everyone well back.",
          "Look after pets. Loud noises distress many animals, so keep them indoors.",
          "During dry weather, check the fire danger warnings before using fireworks.",
        ],
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
