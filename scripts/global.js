let lastScrollY = window.scrollY;
const navbar = document.getElementsByClassName("navbar")[0];

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > lastScrollY && currentScrollY > 60) {
    navbar.style.transform = `translateY(-100%)`;
  } else {
    navbar.style.transform = `unset`;
  }
})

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

var plusXs = document.querySelectorAll('.plusX');
if (plusXs != null) {
  for(i=0; i<=plusXs.length-1; i++) {
    plusXs[i].addEventListener('click', function() {
      this.classList.toggle('active');
    }, false);
  }
}

var admonitions = document.querySelectorAll('.admonition');
if (admonitions != null) {
  for(i=0; i<=admonitions.length-1; i++) {
    admonitions[i].insertAdjacentHTML('afterbegin', `<p class="admonitionContent">${admonitions[i].getAttribute("data-text")}</p>`);
  }
}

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