document.addEventListener("DOMContentLoaded", () => {

  gsap.registerPlugin(ScrollTrigger);


gsap.from(".hero-content h1", {
  scrollTrigger: {
    trigger: ".hero-content h1",
    start: "top 80%",
  },
  y: 100,
  opacity: 0,
  duration: 1.5,
  ease: "power3.out",
});

gsap.from(".laranja", {
  scrollTrigger: {
    trigger: ".laranja",
    start: "top 90%",
  },
  scale: 0.5,
  opacity: 0,
  duration: 1,
  ease: "back.out(1.7)",
});


  // --- SETUP: LOCOMOTIVE SCROLL ---
  const scrollContainer = document.querySelector(".smooth-scroll");

  const locoScroll = new LocomotiveScroll({
    el: scrollContainer,
    smooth: true,
    multiplier: 1,
  });
const scroll = new LocomotiveScroll({
  el: document.querySelector(".smooth-scroll"),
  smooth: true,
  lerp: 0.1, // suavidade do scroll
});


  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy(scrollContainer, {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, { duration: 0, disableLerp: true })
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: scrollContainer.style.transform ? "transform" : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  ScrollTrigger.defaults({ scroller: ".smooth-scroll" });

  // --- ANIMATION SECTION ---
  
  ScrollTrigger.matchMedia({
    "(min-width: 1024px)": function () {
      // first section animation
      const tl1 = gsap.timeline({
        scrollTrigger: {
          trigger: ".second-section",
          start: "20% 100%",
          end: "50% 50%",
          scrub: true,
          // markers: true
        }
      });

      tl1.to("#laranja", {
        top: "138%",
        left: 0,
        rotate: "50deg",
      }, 'laranja');

      tl1.to("#orange", {
        width: "8vw",
        top: "125%",
        left: "88%"
      }, 'laranja')
      
      // second section animation
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".third-section",
          start: "20% 100%",
          end: "50% 50%",
          scrub: true,
          // markers: true
        }
      });

      tl2.to("#laranja", {
        top: "223%",
        left: "43%",
        width: "13vw",
        rotate: "-0deg",
      }, 'fruit');

      tl2.to("#fruit", {
        rotate: "-0deg",
      }, 'fruit');

    },
  });

  // Force a refresh after setup
  ScrollTrigger.refresh();
});

