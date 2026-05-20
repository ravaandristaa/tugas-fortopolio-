// =========================
// NAVBAR ACTIVE
// =========================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

  link.addEventListener("click", function () {

    navLinks.forEach(item => {
      item.classList.remove("active");
    });

    this.classList.add("active");

  });

});


// =========================
// NAVBAR SCROLL EFFECT
// =========================

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".custom-nav");

  if (window.scrollY > 50) {

    navbar.classList.add("nav-scroll");

  } else {

    navbar.classList.remove("nav-scroll");

  }

});


// =========================
// EMAIL BUTTON
// =========================

const sendBtn = document.querySelector(".send-btn");
const emailInput = document.querySelector(".email-input");

if (sendBtn && emailInput) {

  sendBtn.addEventListener("click", () => {

    const email = emailInput.value.trim();

    // VALIDASI KOSONG
    if (email === "") {

      alert("Please enter your email!");
      return;

    }

    // VALIDASI EMAIL
    if (!email.includes("@") || !email.includes(".")) {

      alert("Email is not valid!");
      return;

    }

    // SUCCESS
    alert("Thank you! Your email has been sent.");

    // RESET
    emailInput.value = "";

  });

}


// =========================
// SCROLL ANIMATION
// =========================

const hiddenElements = document.querySelectorAll(
  ".skill-box, .project-card, .about-img, .contact-box"
);

const scrollAnimation = () => {

  hiddenElements.forEach(el => {

    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < window.innerHeight - 100) {

      el.classList.add("show-item");

    }

  });

};

window.addEventListener("scroll", scrollAnimation);

scrollAnimation();


// =========================
// READ MORE POPUP
// =========================

const readMoreBtn = document.querySelector('a[href="inggris.jpg"]');

if (readMoreBtn) {

  // buat popup
  const popupOverlay = document.createElement("div");

  popupOverlay.className = "popup-overlay";

  popupOverlay.innerHTML = `
    <div class="popup-content">

      <button class="close-popup">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <img src="inggris.jpg" alt="Preview">

    </div>
  `;

  document.body.appendChild(popupOverlay);

  // tombol buka popup
  readMoreBtn.addEventListener("click", (e) => {

    e.preventDefault();

    popupOverlay.classList.add("show-popup");

    document.body.style.overflow = "hidden";

  });

  // tombol close
  const closePopup = popupOverlay.querySelector(".close-popup");

  closePopup.addEventListener("click", () => {

    popupOverlay.classList.remove("show-popup");

    document.body.style.overflow = "auto";

  });

  // klik area hitam
  popupOverlay.addEventListener("click", (e) => {

    if (e.target === popupOverlay) {

      popupOverlay.classList.remove("show-popup");

      document.body.style.overflow = "auto";

    }

  });

}


// =========================
// TYPING EFFECT
// =========================

const typingText = document.querySelector(".typing-text");

if (typingText) {

  const words = [
    "Front End Developer",
    "UI Designer",
    "Creative Student",
    "Web Designer"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {

      typingText.textContent =
        currentWord.substring(0, charIndex--);

    } else {

      typingText.textContent =
        currentWord.substring(0, charIndex++);

    }

    if (!isDeleting && charIndex === currentWord.length) {

      isDeleting = true;

      setTimeout(typeEffect, 1200);

      return;

    }

    if (isDeleting && charIndex === 0) {

      isDeleting = false;

      wordIndex++;

      if (wordIndex >= words.length) {

        wordIndex = 0;

      }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

  }

  typeEffect();

}


// =========================
// READ MORE POPUP
// =========================

const readMoreBtn = document.querySelector("#readMoreBtn");

const popupOverlay = document.createElement("div");

popupOverlay.classList.add("popup-overlay");

popupOverlay.innerHTML = `
<div class="popup-content">

<button class="close-popup">
<i class="fa-solid fa-xmark"></i>
</button>

<img src="inggris.jpg" alt="Preview">

</div>
`;

document.body.appendChild(popupOverlay);

const closePopup = document.querySelector(".close-popup");

readMoreBtn.addEventListener("click", (e) => {

e.preventDefault();

popupOverlay.classList.add("show-popup");

document.body.style.overflow = "hidden";

});

closePopup.addEventListener("click", () => {

popupOverlay.classList.remove("show-popup");

document.body.style.overflow = "auto";

});

popupOverlay.addEventListener("click", (e) => {

if(e.target === popupOverlay){

popupOverlay.classList.remove("show-popup");

document.body.style.overflow = "auto";

}

});