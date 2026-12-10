# Personal Portfolio

A personal portfolio website built with plain HTML, CSS and JavaScript, as a project for ADA University.
No frameworks or libraries: every animation and interaction is written by hand.

**Live website:** https://aynur2009.github.io/Portfollo/

## Pages

- **Home** (`index.html`): profile photo and a short introduction
- **About** (`about.html`): background, education, skills and interests
- **Projects** (`projects.html`): two sections, "Course projects" (Logic gates, Hour of Code and
  Robotics at ADA University, each with its YouTube video, plus this website as Project 4) and
  "Personal projects & achievements" (GENIUS Olympiad)
- **Game** (`game.html`): two mini games, chosen with tabs at the top of the page
  - *Memory match*: find the pairs of programming symbols (HTML, CSS, JavaScript, Python,
    databases, robotics, Git and my NOT gate), with a timer, move counter, progress bar,
    star score and a best result saved in the browser
  - *Logic gate challenge*: a circuit diagram shows the inputs of an AND, OR, NOT, NAND, NOR or
    XOR gate and you choose the output (0 or 1). Three levels (Easy, Medium, and Hard with two
    gates in a row), 10 questions per round, a score, and after every answer the gate's rule
    and truth table

The navbar and the footer (with my contact emails and LinkedIn) are shared by all pages.

## Design: "Circuit & Rose"

The design mixes a soft rose color palette with ideas from my robotics and logic gate projects:

- **NOT gate logo**: the gate I built myself is the logo. Clicking it switches between light and dark mode
  (NOT light = dark). The choice is saved and remembered on every page.
- **Line-follower track**: a line is drawn around my portrait on the Home page, with a small "robot" dot
  driving along it, like the line-follower robot from my robotics project.
- **Numbered sections** (01 Home, 02 About, 03 Projects, 04 Contact) and large serif headings.
- **Self-drawing timeline** on the About page: the line grows while you scroll through my education.
- **Project cards**: black-and-white pictures that get their color back on hover, a small 3D tilt and a
  rose spotlight that follows the mouse. Course projects with a video show their YouTube thumbnail
  with a round play button; the video plays right on the card (one at a time).
- **Footer**: "Let's talk" with a copy button next to each email address, and a link to my
  [LinkedIn profile](https://www.linkedin.com/in/aynurmammadzade/). The navbar has GitHub and
  LinkedIn icons; both open in a new tab.

### Accessibility

- Works with the keyboard: visible focus outlines and a "Skip to content" link.
- If "reduce motion" is turned on in the system settings, animations are switched off
  and all content is shown right away.
- Images have alt text; decorative elements are hidden from screen readers.
- Nothing is hidden behind an animation: without JavaScript the page text is still visible
  (the navbar, footer and project cards are built by JavaScript, so they need it).

## Tech stack

- HTML5
- CSS3 (custom properties, grid, flexbox, transitions)
- JavaScript (no frameworks)
- Git and GitHub

## Project structure

```
├── index.html            Home page
├── about.html            About page
├── projects.html         Projects page
├── game.html             Game page (Memory match + Logic gate challenge)
├── css/
│   ├── base.css          Colors, fonts, light/dark theme values, reset
│   ├── layout.css        Page structure, page titles, responsive rules
│   ├── components.css    Navbar, footer, buttons
│   ├── animations.css    All keyframes, scroll reveals, reduced-motion rules
│   └── pages/            Styles for one page each (home, about, projects, game)
├── js/
│   ├── theme.js          Light/dark mode (loaded first, so there is no flash)
│   ├── components.js     Builds the shared navbar and footer, copy-email button
│   ├── nav.js            Active link, mobile menu, sliding navbar pill
│   ├── projects.js       Builds the project sections and cards, hover effects, video player
│   ├── game.js           Memory game logic (shuffle, timer, moves, score)
│   ├── logic-game.js     Logic gate challenge (circuit drawings, questions, feedback)
│   ├── game-tabs.js      Switches between the two games on the Game page
│   ├── motion.js         Scroll animations and the About timeline
│   └── data/
│       ├── projects-data.js  The two project sections and their cards (text, videos, photos)
│       ├── game-cards.js     The 8 symbols of the memory game
│       └── logic-gates.js    The gates, their rules and the levels of the logic game
├── assets/
│   ├── icons/            Browser tab icon (favicon)
│   └── images/           Profile photo and project photos
└── docs/
    ├── ai-chat-log.md    Summary of my conversations with an AI assistant
    └── ai-chat-full.md   Full transcript of those conversations
```

To add a project, copy one block inside the right section of `js/data/projects-data.js` and change
the values. For a video, paste its YouTube link into `video`.
To change the contact emails, the GitHub link or the LinkedIn link, edit `SITE_CONFIG` at the top of `js/components.js`.

## How to run

1. Clone the repository:
   ```
   git clone https://github.com/Aynur2009/Portfollo.git
   ```
2. Open the folder in VS Code and start the **Live Server** extension
   (right-click `index.html` → "Open with Live Server").

Opening `index.html` directly in the browser also works, but Live Server is recommended:
it reloads the page automatically after every change, and the copy-email button works best
on `http://localhost` or `https://`.

## Deployment

The site is published with **GitHub Pages** from the `main` branch, root folder
(Settings → Pages → "Deploy from a branch"). Every push to `main` updates the live site
after a minute or two: https://aynur2009.github.io/Portfollo/

All links and file paths are relative (for example `css/base.css`, not `/css/base.css`), so the
site works both locally and inside the `/Portfollo/` folder on GitHub Pages. File names must
match exactly, including upper and lower case, because GitHub's servers are case-sensitive.

## Project status

- Done: Home, About, Projects and Game pages (Memory match and Logic gate challenge),
  light/dark mode, responsive layout, LinkedIn link, GitHub Pages deployment, and the
  Projects page with two sections and YouTube videos on the course projects (no placeholders left).

## AI assistance

I used an AI assistant (Claude) to learn the concepts and to help with the code structure and design.

- [docs/ai-chat-log.md](docs/ai-chat-log.md): my questions and a short summary of each answer
- [docs/ai-chat-full.md](docs/ai-chat-full.md): the full conversation, with every answer in full

The personal text on the site is written by me. The descriptions of my logic gates, teaching
and GENIUS Olympiad projects were drafted by the AI from my own explanations, at my request.
