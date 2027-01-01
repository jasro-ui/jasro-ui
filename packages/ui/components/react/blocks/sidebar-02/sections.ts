// An example: put your own sections and pages here.
export const sections = [
  {
    title: "Home",
    icon: "M2.5 7 8 2.5 13.5 7v6.5h-11ZM6.5 13.5V9.5h3v4",
    groups: [
      { title: "For you", pages: ["Overview", "Activity", "Saved"] },
      { title: "Recent", pages: ["Spring sale", "New website"] },
    ],
  },
  {
    title: "Projects",
    icon: "M2 3.5h4l1.5 2H14v7.5H2Z",
    groups: [
      { title: "Active", pages: ["Mobile app", "Checkout", "Brand"] },
      { title: "Done", pages: ["Old website", "Research"] },
    ],
  },
  {
    title: "People",
    icon: "M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM2 13a4 4 0 0 1 8 0M10.5 3.25a2.25 2.25 0 0 1 0 4M12 9.5a4 4 0 0 1 2 3.5",
    groups: [{ title: "Teams", pages: ["Design", "Development", "Support"] }],
  },
];

export type Section = (typeof sections)[number];
