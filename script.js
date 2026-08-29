const body = document.body;

const header = document.getElementById("header");
const progress = document.getElementById("progress");

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// ================= FOOTER YEAR =================

document.getElementById("year").textContent =
  new Date().getFullYear();


// ================= SCROLL EFFECTS =================

window.addEventListener("scroll", () => {

  const scrollTop = window.scrollY;

  const docHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const scrollPercentage =
    docHeight
      ? (scrollTop / docHeight) * 100
      : 0;

  progress.style.width =
    `${scrollPercentage}%`;

  header.classList.toggle(
    "scrolled",
    scrollTop > 20
  );

});


// ================= MOBILE MENU =================

menuToggle.addEventListener("click", () => {

  const open =
    navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    open
  );

  menuToggle.textContent =
    open ? "×" : "☰";

});


document.querySelectorAll(
  ".nav-links a"
).forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.textContent = "☰";

  });

});

const sections = document.querySelectorAll(
  "main section[id]"
);

const setActiveNavLink = () => {

  let currentId = "home";

  sections.forEach(section => {

    const top = section.offsetTop - 140;
    const height = section.offsetHeight;

    if (window.scrollY >= top && window.scrollY < top + height) {
      currentId = section.id;
    }

  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isActive);
  });

};

window.addEventListener("scroll", setActiveNavLink);
window.addEventListener("load", setActiveNavLink);


// ================= DARK / LIGHT MODE =================

const savedTheme =
  localStorage.getItem(
    "portfolio-theme"
  );


if (savedTheme === "light") {

  body.classList.add("light");

  themeToggle.textContent = "☀";

}


themeToggle.addEventListener("click", () => {

  body.classList.toggle("light");

  const light =
    body.classList.contains("light");

  localStorage.setItem(
    "portfolio-theme",
    light ? "light" : "dark"
  );

  themeToggle.textContent =
    light ? "☀" : "☾";

});


// ================= SCROLL REVEAL =================

const observer =
  new IntersectionObserver(
    (entries, obs) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            "visible"
          );

          obs.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );


document.querySelectorAll(
  ".reveal"
).forEach(element => {

  observer.observe(element);

});


// ================= INTERNSHIP MODAL =================

const internshipModal = document.getElementById("internshipModal");
const internshipTrigger = document.querySelector(".internship-modal-trigger");
const slideshowImage = internshipModal.querySelector(".slideshow-image");
const slideshowCount = document.getElementById("slideshowCount");
const slideshowDay = document.getElementById("slideshowDay");
const slideshowDescription = document.getElementById("slideshowDescription");
const slideshowDays = Array.from(internshipModal.querySelectorAll(".internship-day"));
const slideshowSlides = slideshowDays.flatMap(day => {
  const dayNumber = day.querySelector(".day-heading span").textContent;
  const dayTitle = day.querySelector(".day-heading h3").textContent;
  const description = day.querySelector("p").textContent;

  return Array.from(day.querySelectorAll("img")).map(image => ({
    src: image.currentSrc || image.src,
    alt: image.alt,
    dayNumber,
    dayTitle,
    description
  }));
});
let currentSlide = 0;
let slideshowTimer;

const showInternshipSlide = index => {
  currentSlide = (index + slideshowSlides.length) % slideshowSlides.length;
  const slide = slideshowSlides[currentSlide];
  slideshowImage.src = slide.src;
  slideshowImage.alt = slide.alt;
  slideshowCount.textContent = `${currentSlide + 1} / ${slideshowSlides.length}`;
  slideshowDay.textContent = `${slide.dayNumber} - ${slide.dayTitle}`;
  slideshowDescription.textContent = slide.description;
};

const stopSlideshow = () => clearInterval(slideshowTimer);
const startSlideshow = () => {
  stopSlideshow();
  slideshowTimer = setInterval(() => showInternshipSlide(currentSlide + 1), 5000);
};

const internshipClose = () => {
  stopSlideshow();
  internshipModal.classList.remove("open");
  internshipModal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
  internshipTrigger.focus();
};

internshipTrigger.addEventListener("click", () => {
  showInternshipSlide(0);
  internshipModal.classList.add("open");
  internshipModal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  internshipModal.querySelector(".modal-close").focus();
  startSlideshow();
});

internshipModal.querySelectorAll("[data-internship-close]").forEach(control => {
  control.addEventListener("click", internshipClose);
});

