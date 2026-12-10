// ==========================================================================
// projects-data.js
// The CONTENT of the Projects page. No HTML here, only information.
// The page has two sections; each section has its own list of projects.
// To add a project: copy one { ... } block inside the right section,
// paste it into the list, and change the values.
// js/projects.js turns each section into a heading and each block into a card.
//
// Section fields:
//   id           short name, used for the heading's id
//   number       small label above the heading, e.g. "03.1"
//   label        shown after the number, e.g. "ADA University" ("" if none)
//   title        heading of the section
//   numbered     true = cards get a "Project 1", "Project 2" … pill
//
// Project fields:
//   title        name of the project                          (required)
//   context      where/when it was made, e.g. "Course project · 2026"
//   description  2–4 sentences in your own words: what it does, why you made it,
//                what you learned                              (required)
//   video        YouTube link. The card then shows the video's thumbnail with a
//                play button, and the video plays on the card when clicked.
//                Add "&t=53s" to the link to start the video at 0:53.
//   image        path to a photo in assets/images/projects/ (used when there
//                is no video; leave "" to show a colored placeholder)
//   imageAlt     short description of the photo or thumbnail, for screen readers
//   tags         tools and topics
//   links        codeUrl = GitHub repo, demoUrl = live version (leave "" if none)
// ==========================================================================

const PROJECT_SECTIONS = [
  {
    id: "course",
    number: "03.1",
    label: "ADA University",
    title: "Course projects",
    numbered: true,
    projects: [
      {
        title: "Building logic gates",
        context: "Team project",
        description:
          "In this project our team worked with logic gates. My teammates made the AND, OR " +
          "and NOR gates, and I made the NOT gate myself. It helped me see how computers " +
          "make simple yes-or-no decisions.",
        video: "https://www.youtube.com/watch?v=P3U-ShjQXOs",
        imageAlt: "Video thumbnail: Logic Gates project",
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
        video: "https://www.youtube.com/watch?v=RF95Dk0avrs",
        imageAlt: "Video thumbnail: Hour of Code project",
        tags: ["Teaching", "Coding for kids", "Hour of AI", "Volunteering"],
        links: {
          codeUrl: "",
          demoUrl: "",
        },
      },
      {
        title: "Robotics",
        context: "Team project · ADA University",
        description:
          "Our team (Team 16) built a LEGO line-follower robot. It follows the edge " +
          "of black tape using a color sensor, and a gyro sensor helps it find the " +
          "line again if it gets lost. We tested it in a simulation first, found " +
          "mistakes in our code and fixed them. Our first code didn't work on the " +
          "harder track, so we wrote a second version that handles sharp corners " +
          "better.",
        video: "https://www.youtube.com/watch?v=jeVi4x_jpzk&t=53s",
        imageAlt: "Video thumbnail: Robotics project",
        tags: ["Robotics", "LEGO", "Sensors", "Teamwork"],
        links: {
          codeUrl: "",
          demoUrl: "",
        },
      },
    ],
  },
  {
    id: "personal",
    number: "03.2",
    label: "",
    title: "Personal projects & achievements",
    numbered: false,
    projects: [
      {
        title: "GENIUS Olympiad in the USA",
        context: "International competition · Robotics",
        description:
          "Our team went to the GENIUS Olympiad in the USA and represented Azerbaijan in " +
          "robotics. It was amazing to meet students from so many different countries and " +
          "see what they had built.",
        image: "assets/images/projects/genius-olympiad.webp",
        imageAlt: "Students on stage at the GENIUS Olympiad holding their countries' flags, including Azerbaijan",
        tags: ["Robotics", "Competition", "Teamwork", "International"],
        links: {
          codeUrl: "",
          demoUrl: "",
        },
      },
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
    ],
  },
];
