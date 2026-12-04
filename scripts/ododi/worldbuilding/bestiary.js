document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      incrementBestiarySlide(-1);
    } else if (event.key === 'ArrowRight') {
      incrementBestiarySlide(1);
    }
});

var slideIndex = 1;
showBestiarySlide(slideIndex);

function incrementBestiarySlide(n) {
  showBestiarySlide(slideIndex += n);
}

globalThis.setBestiarySlide = function(n) {
  showBestiarySlide(slideIndex = n);
}

function showBestiarySlide(n) {
  var i;
  var slides = document.getElementsByClassName("bestiarySlide");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex-1].style.display = "flex";
}