document.getElementById("previousSlide").addEventListener("click", () => {
  showInternshipSlide(currentSlide - 1);
  startSlideshow();
});

document.getElementById("nextSlide").addEventListener("click", () => {
  showInternshipSlide(currentSlide + 1);
  startSlideshow();
});

internshipModal.querySelector(".internship-slideshow").addEventListener("mouseenter", stopSlideshow);
internshipModal.querySelector(".internship-slideshow").addEventListener("mouseleave", startSlideshow);


// ================= WEEK 2 INTERNSHIP MODAL =================

const week2Modal = document.getElementById("week2Modal");
const week2Trigger = document.querySelector(".internship-week2-trigger");
const week2Image = document.querySelector(".week2-slideshow-image");
const week2Count = document.getElementById("week2SlideshowCount");
const week2Day = document.getElementById("week2SlideshowDay");
const week2Description = document.getElementById("week2SlideshowDescription");
const week2Days = Array.from(week2Modal.querySelectorAll(".internship-day"));
const week2Slides = week2Days.flatMap(day => {
  const dayNumber = day.querySelector(".day-heading span").textContent;
  const dayTitle = day.querySelector(".day-heading h3").textContent;
  const description = day.querySelector("p").textContent;

  return Array.from(day.querySelectorAll("img")).map(image => ({
    src: image.currentSrc || image.src,
    alt: image.alt,
    dayNumber,
    dayTitle,
    description
  }));
});
let week2CurrentSlide = 0;
let week2Timer;

const showWeek2Slide = index => {
  week2CurrentSlide = (index + week2Slides.length) % week2Slides.length;
  const slide = week2Slides[week2CurrentSlide];
  week2Image.src = slide.src;
  week2Image.alt = slide.alt;
  week2Count.textContent = `${week2CurrentSlide + 1} / ${week2Slides.length}`;
  week2Day.textContent = `${slide.dayNumber} - ${slide.dayTitle}`;
  week2Description.textContent = slide.description;
};

const stopWeek2Slideshow = () => clearInterval(week2Timer);
const startWeek2Slideshow = () => {
  stopWeek2Slideshow();
  week2Timer = setInterval(() => showWeek2Slide(week2CurrentSlide + 1), 5000);
};

const closeWeek2Modal = () => {
  stopWeek2Slideshow();
  week2Modal.classList.remove("open");
  week2Modal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
  week2Trigger.focus();
};

week2Trigger.addEventListener("click", () => {
  showWeek2Slide(0);
  week2Modal.classList.add("open");
  week2Modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  week2Modal.querySelector(".modal-close").focus();
  startWeek2Slideshow();
});

week2Modal.querySelectorAll("[data-week2-close]").forEach(control => {
  control.addEventListener("click", closeWeek2Modal);
});

document.getElementById("week2PreviousSlide").addEventListener("click", () => {
  showWeek2Slide(week2CurrentSlide - 1);
  startWeek2Slideshow();
});

document.getElementById("week2NextSlide").addEventListener("click", () => {
  showWeek2Slide(week2CurrentSlide + 1);
  startWeek2Slideshow();
});

week2Modal.querySelector(".week2-slideshow").addEventListener("mouseenter", stopWeek2Slideshow);
week2Modal.querySelector(".week2-slideshow").addEventListener("mouseleave", startWeek2Slideshow);

// ================= WEEK 5 INTERNSHIP MODAL =================

const week5Modal = document.getElementById("week5Modal");
const week5Trigger = document.querySelector(".internship-week5-trigger");
const week5Image = document.querySelector(".week5-slideshow-image");
const week5Count = document.getElementById("week5SlideshowCount");
const week5Day = document.getElementById("week5SlideshowDay");
const week5Description = document.getElementById("week5SlideshowDescription");
const week5Days = Array.from(week5Modal.querySelectorAll(".internship-day"));
const week5Slides = week5Days.flatMap(day => {
  const dayNumber = day.querySelector(".day-heading span").textContent;
  const dayTitle = day.querySelector(".day-heading h3").textContent;
  const description = day.querySelector("p").textContent;

  return Array.from(day.querySelectorAll("img")).map(image => ({
    src: image.currentSrc || image.src,
    alt: image.alt,
    dayNumber,
    dayTitle,
    description
  }));
});
let week5CurrentSlide = 0;
let week5Timer;

