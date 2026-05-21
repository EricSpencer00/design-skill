/* ============================================================
   EricSpencer.us / design-skill — motion
   Vanilla Motion. Reduced-motion-aware. Ease-out only.
   ============================================================ */

import { animate, inView, scroll, stagger } from "https://cdn.jsdelivr.net/npm/motion@11.18.2/+esm";

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReduced) {
  // Reveal everything immediately, skip all motion.
  document.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-revealed"));
  document.querySelectorAll("[data-split]").forEach(el => {
    el.querySelectorAll(".split-char").forEach(c => c.classList.add("is-revealed"));
  });
} else {
  init();
}

function init() {
  splitHero();
  revealOnView();
  scrollRule();
  countSectionNumbers();
}

/* ---- 1. Masthead / hero character reveal --------------------- */
function splitHero() {
  document.querySelectorAll("[data-split]").forEach(el => {
    // Wrap each character of each text node in a <span class="split-char">.
    // Preserves inline children (<em>, <a>) as atomic units that themselves
    // get split internally so emphasis stays in place.
    splitElementChars(el);

    const chars = el.querySelectorAll(".split-char");
    animate(
      chars,
      { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] },
      {
        duration: 0.7,
        delay: stagger(0.018, { startDelay: 0.15 }),
        ease: [0.16, 1, 0.3, 1], // ease-out-expo
      }
    );
  });
}

function splitElementChars(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue && node.nodeValue.trim().length > 0) textNodes.push(node);
  }
  textNodes.forEach(textNode => {
    const frag = document.createDocumentFragment();
    // Split on whitespace, preserving the whitespace tokens. Each non-space
    // token becomes a .split-word wrapper holding inline-block .split-char
    // children — this keeps characters from breaking across lines mid-word
    // while still letting us animate them independently.
    const tokens = textNode.nodeValue.split(/(\s+)/);
    tokens.forEach(token => {
      if (token.length === 0) return;
      if (/^\s+$/.test(token)) {
        frag.appendChild(document.createTextNode(token));
        return;
      }
      const word = document.createElement("span");
      word.className = "split-word";
      [...token].forEach(char => {
        const span = document.createElement("span");
        span.className = "split-char";
        span.textContent = char;
        word.appendChild(span);
      });
      frag.appendChild(word);
    });
    textNode.parentNode.replaceChild(frag, textNode);
  });
}

/* ---- 2. In-view reveal --------------------------------------- */
function revealOnView() {
  document.querySelectorAll("[data-reveal]").forEach(el => {
    inView(el, () => {
      animate(
        el,
        { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] },
        { duration: 0.6, ease: [0.25, 1, 0.5, 1] } // ease-out-quart
      );
      el.classList.add("is-revealed");
      return () => {}; // run once
    }, { margin: "0px 0px -10% 0px" });
  });
}

/* ---- 3. Scroll-linked ochre rule ----------------------------- */
function scrollRule() {
  const fill = document.querySelector(".scroll-rule__fill");
  if (!fill) return;
  scroll(
    (progress) => {
      fill.style.height = `${Math.min(progress * 100, 100)}%`;
    }
  );
}

/* ---- 4. Section numbers count up on entry -------------------- */
function countSectionNumbers() {
  document.querySelectorAll("[data-counter]").forEach(el => {
    const target = parseInt(el.dataset.counter, 10);
    if (!Number.isFinite(target)) return;
    const prefix = "№ ";
    const pad = (n) => n.toString().padStart(2, "0");
    el.textContent = `${prefix}00`;

    inView(el, () => {
      animate(
        0,
        target,
        {
          duration: 0.7,
          ease: [0.25, 1, 0.5, 1],
          onUpdate: (v) => {
            el.textContent = `${prefix}${pad(Math.round(v))}`;
          },
        }
      );
      return () => {};
    }, { margin: "0px 0px -20% 0px" });
  });
}
