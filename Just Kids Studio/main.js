document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});


const words = gsap.utils.toArray(".text-wrapperr p");

const tl = gsap.timeline({repeat: -1, repeatDelay: 0});

words.forEach(word => {
  const splitTitle = new SplitTextJS(word);

  const isMobile = window.innerWidth < 768;

  tl.from(splitTitle.chars, {
      opacity: 0,
      y: isMobile ? 40 : 80, // smaller distance on mobile
      rotateX: isMobile ? -45 : -90,
      stagger: 0.02
    }, "<")
    .to(splitTitle.chars, {
      opacity: 0,
      y: isMobile ? -40 : -80,
      rotateX: isMobile ? 45 : 90,
      stagger: 0.02
    }, "<1");
});
if(window.innerWidth < 480) {
  gsap.set(".text-wrapperr", { scale: 0.9 });
}



ScrollReveal({
  distance: "40px",
  duration: 900,
  easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", // bouncy feel
  reset: false
});
ScrollReveal().reveal(".section__header", {
  origin: "top",
  delay: 100
});

ScrollReveal().reveal(".section__description", {
  origin: "bottom",
  delay: 200,
  interval: 150
});
ScrollReveal().reveal(".portfolio__card", {
  origin: "bottom",
  interval: 200,
  scale: 0.85
});

gsap.to(".about__container img", {
  y: -10,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

gsap.registerPlugin(ScrollTrigger);
gsap.from(".portfolio__card", {
  scrollTrigger: {
    trigger: ".portfolio__grid",
    start: "top 80%",
  },
  opacity: 0,
  y: 60,
  scale: 0.8,
  stagger: 0.2,
  duration: 1,
  ease: "back.out(1.7)"
});

gsap.from(".nav__links li", {
  y: -20,
  opacity: 0,
  stagger: 0.08,
  duration: 0.8,
  ease: "back.out(1.7)"
});
gsap.from(".nav__logo img", {
  rotation: -8,
  scale: 0.8,
  opacity: 0,
  duration: 1,
  ease: "elastic.out(1, 0.4)"
});

document.querySelectorAll('.portfolio__card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, {
      scale: 1.1,
      rotation: -2,
      duration: 0.4,
      ease: "elastic.out(1, 0.5)"
    });
  });
  
  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      scale: 1,
      rotation: 0,
      duration: 0.4,
      ease: "elastic.out(1, 0.5)"
    });
  });
});


ScrollReveal().reveal(".about__container .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".about__container .section__description", {
  ...scrollRevealOption,
  delay: 500,
  interval: 500,
});
ScrollReveal().reveal(".about__container img", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".service__container .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".service__container .section__description", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".service__card", {
  duration: 1000,
  delay: 1000,
  interval: 500,
});

const swiper = new Swiper(".swiper", {
  loop: true,
  pagination: {
    el: ".swiper-pagination",
  },
});

ScrollReveal().reveal(".blog__content .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".blog__content h4", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".blog__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".blog__content .blog__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

const instagram = document.querySelector(".instagram__flex");

Array.from(instagram.children).forEach((item) => {
  const duplicateNode = item.cloneNode(true);
  duplicateNode.setAttribute("aria-hidden", true);
  instagram.appendChild(duplicateNode);
});



});