const showWeek5Slide = index => {
  week5CurrentSlide = (index + week5Slides.length) % week5Slides.length;
  const slide = week5Slides[week5CurrentSlide];
  week5Image.src = slide.src;
  week5Image.alt = slide.alt;
  week5Count.textContent = `${week5CurrentSlide + 1} / ${week5Slides.length}`;
  week5Day.textContent = `${slide.dayNumber} - ${slide.dayTitle}`;
  week5Description.textContent = slide.description;
};

const stopWeek5Slideshow = () => clearInterval(week5Timer);
const startWeek5Slideshow = () => {
  stopWeek5Slideshow();
  week5Timer = setInterval(() => showWeek5Slide(week5CurrentSlide + 1), 5000);
};

const closeWeek5Modal = () => {
  stopWeek5Slideshow();
  week5Modal.classList.remove("open");
  week5Modal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
  week5Trigger.focus();
};

week5Trigger.addEventListener("click", () => {
  showWeek5Slide(0);
  week5Modal.classList.add("open");
  week5Modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  week5Modal.querySelector(".modal-close").focus();
  startWeek5Slideshow();
});

week5Modal.querySelectorAll("[data-week5-close]").forEach(control => {
  control.addEventListener("click", closeWeek5Modal);
});

document.getElementById("week5PreviousSlide").addEventListener("click", () => {
  showWeek5Slide(week5CurrentSlide - 1);
  startWeek5Slideshow();
});

document.getElementById("week5NextSlide").addEventListener("click", () => {
  showWeek5Slide(week5CurrentSlide + 1);
  startWeek5Slideshow();
});

week5Modal.querySelector(".week5-slideshow").addEventListener("mouseenter", stopWeek5Slideshow);
week5Modal.querySelector(".week5-slideshow").addEventListener("mouseleave", startWeek5Slideshow);

// ================= WEEK 4 INTERNSHIP MODAL =================

const week4Modal = document.getElementById("week4Modal");
const week4Trigger = document.querySelector(".internship-week4-trigger");
const week4Image = document.querySelector(".week4-slideshow-image");
const week4Count = document.getElementById("week4SlideshowCount");
const week4Day = document.getElementById("week4SlideshowDay");
const week4Description = document.getElementById("week4SlideshowDescription");
const week4Days = Array.from(week4Modal.querySelectorAll(".internship-day"));
const week4Slides = week4Days.flatMap(day => {
  const dayNumber = day.querySelector(".day-heading span").textContent;
  const dayTitle = day.querySelector(".day-heading h3").textContent;
  const description = day.querySelector("p").textContent;

  return Array.from(day.querySelectorAll("img")).map(image => ({
    src: image.currentSrc || image.src,
    alt: image.alt,
    dayNumber,
    dayTitle,
    description
  }));
});
let week4CurrentSlide = 0;
let week4Timer;

const showWeek4Slide = index => {
  week4CurrentSlide = (index + week4Slides.length) % week4Slides.length;
  const slide = week4Slides[week4CurrentSlide];
  week4Image.src = slide.src;
  week4Image.alt = slide.alt;
  week4Count.textContent = `${week4CurrentSlide + 1} / ${week4Slides.length}`;
  week4Day.textContent = `${slide.dayNumber} - ${slide.dayTitle}`;
  week4Description.textContent = slide.description;
};

const stopWeek4Slideshow = () => clearInterval(week4Timer);
const startWeek4Slideshow = () => {
  stopWeek4Slideshow();
  week4Timer = setInterval(() => showWeek4Slide(week4CurrentSlide + 1), 5000);
};

const closeWeek4Modal = () => {
  stopWeek4Slideshow();
  week4Modal.classList.remove("open");
  week4Modal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
  week4Trigger.focus();
};

week4Trigger.addEventListener("click", () => {
  showWeek4Slide(0);
  week4Modal.classList.add("open");
  week4Modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  week4Modal.querySelector(".modal-close").focus();
  startWeek4Slideshow();
});

week4Modal.querySelectorAll("[data-week4-close]").forEach(control => {
  control.addEventListener("click", closeWeek4Modal);
});

document.getElementById("week4PreviousSlide").addEventListener("click", () => {
  showWeek4Slide(week4CurrentSlide - 1);
  startWeek4Slideshow();
});

