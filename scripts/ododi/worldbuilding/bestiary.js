var copyButton = document.getElementById("copyLink");
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

document.addEventListener('keydown', (event) => {
  if (!window.lightboxOpen) {
    if (event.key === 'ArrowLeft') {
      incrementBestiarySlide(-1);
    } else if (event.key === 'ArrowRight') {
      incrementBestiarySlide(1);
    }
  }
});

var bestiarySlideIndex = 1;
showBestiarySlide(bestiarySlideIndex);

var hash = window.location.hash;
hash = hash.substring(1);
if (/^\d+$/.test(hash)) {
  if (parseInt(hash) <= 6) {
    setBestiarySlide(parseInt(hash));
  }
}

function incrementBestiarySlide(n) {
  showBestiarySlide(bestiarySlideIndex += n);
}

function setBestiarySlide(n) {
  showBestiarySlide(bestiarySlideIndex = n);
}

function showBestiarySlide(n) {
  var i;
  var bestiarySlides = document.getElementsByClassName("bestiarySlide");
  if (n > bestiarySlides.length) {bestiarySlideIndex = 1}
  if (n < 1) {bestiarySlideIndex = bestiarySlides.length}
  for (i = 0; i < bestiarySlides.length; i++) {
    bestiarySlides[i].style.display = "none";
  }
  bestiarySlides[bestiarySlideIndex-1].style.display = "flex";
}

function savePage(n) {
  navigator.clipboard.writeText("http://ratseerofrattesse.github.io/ododi/worldbuilding/spoiler2/bestiary.html#" + n).then(
    async () => {
      copyButton.classList.add('active');
      copyButton.children[0].innerText = "Link copied."
      await wait(2000);
      copyButton.classList.remove('active');
    },
    async () => {
      copyButton.classList.add('active');
      copyButton.children[0].innerText = "Could not copy to clipboard! Use http://ratseerofrattesse.github.io/ododi/worldbuilding/spoiler2/bestiary.html#" + n + " instead."
      await wait(2000);
      copyButton.classList.remove('active');
    },
  );
}