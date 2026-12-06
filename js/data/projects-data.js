// ==========================================================================
// projects-data.js
// The CONTENT of the Projects page. No HTML here, only information.
// To add a project: copy one { ... } block, paste it into the list,
// and change the values. js/projects.js turns each block into a card.
//
// Fields:
//   title        name of the project                          (required)
//   context      where/when it was made, e.g. "Course project · 2026"
//   description  2–4 sentences in your own words: what it does, why you made it,
//                what you learned                              (required)
//   image        path to a screenshot in assets/images/projects/
//                (leave "" to show a colored placeholder)
//   imageAlt     short description of the screenshot, for screen readers
//   tags         tools and languages you used
//   links        codeUrl = GitHub repo, demoUrl = live version (leave "" if none)
// ==========================================================================

const PROJECTS = [
  {
    title: "Personal portfolio website",
    context: "[COURSE NAME] · ADA University · 2026",
    description:
      "[IN YOUR OWN WORDS: why you built this site, what was new or hard for you, " +
      "and what you learned about HTML, CSS, JavaScript and Git]",
    image: "",
    imageAlt: "Home page of the portfolio website",
    tags: ["HTML", "CSS", "JavaScript", "Git"],
    links: {
      codeUrl: "https://github.com/Aynur2009/Portfollo",
      demoUrl: "",
    },
  },
  {
    title: "[PROJECT 2 TITLE]",
    context: "[COURSE / PERSONAL / HACKATHON] · [YEAR]",
    description: "[WHAT IT DOES, WHY YOU MADE IT, YOUR PART IN IT]",
    image: "",
    imageAlt: "[DESCRIBE THE SCREENSHOT]",
    tags: ["[TOOL 1]", "[TOOL 2]"],
    links: {
      codeUrl: "",
      demoUrl: "",
    },
  },
  {
    title: "[PROJECT 3 TITLE]",
    context: "[COURSE / PERSONAL / HACKATHON] · [YEAR]",
    description: "[WHAT IT DOES, WHY YOU MADE IT, YOUR PART IN IT]",
    image: "",
    imageAlt: "[DESCRIBE THE SCREENSHOT]",
    tags: ["[TOOL 1]", "[TOOL 2]"],
    links: {
      codeUrl: "",
      demoUrl: "",
    },
  },
];
