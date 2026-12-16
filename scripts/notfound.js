const images = [
    "/assets/img/misc/404/ari.png",
    "/assets/img/misc/404/bia.png",
    "/assets/img/misc/404/lloyd.png",
    "/assets/img/misc/404/grim.png",
];

const img = document.getElementById("notFoundImage");

const randomImage = Math.floor(Math.random() * images.length);

const title = document.getElementById("notFoundTitle");

const messages = [
    "it's so hastover",
    "'add to todo'",
    "everything has gone awri",
    "it's lookin grim",
    "this can't be verosaved",
    "dang verosaven",
    "it's all lloydone",
    "it's arodorrodone",
    "results for this url sum to zero",
    "krap isarlith",
    "my name is baruch welcome to my noneuclidean museum",
    "rosa was here",
    "no kannection",
    "we don't talk about the great rat genocide",
    "time to take the castL",
    "looks like its goodbye to this halo",
    "gucci gang, gucci gang",
    "lorax gang was here",
    "song of my soul, this page is dead",
    "the devil got to my javascript",
    "this page got ODODecimated",
    "the snake did this",
    "pumpkin potion cat snake",
    "your chandelier mocks you",
    "big snake hasn't built this part yet",
    "'wait, this isnt easter island'",
    "you are swimming in dumpling soup",
    "chimp, logs please",
    "the page is a few steps weg of here",
    "bear put this in",
    "its been 40 years dr tereshkov",
    "this page got bivniked",
    "the stoyanium's all gone",
    "'im gonna make a website that 404s all the time,' said bear",
    "goose said 'dont put that in'",
    "you woke up from 5000 year nap and everyone you know is fucking dead",
    "did you check under the lake with the scar on it",
    "i've deicided to not find this page",
    "evanesco",
    "asher, which crystal key leads to the page?",
    "this page went to the staircase",
    "commander verpyne! what do we do? all the pages are offline!!!",
    "imagine a large circular hole right here",
    "'youll find it on the aphelion'",
    "sohmone disappeared this page",
    "150 years and you couldn't find a single prime page??!",
    "did you check the trapdoor with the gloves on it",
    "where does that telephone line lead?",
    "poor page got hit by a splice fissure",
    "really pondering where this one went",
    "i think i left the html on the crucifix, plug it in here...",
    "this page didn't make it into the kungshall servers"
];

const randomText = Math.floor(Math.random() * messages.length);

document.body.style.background = `linear-gradient(to bottom, #191724, transparent), url('${images[randomImage]}'), #eb6f92`;
img.src = images[randomImage];

title.textContent = messages[randomText];