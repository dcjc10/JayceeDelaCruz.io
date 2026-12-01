// Content for JayceeDelaCruz.io.
//
// This is a plain script, not JSON: it sets window.PORTFOLIO so the page
// still works when opened from file://. Edit this file to change copy.
window.PORTFOLIO = {
  name: { first: "Jaycee", last: "Dela Cruz", handle: "dcjc10" },
  role: "Full-Stack Developer",
  lede: "I build full-stack apps in TypeScript: a React front end, a typed realtime backend, and a stated reason for every number the product shows.",
  identity: [
    { label: "github", text: "github.com/dcjc10", href: "https://github.com/dcjc10" },
    { label: "school", text: "Pampanga State University" }
  ],
  email: { address: "you@example.com", placeholder: true, marker: "PLACEHOLDER" },
  contactNote: "Best reached through GitHub — issues and messages there find me first. CapMatch is running if you want to try it, and I'm happy to walk through the source on a call.",
  statsTitle: "CapMatch, in numbers",
  stats: [
    { value: 16, label: "tables" },
    { value: 38, label: "indexes" },
    { value: 23, label: "backend modules" },
    { value: 16, label: "integration tests" }
  ],
  skills: ["TypeScript", "React 19", "TanStack Router", "Convex", "Clerk", "Tailwind", "Vitest", "Node", "HTML", "CSS"],
  projects: [
    {
      id: "capmatch",
      title: "CapMatch",
      tag: "thesis",
      featured: true,
      summary: "A three-role platform that matches capstone groups to faculty advisers. Students build a skill profile and form a group; the backend scores every available adviser on a transparent blend of skill similarity, GPA fit and remaining capacity, then shows the breakdown so a recommendation can be argued with. Advisers get a queue with enough context to accept or decline; admins get analytics, bulk re-matching and year-end PDF reports. 16 tables, 38 indexes, 23 backend modules, 16 integration tests.",
      stack: ["TypeScript", "React 19", "TanStack Router", "Convex", "Clerk", "Tailwind", "Vitest"],
      links: [{ label: "live", href: "https://capmatch-self.vercel.app" }],
      meta: [{ label: "source", text: "private thesis repo · walkthrough on request" }]
    },
    {
      id: "this-site",
      title: "This site",
      featured: false,
      summary: "The page you are reading: one hand-written HTML file with inline CSS and JavaScript, plus a single data file for the project list. No framework, no build step, no tracking. Semantic landmarks, a skip link, 15:1 body contrast, a reduced-motion path, and a layout that holds at narrow widths.",
      stack: ["HTML", "CSS", "Vanilla JS"],
      links: [{ label: "source", href: "https://github.com/dcjc10/JayceeDelaCruz.io" }],
      meta: []
    },
    // To add a project, copy this shape, uncomment it and edit the words.
    // The first link is the whole card's destination; tag is optional;
    // featured gives the title more weight.
    // {
    //   id: "new-project",
    //   title: "New project",
    //   tag: "side project",
    //   featured: false,
    //   summary: "What it does, in one or two sentences.",
    //   stack: ["TypeScript", "React"],
    //   links: [{ label: "live", href: "https://example.com" }],
    //   meta: [{ label: "source", text: "public repo · README included" }]
    // },
  ]
};
