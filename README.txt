MONKEYS & THE CAP SELLER - AR STORYBOOK (MindAR + A-Frame)

FILES
  index.html     AR app (open this on the phone)
  scenes.js      the 10 animated 3D scenes (one per page, all loop)
  targets.mind   compiled image targets (page 1..10 = targetIndex 0..9)
  Monkeys_and_Cap_Seller_Storybook.pdf   the book to print (A4 landscape)
  assets/        page images used to compile targets.mind
  lib/           aframe + mindar (local copies)

HOW TO RUN
  Camera needs HTTPS or localhost.
  1) PC test:   cd AR_Storybook  ->  python3 -m http.server 8000
                open http://localhost:8000  (point webcam at the PDF on screen)
  2) Phone:     upload the whole folder to any HTTPS host (GitHub Pages, Netlify,
                Cloudflare Pages) and open index.html's URL on the phone.
  Print the PDF (matte paper is best), then point the phone camera at each page.

NOTES
  - The "Z z z", "?" and "The End" text needs internet (A-Frame loads its font online).
  - If you change the page artwork, recompile targets.mind at
    https://hiukim.github.io/mind-ar-js-doc/tools/compile (upload pages in order 1..10).
  - Edit characters/animations in scenes.js (functions S[0]..S[9]).
