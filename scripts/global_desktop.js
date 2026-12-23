
//Drag scroll for scroll boxes
var xScrollBoxes = document.querySelectorAll('.xScrollBox');

if (xScrollBoxes != null) {
  for(i=0; i<=xScrollBoxes.length-1; i++) {
    let dragging = false;
    let originX = 0;
    let savedScroll = 0;
    let scrollBox = xScrollBoxes[i];
    scrollBox.onmousedown = (event) => {
      dragging = true;
      originX = event.pageX;
      savedScroll = scrollBox.scrollLeft;
      scrollBox.classList.add('active');
    }
    scrollBox.onmousemove = (event) => {
      if (!dragging) return;
      event.preventDefault();
      scrollBox.scrollLeft = savedScroll - (event.pageX - originX);
    }
    scrollBox.onmouseleave = () => {
      dragging = false;
      scrollBox.classList.remove('active');
    }
    scrollBox.onmouseup = () => {
      dragging = false;
      scrollBox.classList.remove('active');
    }
  }
}