var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var isDesktop = window.matchMedia("(min-width: 768px)").matches;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isStringInt = (str) => 
  typeof str === 'string' && str.trim() !== '' && Number.isInteger(Number(str));

function getDateSuffix(date) {
  if (date % 10 == 1) {
    return "st";
  } else if (date % 10 == 2) {
    return "nd";
  } else if (date % 10 == 3) {
    return "rd";
  } else {
    return "th";
  }
}


window.addEventListener("resize", () => {
  isDesktop = window.matchMedia("(min-width: 768px)").matches;
});

// NAVBAR RETRACTION
let lastScrollY = window.scrollY;
const navbar = document.getElementsByClassName("navbar")[0];
window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > lastScrollY && currentScrollY > 5) {
    navbar.style.transform = `translateY(-100%)`;
  } else {
    navbar.style.transform = `unset`;
  }
})

window.addEventListener("mousemove", (event) => {
  if (event.y < 30) {
    navbar.style.transform = `unset`;
  } else {
    if (event.y > 170) {
      navbar.style.transform = `translateY(-100%)`;
    }
  }
})

// UNFINISHED MODAL
var mainModal = document.getElementById("mainModal");
var closeButton = document.getElementsByClassName("closeModal")[0];

if (!localStorage.getItem("hasVisited")) {
    mainModal.style.display = "block";
    localStorage.setItem("hasVisited", "true");
}

closeButton.onclick = function() {
    mainModal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target === mainModal) {
    } else {
        mainModal.style.display = "none";
    }
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        mainModal.style.display = "none";
    }
});

//Dynamically sized blank thing
var blanks = document.querySelectorAll('.blank');
if (blanks != null) {
  for(i=0; i<=blanks.length-1; i++) {
    blanks[i].style.height = blanks[i].getAttribute(`data-height`);
  }
}

// Funky thing that goes from + to x
var plusXs = document.querySelectorAll('.plusX');
if (plusXs != null) {
  for(i=0; i<=plusXs.length-1; i++) {
    plusXs[i].addEventListener('click', function() {
      this.classList.toggle('active');
    }, false);
  }
}

// Admonition constructor
var admonitions = document.querySelectorAll('.admonition');
if (admonitions != null) {
  for(i=0; i<=admonitions.length-1; i++) {
    admonitions[i].insertAdjacentHTML('afterbegin', `<p class="admonitionContent">${admonitions[i].getAttribute("data-text")}</p>`);
  }
}

// Tab behaviour
var tabContainers = document.querySelectorAll('.tabContainer');
if (tabContainers != null) {
  for(i=0; i<=tabContainers.length-1; i++) {
    var pages = tabContainers[i].children[1];
    for(j=1; j<=pages.children.length-1; j++) {
      var page = pages.children[j];
      page.style.display = `none`;
    }

    var buttons = tabContainers[i].children[0];
    buttons.children[0].classList.add(`active`);
  }
}

function openTab(container, pageID) {
  var pages = tabContainers[container].children[1];
  for(i=0; i<=pages.children.length-1; i++) {
    var page = pages.children[i];
    page.style.display = `none`;
  }
  pages.children[pageID].style.display = `block`;

  
  var buttons = tabContainers[container].children[0];
  for(i=0; i<=buttons.children.length-1; i++) {
    var button = buttons.children[i];
    button.classList.remove(`active`);
  }
  buttons.children[pageID].classList.add(`active`);
}

// Table text justification
var tables = document.querySelectorAll('.table');
alignTables();

window.addEventListener("resize", () => {
  //console.log(`Width: ${window.innerWidth}, Height: ${window.innerHeight}`);
  alignTables();
});

