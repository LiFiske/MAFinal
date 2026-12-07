/* =========================================================================
   Pidgey — a grey pigeon in a green & grey scarf. Study guide & review buddy.
   window.Pigeon.svg()  -> SVG markup string
   window.Pigeon.bubble(selector, text)  -> set speech text with a pop
   ========================================================================= */
(function () {
  "use strict";

  var SVG = [
    '<svg class="pidge" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pidgey the pigeon">',
    // feet
    '<g stroke="#e9933b" stroke-width="4" stroke-linecap="round" fill="none">',
    '<path d="M84 196 v16 M84 212 l-8 7 M84 212 l0 9 M84 212 l8 7"/>',
    '<path d="M116 196 v16 M116 212 l-8 7 M116 212 l0 9 M116 212 l8 7"/>',
    '</g>',
    // tail
    '<path d="M150 150 q34 6 44 24 q-22 6 -44 -4 z" fill="#6f7892"/>',
    // body
    '<ellipse cx="100" cy="150" rx="58" ry="56" fill="#8b93a6"/>',
    // belly highlight
    '<ellipse cx="100" cy="162" rx="36" ry="38" fill="#9aa2b4"/>',
    // left wing
    '<path d="M48 126 q-16 30 6 60 q16 10 30 2 q-28 -14 -20 -64 z" fill="#79818f"/>',
    // right wing
    '<path d="M152 126 q16 30 -6 60 q-16 10 -30 2 q28 -14 20 -64 z" fill="#79818f"/>',
    // head
    '<circle cx="100" cy="74" r="40" fill="#99a1b3"/>',
    // iridescent neck patch (ties to the green scarf)
    '<path d="M74 104 q26 16 52 0 q-4 14 -26 16 q-22 -2 -26 -16 z" fill="#2f9e6b" opacity="0.85"/>',
    // scarf — grey band
    '<path d="M68 96 q32 20 64 0 l5 11 q-37 22 -74 0 z" fill="#b9c1d0"/>',
    // scarf — green band
    '<path d="M70 104 q30 18 60 0 l5 10 q-35 20 -70 0 z" fill="#36a76f"/>',
    // scarf dangling end
    '<path d="M74 118 q-10 18 -4 40 l16 -3 q-4 -20 4 -34 z" fill="#36a76f"/>',
    '<path d="M74 118 q-6 10 -5 22 l12 -2 q-2 -12 3 -22 z" fill="#b9c1d0" opacity="0.6"/>',
    // eyes
    '<circle cx="86" cy="70" r="7" fill="#20242e"/>',
    '<circle cx="114" cy="70" r="7" fill="#20242e"/>',
    '<circle cx="88" cy="67" r="2.4" fill="#fff"/>',
    '<circle cx="116" cy="67" r="2.4" fill="#fff"/>',
    // beak
    '<path d="M100 78 l10 8 l-10 7 l-10 -7 z" fill="#e9933b"/>',
    '<path d="M100 86 l10 0 l-10 7 l-10 -7 z" fill="#d7822e"/>',
    "</svg>"
  ].join("");

  window.Pigeon = {
    svg: function () { return SVG; },
    bubble: function (el, text) {
      if (typeof el === "string") el = document.querySelector(el);
      if (!el) return;
      el.innerHTML = text;
      el.classList.remove("pop");
      // reflow to restart animation
      void el.offsetWidth;
      el.classList.add("pop");
    }
  };
})();
