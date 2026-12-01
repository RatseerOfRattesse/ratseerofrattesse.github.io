const container = document.getElementById("ghosts");
const ideas = [
    [
        "WIP MIGHT FINISH",
        "Hourglass Hike",
        "From fascination with MC worldgen",
        "A Minecraft modpack made to stimulate exploration through beautiful worldgen rather than structures, and with slice of life additions for the player to rest.",
        "Based on the foundational mods FreeTerraForged, Still Life (w/ Sondre's LifeForged), Nature's Spirit (w/ Still Life Naturalized), Create Simulated, the Let's Do series, and Streams Reflowin, together creating a cohesive procedurally generated world with a cozy exploration experience."
    ],
    [
        "MIGHT MAKE",
        "Fireweed",
        "For Hourglass Hike",
        "A Minecraft mod to simulate wildfires and post-fire forest regrowth.",
        "I read Kochab, discovered fireweed, and also I like ecosystems and that'd be cool to see in actual gameplay yknow. It'd be cool."
    ],
    [
        "MIGHT MAKE",
        "BIG BIRD",
        "For Hourglass Hike",
        "A Minecraft mod with a lot of fuckin' birds.",
        "Fowl play was really nice for ambience back when I played Create: Above & Beyond. Would like more funny birbs yes please."
    ],
    [
        "FUN IDEA",
        "Multiversal Minutia",
        "Came up with the phrase when worldbuilding",
        "Thought this'd be a fun video essay or something.",
        "About how worldbuilders can make a fiction the size of a multiverse feel personal and alive to the reader. Something something character minutia."
    ],
    [
        "FREE REAL ESTATE",
        "Unnamed scarf mod",
        "SCARVES ARE FUCKING COOL",
        "An MC mod for flowy scarves that remain in the MC art style.",
        "Yes, I know there's already a mod for scarves that flow, but it's all curved and not blocky or voxel like. I want customizable pixel art scarves that you can write symbols and shit on and flow in segments."
    ],
    [
        "WILL PROBABLY MAKE",
        "Godspeak Font & Translator",
        "I LOVE RUNESSSS",
        "A font and font-translator-thing for my fictional rune language Godspeak.",
        "I love my runes, but it's kind of a pain in the ass to translate stuff that I didn't write recently. It'd be cool to have something automatic for that. Also the font would make making assets so much easier."
    ],
    [
        "MIGHT MAKE",
        "Entrypoint",
        "Thanks to modpacks that are almost right",
        "An MC mod for modpack creation that exposes important gameplay changing settings to the player immediately on first launch.",
        "There's lots of cool mods that ship with configs that let you customize the experience way more, but you don't really get to those unless you go looking through the mod menu..."
    ],
    [
        "SOMEONE WITH MONEY DO THIS PLEASE",
        "HC events for art",
        "Thanks to Hack Club's generosity",
        "Hack Club-style events for aspiring artists.",
        "Just think of how many more people we could get making their creative visions. That's good. That's so good. We motivate so many to MAKE COOL SHIT."
    ],
    [
        "WILL MAYBE MAKE A SCRIPT SOON",
        "There Are Gods Among Us",
        "Wrote something cool and now we've got this",
        "A short film set in the ODODI canon to worldbuild the Church of Five Deities some more through yet-undeveloped characters Lav and Rori.",
        "description"
    ],
    [
        "WILL MAKE",
        "Dreadful Deities",
        "Gaslight District and Murder Drones trailers were so fucking sick so I'm doing this now",
        "A movie-trailer style animation to debut with the proper beginning of my webcomic ODODI.",
        "I already have a bit of script for this project, and even a bit of animatic. It's been going on and off in bursts and is kinda my animation practice for the moment."
    ],
    [
        "FREE REAL ESTATE",
        "Wild Runes",
        "Natural Arrays in HWFWM are so sick",
        "An idea for procedural world generators everywhere: magical hotspots with enhanced terrain.",
        "In the book series He Who Fights With Monsters, everyone gets their power from these magic cubes called essences, which manifest naturally as the world's ambient magic coalesces into physicality. Rarely, those essences can coalesce in specific formations to create natural, amplified rituals that can transform entire regions and the people in them over time. I just thought that is the sickest concept. I implemented it in my own lore with the aural geomorphology article, and am planning to put it in Wagonload's world generation as well."
    ],
    [
        "FREE REAL ESTATE",
        "Create: Compound Armour",
        "From lack of balanced armouring options for Create Aero",
        "An addon for Create Aeronautics that will generate chemical formulas per world for different armor materials with diff protection quality.",
        "While playing Aeronautics, I found that it was rather hard to have any sort of meaningful combat between crafts because everything was so intricate. There wasn't really a way to add armour that looked good because A) all the high-strength blocks had no shaped variants like stairs etc. (yes I know copycats exist, but still), and B) all the blocks were either impenetrable armour or no armour. I thought'd it'd be fun to simulate an arms race kind of thing where all the good/bad armour materials have different chemical formulas/recipes generated per world. This way players could keep one upping each other in their own labs. I dunno, it needs some fleshing out, but I like it."
    ],
    [
        "FREE REAL ESTATE",
        "Maglev Coob Highway",
        "Thanks to stupid bullshit from middle school",
        "Funny cube go fly fly.",
        "My friends and I, in an SMP a while back, had the idea to use Aeronautics' magnets to throw gigantic cube shaped... vehicles? Train cars? I dunno, through the air as a transport system between two major builds. Like all SMPs that one died pretty fast but the thought of that highway is still alluring."
    ],
    [
        "MIGHT MAKE",
        "Halos Cosmetics",
        "MC cosmetics mods just aren't right for me",
        "Modular and customizable cosmetics mod for MC that allows others to use it as a provider.",
        "'There are now 14 standards' - AHEM ANYWAY, I've used many cosmetics mods for clothes and the like. Weavers Paradise has a lot going for it, I even tried Figura and made my own avatar - but the problem is that lots of these just lack customization and compatiblity because the MC modding scene is a fucking mess. Figura models often don't work with some cosmetic armour mods without a lot of code and shit even with a player-sized humanoid model, Weavers kinda breaks sometimes - All I want is just a cosmetics mod that lets you add your own clothing models, transform them across your character, and is literally just adding extra shit to the player model so every third player animation library doesn't fucking murder it."
    ],
    [
        "FREE REAL ESTATE",
        "The Memetic Border",
        "From a joke in a call",
        "The USA is sealed behind a memetic barrier.",
        "My friends and I made up a stupid idea that the reason you see so much American defaultism online is not in fact because of media presence or selective showcasing but because the USA's borders are actually memetic barriers that cause Americans to be unable to perceive the outside world."
    ],
    [
        "FREE REAL ESTATE",
        "Hold W To Puppet",
        "IDK man it'd be cool",
        "A PVP game that simulates Liam Vickers' PuppetGame where players take different characters from the series and do ethically unsound challenges with their powers.",
        "Yes, the name is an unfunny rendition of good ol' hold w to ponder. I am rotted. Feel free to change it. Anyway, I love PuppetGame and think it'd be cool as an actual playable game. I know Sector Breach is out, but that's a different theme lol."
    ],
    [
        "MIGHT MAKE",
        "Civ Sim",
        "It was fun back then",
        "An RTS game with rules adapted from an old project at school.",
        "My old school had a trademark activity they'd do for the grade six to seven class every other year where the whole class would get divided into groups each as their own civilization. You'd have to worldbuild a little culture, a map, and it was all played on a hex-div'd version of a map of Earth. Good times. Except my teacher screwed me over fuck that guy anyway yeah it'd be pretty cool as a game I think. I even wrote a rules set a while back. Might do good as a physical board game too."
    ],
    [
        "FREE REAL ESTATE",
        "Durtle Weapons",
        "I LOVE LORE",
        "A customizable weapons mod, with data-driven abilities and models, all user-defined in game with minimal coding knowledge.",
        "I made custom weapon names and death messages for my friends' MC SMP a while back. Next season I made a whole mod with all weapons as items and it was weird, but anyway, that's why it's called Durtle cause the SMP was. ANYWAY, this mod would allow players to make their own lore-relevant roleplay style weaponry with user-defined abilities and models. It would come with a permission system for multiplayer, and balanced progression that allowed you to obtain them with just a wooden sword and upgrade them in power as you progressed."
    ],
    [
        "FREE REAL ESTATE",
        "Circuitry",
        "Just a fun idea i made up",
        "MC mod to transform certain redstone arrangements into multiblock models on the clientside.",
        "Thought'd this'd be cool. Like, an and gate on the client becomes a whole machine with a custom model as soon as it's completed. Change the parameters in a GUI and it changes the thing by the block if you have the resources. Make redstone less ethereal."
    ],
    [
        "FREE REAL ESTATE",
        "The Hastur Glitch",
        "From Blindsight's vampires and Tale Foundry's interpretation of the King In Yellow",
        "A concept about a fatal flaw of humanity's most vital trait: imagination.",
        "Tale Foundry has made many videos about the King in Yellow and they all conclude that it's not an actual being but a conjuration or manifestation of the human obsession with fiction. Blindsight by Peter Watts portrays vampires as an offshoot of humans that occurred due to a few tiny glitches in the genome, including one that makes them fucking die when they look at a right angle (such as a cross). Thought it might be cool to combine those concepts. Maybe this is just a nothingburger lol."
    ],
    [
        "FREE REAL ESTATE",
        "Stupid HWFWM Memes",
        "Thought of these, they're probably funnier in my head.",
        "Just meme ideas related to He Who Fights With Monsters because I love their characters",
        "1. Team Biscuit and company stands around a gravestone. It reads: Rufus Remore and on the next line: His family runs a school. They all pour out a glass and drink. |||||||||||||||| 2. Jason sits in a graveyard surrounded by the graves of all his friends. We pan to look behind him to see a million more, all some variation of 'Jason Asano, Death #3', 4, 5, 6......"
    ],
    [
        "MIGHT MAKE",
        "Lofi ODODI",
        "idk man i like animation",
        "I should make an ODODI playlist and a lofi animation to background it sometime.",
        "It'd be fun. I just don't have the time yippee wooo"
    ],
    [
        "FREE REAL ESTATE",
        "THEY WANT YOU TO STOP.",
        "I fucking hate ai",
        "Just another anti-AI-art video. Motivational.",
        "I'm thinking a video essay, a thumbnail with Sam Altman crucified upside down, possibly also hanging from the ceiling over a pit of alligators."
    ],
    [
        "MIGHT MAKE",
        "Dreams? Aspirations? DO IT NOW",
        "art is cool",
        "Exurb1a-style video essay where I yell at everyone to START MAKING STUFF YOU LAZY BUMS",
        "Because art really is just so cool and most people don't do it seems and that's very very sadge."
    ],
    [
        "status",
        "template",
        "origin",
        "tagline",
        "ignore"
    ]
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

spawn()

async function spawn() {
    let usedIndices = [];
    for (let i = 1; i <= ideas.length; i++) {
        let randomIndex = Math.floor(Math.random() * ideas.length);
        if (!usedIndices.includes(randomIndex)) {
            let div = document.createElement("div");
            div.classList.add("ghost");
            div.style.left = `${100*Math.random()}vw`;
            div.style.top = `${250*Math.random()}vh`;
            div.onclick = () => {
                openIdea(randomIndex);
            };

            let img = document.createElement("img");
            img.src = `/assets/img/misc/extras/ghost.gif?v=${randomIndex}`;
            div.append(img);

            let text = document.createElement("p");
            text.classList.add("aubrey");
            text.innerText = ideas[randomIndex][1];
            div.append(text);

            container.append(div);

            usedIndices.push(randomIndex);
        }
        wait(1000)
    }
}

for (const child of container.children) {
    let pos = parseInt(child.style.top);
    let lastTime = performance.now();

    function animate(currentTime) {
        let speed = 1
        const delta = (currentTime - lastTime) / 1000;
        lastTime = currentTime;
        pos += -speed*delta;
        if (pos < 0) {
            pos = Math.random() * 280;
            requestAnimationFrame(animate);
        } else {
            child.style.top = `${pos}vh`;
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}


var modal = document.getElementById("graveyardModal");
var closeButton = document.getElementsByClassName("closeModal")[1];

closeButton.onclick = function() {
    modal.style.display = "none";
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        modal.style.display = "none";
    }
});

function openIdea(index) {
    modal.style.display = "block";
    modal.children[1].innerText = ideas[index][0];
    modal.children[3].innerText = ideas[index][1];
    modal.children[5].innerText = ideas[index][2];
    modal.children[6].innerHTML = `<b>${ideas[index][3]}</b>`;
    modal.children[7].innerText = ideas[index][4];
}