function alignTables() {
  //console.log("aligning");
  if (tables != null) {
    var largest = 0;
    var maxChars = 12;
    var largestItem;
    for(i=0; i<=tables.length-1; i++) {
      var table = tables[i];
      for(j=0; j<=table.children.length-1; j++) {
        var row = table.children[j];
        for(k=0; k<=row.children.length-1; k++) {
          var item = row.children[k];

          var textCont = item.innerText.replaceAll("\n", " ");
          var sample = textCont.slice(0, maxChars)

          if (sample.length >= maxChars) {
            var text = "";
            var words = textCont.split(" ");
            var currentLength = 0;
            for(l=0; l<=words.length-1; l++) {
              if (currentLength < maxChars) {
                currentLength += words[l].length;
                text += words[l] + " ";
              } else {
                currentLength = 0
                currentLength += words[l].length;
                text += "\n" + words[l] + " ";
              }
              //console.log(words[l] + " " + currentLength)
            }
            item.innerText = text;
          }
        
          item.style.width = `unset`;
          var width = (item.getBoundingClientRect().width / document.documentElement.clientWidth) * 100;
          if (width > largest) {
            largest = width;
            largestItem = item;
          }

          if (largestItem.innerText != "") {
            var temp = largestItem.innerText.split("\n")[0].length;
            //  console.log(temp)
            if (temp > maxChars && temp < 16) {
              maxChars = temp;
            }
          }
          
          if (j == 0) {
            item.style.borderTop = `none`;
            item.style.color = `#eb6f92`;
          } else if (j == table.children.length-1) {
            item.style.borderBottom = `none`;
          } else if (k == 0) {
            item.style.borderLeft = `none`;
            item.style.color = `#eb6f92`;
          } else if (k == row.children.length-1) {
            item.style.borderRight = `none`;
          } 

          if (j == 0 || k == 0) {
            item.style.color = `#eb6f92`;
          }
        }
      }
    }

    for(i=0; i<=tables.length-1; i++) {
      var table = tables[i];
      for(j=0; j<=table.children.length-1; j++) {
        var row = table.children[j];
        for(k=0; k<=row.children.length-1; k++) {
          var item = row.children[k];
          item.style.width = `${largest}vw`
        }
      }
    }
  }
}

//Drag scroll for scroll boxes
if (isDesktop) {
    const script = document.createElement('script');
    script.src = "/scripts/global_desktop.js";
    script.defer = true;
    document.head.appendChild(script);
}

//Interactable scene tech
const scenes = document.querySelectorAll(".scene")
const textBox = document.getElementById("sceneText");

/*
retractTextBox();

window.addEventListener("scroll", () => {
  retractTextBox();
})

function retractTextBox() {
  if (window.scrollY < 5) {
    textBox.style.display = `none`;
  }
}
*/

var sceneButtons = document.querySelectorAll('.sceneButton');
if (sceneButtons != null) {
  for(i=0; i<=sceneButtons.length-1; i++) {
    let sceneButton = sceneButtons[i];
    sceneButton.onmousedown = (event) => {
      let button = sceneButton;
      window.interactWithScene(button.parentElement.getAttribute("id"));
    }
  }
}

let currentSceneInteractable = null;
function interactWithScene(id) {
  currentSceneInteractable = document.getElementById(id);
  let type = currentSceneInteractable.getAttribute("data-scene-type");

  let custom = true;

  if (type.includes("text")) {
    playSceneText();
    custom = false;
  }
  if (type.includes("animate")) {
    animateScene();
    custom = false;
  }

  if (custom) {
    window.handleScene(currentSceneInteractable);
  }
}

const dialogue = document.getElementById("sceneDialogue");
const portrait = document.getElementById("scenePortrait");
var lastSceneInteractable;
let sceneTextIteration = 0;
function playSceneText() {
  if (currentSceneInteractable != null) {
    if (lastSceneInteractable != currentSceneInteractable) {
      sceneTextIteration = 0;
    }
    let author = currentSceneInteractable.getAttribute("data-scene-author" + sceneTextIteration);
    if (author) {
      portrait.src = dialoguePortraits[author].img;
      dialogue.children[0].innerText = dialoguePortraits[author].display;
      portrait.style.display = `block`;
    } else {
      portrait.style.display = `none`;
      dialogue.children[0].innerText = toTitleCase(currentSceneInteractable.getAttribute("id"));
    }
    let html = currentSceneInteractable.getAttribute("data-scene-text" + sceneTextIteration);
    if (html != null) {
      html += `<p class="sceneTextHint">PRESS ENTER TO CONTINUE</p>`; 
      dialogue.children[1].innerHTML = html;
      sceneTextIteration ++;
      textBox.style.display = `flex`;
    } else {
      sceneTextIteration = 0;
      currentSceneInteractable = null;
      textBox.style.display = `none`;
    }
  }
  lastSceneInteractable = currentSceneInteractable;
}

