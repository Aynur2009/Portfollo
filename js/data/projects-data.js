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
//   video        YouTube link, shown under the description (leave out if none).
//                Add "&t=53s" to the link to start the video at 0:53.
//   tags         tools and languages you used
//   links        codeUrl = GitHub repo, demoUrl = live version (leave "" if none)
// ==========================================================================

const PROJECTS = [
  {
    title: "Personal portfolio website",
    context: "Web development project · ADA University · 2026",
    description:
      "I made this site so people can get to know me and see my projects in one place. " +
      "I built it with plain HTML, CSS and JavaScript, and used Git and GitHub to save " +
      "every step. The hardest part was making it look right on both phones and laptops. " +
      "I also learned how JavaScript makes a page interactive, like the NOT gate logo " +
      "that switches dark mode and the two mini games.",
    image: "assets/images/projects/portfolio-home.jpg",
    imageAlt: "Home page of the portfolio website in dark mode, with my name, a short introduction and my photo",
    tags: ["HTML", "CSS", "JavaScript", "Git"],
    links: {
      codeUrl: "https://github.com/Aynur2009/Portfollo",
      demoUrl: "",
    },
  },
  {
    title: "Building logic gates",
    context: "Team project",
    description:
      "In this project our team worked with logic gates. My teammates made the AND, OR " +
      "and NOR gates, and I made the NOT gate myself. It helped me see how computers " +
      "make simple yes-or-no decisions.",
    image: "assets/images/projects/logic-gates.jpg",
    imageAlt: "Hands building a logic gate circuit on a breadboard with yellow wires and a red LED",
    video: "https://www.youtube.com/watch?v=P3U-ShjQXOs",
    tags: ["Logic gates", "Digital logic", "Robotics", "Teamwork"],
    links: {
      codeUrl: "",
      demoUrl: "",
    },
  },
  {
    title: "Teaching kids to code",
    context: "Volunteering · CS Education Week 2026",
    description:
      "During CS Education Week we spent a lesson with school kids and taught them the " +
      "basics of coding. We helped them with their first programs, and at the end " +
      "everyone got a certificate. Seeing them get excited about programming was the best part.",
    image: "assets/images/projects/coding-class.webp",
    imageAlt: "Group selfie with a class of school students holding their certificates",
    video: "https://www.youtube.com/watch?v=RF95Dk0avrs",
    tags: ["Teaching", "Coding for kids", "Hour of AI", "Volunteering"],
    links: {
      codeUrl: "",
      demoUrl: "",
    },
  },
  {
    title: "GENIUS Olympiad in the USA",
    context: "International competition · Robotics",
    description:
      "Our team went to the GENIUS Olympiad in the USA and represented Azerbaijan in " +
      "robotics. It was amazing to meet students from so many different countries and " +
      "see what they had built.",
    image: "assets/images/projects/genius-olympiad.webp",
    imageAlt: "Students on stage at the GENIUS Olympiad holding their countries' flags, including Azerbaijan",
    video: "https://www.youtube.com/watch?v=jeVi4x_jpzk&t=53s",
    tags: ["Robotics", "Competition", "Teamwork", "International"],
    links: {
      codeUrl: "",
      demoUrl: "",
    },
  },
];