document.getElementById("week4NextSlide").addEventListener("click", () => {
  showWeek4Slide(week4CurrentSlide + 1);
  startWeek4Slideshow();
});

week4Modal.querySelector(".week4-slideshow").addEventListener("mouseenter", stopWeek4Slideshow);
week4Modal.querySelector(".week4-slideshow").addEventListener("mouseleave", startWeek4Slideshow);

// ================= WEEK 3 INTERNSHIP MODAL =================

const week3Modal = document.getElementById("week3Modal");
const week3Trigger = document.querySelector(".internship-week3-trigger");
const week3Image = document.querySelector(".week3-slideshow-image");
const week3Count = document.getElementById("week3SlideshowCount");
const week3Day = document.getElementById("week3SlideshowDay");
const week3Description = document.getElementById("week3SlideshowDescription");
const week3Days = Array.from(week3Modal.querySelectorAll(".internship-day"));
const week3Slides = week3Days.flatMap(day => {
  const dayNumber = day.querySelector(".day-heading span").textContent;
  const dayTitle = day.querySelector(".day-heading h3").textContent;
  const description = day.querySelector("p").textContent;

  return Array.from(day.querySelectorAll("img")).map(image => ({
    src: image.currentSrc || image.src,
    alt: image.alt,
    dayNumber,
    dayTitle,
    description
  }));
});
let week3CurrentSlide = 0;
let week3Timer;

const showWeek3Slide = index => {
  week3CurrentSlide = (index + week3Slides.length) % week3Slides.length;
  const slide = week3Slides[week3CurrentSlide];
  week3Image.src = slide.src;
  week3Image.alt = slide.alt;
  week3Count.textContent = `${week3CurrentSlide + 1} / ${week3Slides.length}`;
  week3Day.textContent = `${slide.dayNumber} - ${slide.dayTitle}`;
  week3Description.textContent = slide.description;
};

const stopWeek3Slideshow = () => clearInterval(week3Timer);
const startWeek3Slideshow = () => {
  stopWeek3Slideshow();
  week3Timer = setInterval(() => showWeek3Slide(week3CurrentSlide + 1), 5000);
};

const closeWeek3Modal = () => {
  stopWeek3Slideshow();
  week3Modal.classList.remove("open");
  week3Modal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
  week3Trigger.focus();
};

week3Trigger.addEventListener("click", () => {
  showWeek3Slide(0);
  week3Modal.classList.add("open");
  week3Modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  week3Modal.querySelector(".modal-close").focus();
  startWeek3Slideshow();
});

week3Modal.querySelectorAll("[data-week3-close]").forEach(control => {
  control.addEventListener("click", closeWeek3Modal);
});

document.getElementById("week3PreviousSlide").addEventListener("click", () => {
  showWeek3Slide(week3CurrentSlide - 1);
  startWeek3Slideshow();
});

document.getElementById("week3NextSlide").addEventListener("click", () => {
  showWeek3Slide(week3CurrentSlide + 1);
  startWeek3Slideshow();
});

week3Modal.querySelector(".week3-slideshow").addEventListener("mouseenter", stopWeek3Slideshow);
week3Modal.querySelector(".week3-slideshow").addEventListener("mouseleave", startWeek3Slideshow);

document.querySelectorAll(".folder-tab:not(.internship-modal-trigger):not(.internship-week2-trigger):not(.internship-week3-trigger):not(.internship-week4-trigger):not(.internship-week5-trigger)").forEach(button => {
  button.addEventListener("click", () => {
    const content = document.getElementById(button.getAttribute("aria-controls"));
    const open = !content.hidden;
    content.hidden = open;
    button.setAttribute("aria-expanded", String(!open));
    button.closest(".internship-folder").classList.toggle("is-open", !open);
  });
});


// ================= CONTACT FORM =================

const form =
  document.getElementById(
    "contactForm"
  );

const status =
  document.getElementById(
    "formStatus"
  );


form.addEventListener(
  "submit",
  event => {

    event.preventDefault();

    const name =
      document
        .getElementById("name")
        .value
        .trim();

    status.textContent =
      `Thanks, ${name || "there"}! Your message is ready to send.`;

    form.reset();

  }
);


// ================= SMOOTH NAVIGATION =================

