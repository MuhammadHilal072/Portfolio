// Muhammad Hilal — Portfolio
// Moonlight Snow: falling snow, typing effect, scroll reveal, mobile nav.

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile nav ---------- */
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Typing effect ---------- */
  const typed = document.getElementById("typed");
  if (typed && !reduceMotion) {
    const roles = ["Web Developer", "React Developer", "Node.js Developer", "Problem Solver"];
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    function tick() {
      const word = roles[roleIndex];
      if (deleting) {
        charIndex -= 1;
        typed.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 45);
      } else {
        charIndex += 1;
        typed.textContent = roles[roleIndex].slice(0, charIndex);
        if (charIndex === roles[roleIndex].length) {
          deleting = true;
          setTimeout(tick, 1900);
          return;
        }
        setTimeout(tick, 85);
      }
    }
    setTimeout(tick, 2200);
  }

  /* ---------- Scroll reveal ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  /* ---------- Falling snow ---------- */
  const canvas = document.getElementById("snow");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  let flakes = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(130, Math.floor(width / 11));
    flakes = [];
    for (let i = 0; i < count; i += 1) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + 0.7,
        speed: Math.random() * 0.65 + 0.25,
        drift: Math.random() * 0.6 - 0.3,
        alpha: Math.random() * 0.55 + 0.25
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    flakes.forEach(function (flake) {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(244, 248, 255, " + flake.alpha + ")";
      ctx.fill();

      flake.y += flake.speed;
      flake.x += flake.drift;
      if (flake.y > height + 4) {
        flake.y = -4;
        flake.x = Math.random() * width;
      }
      if (flake.x > width + 4) flake.x = -4;
      if (flake.x < -4) flake.x = width + 4;
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();