if (scenes) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        playSceneText();
    }
  });
}

async function animateScene() {
  if (currentSceneInteractable) {
    let img = currentSceneInteractable.children[1];
    let rate = currentSceneInteractable.getAttribute("data-scene-animrate");
    if (!rate) rate="2000";
    let frames = currentSceneInteractable.getAttribute("data-scene-animframes").split(":");
    for (let i=0; i<=frames.length-1; i++){
      await wait(parseInt(rate));
      img.src = frames[i];
    }  
  }
}

function toSentenceCase(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/* thanks stack overflow! im lazy i totally couldve written this myself lmao */
function toTitleCase(str) {
  return str.replace(
    /\w\S*/g,
    text => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
  );
}

//FOLLOWING CODE AND COMMENT PROVIDED BY MICHAEL WENDER https://gist.github.com/mwender/6e9391db550102508a7f2db08d215599
/**
 * Obfuscates email addresses in 'mailto' links to protect them from spam bots.
 *
 * This function first selects all anchor elements (<a>) in the document that have a 'href' attribute
 * starting with 'mailto:'. For each of these mailto links, it retrieves the email address,
 * obfuscates it, and then modifies the link's 'href' attribute to use a JavaScript code snippet
 * for redirection. This obfuscation involves converting each character of the email address
 * into its corresponding character code, joined by dots. Additionally, a click event listener
 * is added to each link to handle the redirection in a user-friendly manner. When a user
 * clicks on the obfuscated link, the browser redirects them to the actual 'mailto' link,
 * allowing them to send an email to the address.
 *
 * The function is set to be called automatically when the window finishes loading,
 * ensuring that all 'mailto' links are obfuscated as soon as the page is ready.
 */
function obfuscateMailtoLinks() {
  const mailtoLinks = document.querySelectorAll('a[href^="mailto:"]');

  mailtoLinks.forEach(link => {
    const email = link.getAttribute('href').split(':')[1];
    const obfuscatedEmail = email.split('').map(char => {
      return char.charCodeAt(0);
    }).join('.');

    link.setAttribute('href', `javascript:location.href='mailto:'+String.fromCharCode(${obfuscatedEmail})`);
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = `mailto:${email}`;
    });
  });
}

window.onload = obfuscateMailtoLinks;

const notFoundFlavourText = [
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

const randomText = Math.floor(Math.random() * notFoundFlavourText.length);

async function fetchComicJSON() {
  try {
    const response = await fetch('/ododi/comic.json');
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch comic page JSON:", error);
  }
}


//Link all comic link classed hrefs to latest page
async function loadLatestComic() {
  let comicJSON = await fetchComicJSON();

  let latestPage = comicJSON.pages[comicJSON.pages.length-1];
  
  var comicLinks = document.querySelectorAll('.comicLink');
  if (comicLinks != null) {
    for(i=0; i<=comicLinks.length-1; i++) {
      comicLinks[i].href = "/ododi/comic.html?page="+(comicJSON.pages.length-1);
    }
  }

  var comicDates = document.querySelectorAll('.comicDate');
  if (comicDates != null) {
    for(i=0; i<=comicDates.length-1; i++) {
      comicDates[i].innerText = latestPage.time.year + " " + latestPage.time.month + " " + latestPage.time.date;
    }
  }

  var comicChapterDisplays = document.querySelectorAll('.comicChapterDisplay');
  if (comicChapterDisplays != null) {
    for(i=0; i<=comicChapterDisplays.length-1; i++) {
      comicChapterDisplays[i].innerText = latestPage.title;
    }
  }
}

loadLatestComic();

const vol1ChapterLengths = [1, 30];

function getComicVolume(number) {
  if (number) {
    return "vol1";
  }
}

function getComicVolumeTitle(number) {
  if (number) {
    return "Hourglass Demons";
  }
}

function getComicChapter(number) {
  if (number <= 0) {
    return "frontmatter";
  } else if (number <= 30) {
    return "prologue";
  }
}

function getComicChapterTitle(number) {
  if (number <= 0) {
    return "Frontmatter";
  } else if (number <= 30) {
    return "The Council Convenes";
  }
}

function getComicChapterIndex(number) {
  if (number <= 0) {
    return 0;
  } else if (number <= 30) {
    return 1;
  }
}