document.querySelectorAll(
  'a[href^="#"]'
).forEach(anchor => {

  anchor.addEventListener(
    "click",
    event => {

      const target =
        document.querySelector(
          anchor.getAttribute("href")
        );

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    }
  );

});


// ================= FAVORITE / PROJECT MODALS =================

const cardModal = document.getElementById("cardModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalClose = cardModal.querySelector(".modal-close");
const modalImagePreview = document.getElementById("modalImagePreview");
const modalImage = document.getElementById("modalImage");
const projectGallery = document.getElementById("projectGallery");
const projectLightbox = document.getElementById("projectLightbox");
const projectLightboxImage = document.getElementById("projectLightboxImage");
const projectLightboxDescription = document.getElementById("projectLightboxDescription");
let lastProjectImage;
let lastModalTrigger;

const closeModal = () => {
  cardModal.classList.remove("open");
  cardModal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
  lastModalTrigger?.focus();
};

const openModal = (trigger, selectedImage = null) => {
  lastModalTrigger = trigger;
  modalTitle.textContent = trigger.dataset.modalTitle;
  modalText.textContent = trigger.dataset.modalText;
  modalImagePreview.hidden = !selectedImage;
  if (selectedImage) {
    modalImage.src = selectedImage.currentSrc || selectedImage.src;
    modalImage.alt = selectedImage.alt;
  }
  const galleryName = trigger.dataset.projectGallery;
  projectGallery.hidden = !galleryName;
  projectGallery.querySelectorAll("[data-gallery]").forEach(item => {
    item.classList.toggle("is-visible", item.dataset.gallery === galleryName);
  });
  projectGallery.querySelectorAll("[data-gallery-heading]").forEach(item => {
    item.classList.toggle("is-visible", item.dataset.galleryHeading === galleryName);
  });
  cardModal.classList.add("open");
  cardModal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  modalClose.focus();
};

document.querySelectorAll(".modal-trigger").forEach(trigger => {
  trigger.addEventListener("click", () => openModal(trigger));

  trigger.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(trigger);
    }
  });
});

document.querySelectorAll(".favorite .favorite-wallpaper img").forEach(image => {
  image.setAttribute("tabindex", "0");
  image.setAttribute("role", "button");

  const openImageModal = event => {
    event.stopPropagation();
    openModal(image.closest(".favorite"), image);
  };

  image.addEventListener("click", openImageModal);
  image.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openImageModal(event);
    }
  });
});

const closeProjectLightbox = () => {
  projectLightbox.classList.remove("open");
  projectLightbox.setAttribute("aria-hidden", "true");
  lastProjectImage?.focus();
};

const openProjectLightbox = image => {
  lastProjectImage = image;
  projectLightboxImage.src = image.currentSrc || image.src;
  projectLightboxImage.alt = image.alt;
  projectLightboxDescription.textContent = image.alt;
  projectLightbox.classList.add("open");
  projectLightbox.setAttribute("aria-hidden", "false");
  projectLightbox.querySelector(".modal-close").focus();
};

projectGallery.querySelectorAll(".project-gallery-group img").forEach(image => {
  image.setAttribute("tabindex", "0");
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", `View larger image: ${image.alt}`);
  image.addEventListener("click", event => {
    event.stopPropagation();
    openProjectLightbox(image);
  });
  image.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectLightbox(image);
    }
  });
});

projectLightbox.querySelectorAll("[data-project-lightbox-close]").forEach(control => {
  control.addEventListener("click", closeProjectLightbox);
});

cardModal.querySelectorAll("[data-modal-close]").forEach(control => {
  control.addEventListener("click", closeModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && projectLightbox.classList.contains("open")) {
    closeProjectLightbox();
    return;
  }

  if (event.key === "Escape" && internshipModal.classList.contains("open")) {
    internshipClose();
  }

  if (event.key === "Escape" && week2Modal.classList.contains("open")) {
    closeWeek2Modal();
  }

  if (event.key === "Escape" && week3Modal.classList.contains("open")) {
    closeWeek3Modal();
  }

  if (event.key === "Escape" && week4Modal.classList.contains("open")) {
    closeWeek4Modal();
  }

  if (event.key === "Escape" && week5Modal.classList.contains("open")) {
    closeWeek5Modal();
  }

  if (event.key === "Escape" && cardModal.classList.contains("open")) {
    closeModal();
  }

});
