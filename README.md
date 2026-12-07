# Personal Portfolio

A personal portfolio website built with plain HTML, CSS and JavaScript, as a project for ADA University.

> 🚧 Work in progress. This README will be completed when the site is finished.

## Pages

- **Home** (`index.html`): profile photo and a short introduction
- **About** (`about.html`): background, education, skills and interests
- **Projects** (`projects.html`): projects with descriptions, images and links

## Tech stack

- HTML5
- CSS3
- JavaScript (no frameworks)

## Project structure

```
├── index.html          Home page
├── about.html          About page
├── projects.html       Projects page
├── css/
│   ├── base.css        Colors, fonts, reset
│   ├── layout.css      Page structure and responsive rules
│   ├── components.css  Navbar, footer, buttons, cards
│   └── pages/          Styles for one page each
├── js/
│   ├── components.js   Builds the shared navbar and footer
│   ├── nav.js          Active link and mobile menu
│   ├── projects.js     Renders project cards
│   └── data/           Project content
├── assets/             Images and icons
└── docs/
    ├── ai-chat-log.md  Summary of my conversations with an AI assistant
    └── ai-chat-full.md Full transcript of those conversations
```

## AI assistance

I used an AI assistant (Claude) to learn the concepts and to help with the code structure.

- [docs/ai-chat-log.md](docs/ai-chat-log.md): my questions and a short summary of each answer
- [docs/ai-chat-full.md](docs/ai-chat-full.md): the full conversation, with every answer in full

The personal text on the site is written by me. The descriptions of my logic gates, teaching
and GENIUS Olympiad projects were drafted by the AI from my own explanations, at my request.

## How to run

1. Clone the repository.
2. Open `index.html` in a browser, or use the VS Code **Live Server** extension.
