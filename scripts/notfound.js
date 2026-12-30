const images = [
    "/assets/img/misc/404/ari.png",
    "/assets/img/misc/404/bia.png",
    "/assets/img/misc/404/lloyd.png",
    "/assets/img/misc/404/grim.png",
];

const img = document.getElementById("notFoundImage");

const randomImage = Math.floor(Math.random() * images.length);

const title = document.getElementById("notFoundTitle");

document.body.style.background = `linear-gradient(to bottom, #191724, transparent), url('${images[randomImage]}'), #eb6f92`;
img.src = images[randomImage];

title.textContent = notFoundFlavourText[randomText];