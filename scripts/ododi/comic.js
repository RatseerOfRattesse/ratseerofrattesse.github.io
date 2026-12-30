let url = window.location;
let params = new URLSearchParams(url.search);

let pageParam = "" + params.get('page');
let pageNum;
let displayNum;

let titleText = document.getElementById(`titleText`);
let date = document.getElementById(`date`);
let blogContent = document.getElementById(`blogContent`);
let pageImg = document.getElementsByClassName(`webcomicPage`)[0];
let nums = document.getElementsByClassName(`comicNum`);

const vol1ChapterLengths = [1, 30];

async function loadPage() {
  let comicJSON = await fetchComicJSON();
  let valid = true;
  //console.log(comicJSON);

  //reduce to one number
  //if string = int, set val to int
  //if not, try first val = first int pre underscore
  //if first int pre underscore is not int, throw

  if (isStringInt(pageParam)) {
    pageNum = parseInt(pageParam);
  } else {
    pageNum = pageParam.split("-")[0];
    if (!isStringInt(pageNum)) {
      console.error("Invalid page number, check URl.")
      blogContent.innerHTML =  "</p>" + notFoundFlavourText[randomText] + "<p>";
      valid = false;
    } else {
      pageNum = parseInt(pageNum);
    }
  }

  if (valid) {
    let page = comicJSON.pages[pageNum];

    displayNum = "" + pageNum;
    
    let iteration = 1;
    while (page.spread_part) {
      pageNum += iteration;
      page = comicJSON.pages[pageNum];
      iteration++;
    }

    let lowerBound = parseInt(displayNum);
    let testPage = comicJSON.pages[lowerBound-1];
    let iteration2 = 2;
    if (testPage) {
      while (testPage.spread_part) {
        lowerBound -= iteration2;
        testPage = comicJSON.pages[lowerBound];
        iteration2++;
      }
    }
    if (iteration2 > 2) lowerBound++;

    if (iteration2 > 2 || iteration > 1) displayNum = lowerBound + "+" + pageNum;

    let decrement = 0;
    for (i = getChapterIndex(pageNum)-1; i >= 0 ; i--) {
      decrement += vol1ChapterLengths[i];
    }

    let inChapter;
    if (lowerBound == pageNum) {
      inChapter = "" + (lowerBound - decrement);
    } else {
      inChapter = (lowerBound - decrement) + "+" + (pageNum - decrement);
    }

    if (!page) {
        console.error("Page doesn't exist yet, check URL.")
        titleText.innerText = "Page doesn't exist yet, check URL.";
        blogContent.innerHTML =  "</p>" + notFoundFlavourText[randomText] + "<p>";
        return;
    } else {
      titleText.innerText = getChapter(pageNum, true).toUpperCase() + "-" + inChapter + " | " + page.title;
      date = months[page.time.month-1] + " " + page.time.date + getDateSuffix(page.time.date) + " " + page.time.year;
      blogContent.innerHTML = page.blog;
      if (page.img) {
        pageImg.src = page.img;
      } else {
        pageImg.src = "/assets/img/art/comic/" + getVolume(pageNum) + "/" + getChapter(pageNum) + "/" + getChapter(pageNum) + "-" + inChapter + ".png";
      }
      for(i=0; i<=nums.length-1; i++) {
        nums[i].innerHTML = displayNum;
      }

      let lefts = document.getElementsByClassName(`left`);
      for(i=0; i<=lefts.length-1; i++) {
        if (lowerBound-1 >= 0) {
          lefts[i].parentElement.href = "/ododi/comic.html?page=" + (lowerBound-1);
        } else {
          lefts[i].parentElement.removeAttribute(`href`);
          lefts[i].style.opacity = `0.5`;
        }
      }
      let rights = document.getElementsByClassName(`right`);
      for(i=0; i<=rights.length-1; i++) {
        if (pageNum + 1 <= comicJSON.pages.length-1) {
          rights[i].parentElement.href = "/ododi/comic.html?page=" + (pageNum+1);
        } else {
          rights[i].parentElement.removeAttribute(`href`);
          rights[i].style.opacity = `0.5`;
        }
      }
      let left2s = document.getElementsByClassName(`left2`);
      for(i=0; i<=left2s.length-1; i++) {
        if (pageNum != 0) {
          left2s[i].parentElement.href = "/ododi/comic.html?page=0";
        } else {
          left2s[i].parentElement.removeAttribute(`href`);
          left2s[i].style.opacity = `0.5`;
        }
      }
      let right2s = document.getElementsByClassName(`right2`);
      for(i=0; i<=right2s.length-1; i++) {
        if (pageNum != comicJSON.pages.length-1) {
          right2s[i].parentElement.href = "/ododi/comic.html?page=" + (comicJSON.pages.length-1);
        } else {
          right2s[i].parentElement.removeAttribute(`href`);
          right2s[i].style.opacity = `0.5`;
        }
      }
    }
  }
}

loadPage();

function getVolume(number) {
  if (number) {
    return "vol1";
  }
}

function getVolumeTitle(number) {
  if (number) {
    return "Hourglass Demons";
  }
}

function getChapter(number) {
  if (number <= 0) {
    return "frontmatter";
  } else if (number <= 30) {
    return "prologue";
  }
}

function getChapterTitle(number) {
  if (number <= 0) {
    return "Frontmatter";
  } else if (number <= 30) {
    return "The Council Convenes";
  }
}

function getChapterIndex(number) {
  if (number <= 0) {
    return 0;
  } else if (number <= 30) {
    return 1;
  }
}