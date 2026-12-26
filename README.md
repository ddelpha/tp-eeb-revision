# Atelier EEB

[Open the study site](https://ddelpha.github.io/tp-eeb-revision/)

Static, no dependencies at runtime. Open index.html directly, use VS Code Live Server or run python3 -m http.server 8000 from this folder. GitHub Pages serves the root of main.

- Edit questions.js to add an item. Fields are competence number, prompt, correct option, two distractors and explanation. The app shuffles options.
- Edit workshops.js for the three mock practicals. Separate checklist tasks with a pipe.
- Edit guide.md and run python3 build.py with Pandoc available. Commit chapters.js alongside the source.
- index.html, app.js and style.css control layout and interactions. No private data belongs in these public files. Practice records are held in browser local storage, separately per device and origin.

Independent preparation for RNCP37442. Practice exercises are original simulations, not released exam papers. Refer to the current national framework and centre instructions.

## Practical dossiers
Edit dossiers.js for the coordinates, technical assumptions, functional chains and test cases. The order matches workshops.js. practical.js renders the elevations, diagrams, printable candidate and answer sheets and browser-local notes. Positions are mock panel coordinates only. Do not copy private course packs into this public project.

## Flashcards
decks.js contains French question/answer pairs adapted by topic and position from seven earlier review sets. Repeated subjects are intentional. Keep IDs and array positions stable so local progress still maps to the right card. Append new items instead of reordering. flash.js handles search, illustrations, self-assessment and shuffle. The quiz score is separate. Use #cards/all for cross-deck search.
