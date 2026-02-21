gsap.registerPlugin(ScrollTrigger);

gsap.to(".progress-bar", {
  width: "100%",
  ease: "none",
  scrollTrigger: {
    scrub: true
  }
});
gsap.to(".headline span", {
  opacity: 1,
  y: -20,
  stagger: 0.05,
  duration: 0.8,
  ease: "power3.out"
});

gsap.to(".stat", {
  opacity: 1,
  y: -20,
  stagger: 0.2,
  delay: 0.8,
  duration: 0.8,
  ease: "power3.out"
});

const isMobile = window.matchMedia("(max-width: 768px)").matches;

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: isMobile ? "+=800" : "+=1000",
    scrub: 1.2,
    pin: true
  }
});

tl.to(".car", {
  y: isMobile ? -100 : -200,
  scale: isMobile ? 1.05 : 1.2,
  rotation: isMobile ? 2 : 5,
  filter: isMobile ? "none" : "blur(1px)"
})

.to(".headline", {
  scale: isMobile ? 1.05 : 1.2,
  opacity: 0.2
}, 0)

.to(".stats", {
  opacity: 0,
  y: isMobile ? -30 : -50
}, 0)

.to(".light-overlay", {
  scale: isMobile ? 1.2 : 1.3,
  opacity: 0.5
}, 0);