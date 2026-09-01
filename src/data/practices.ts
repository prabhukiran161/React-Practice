export interface Practice {
  id: string;
  title: string;
  description: string;
  topics: string[];
}

export const PRACTICES: Practice[] = [
  {
    id: "1",
    title: "React Project Setup, Routing & Layout",
    description:
      "Set up a React project with Vite, React Router and Tailwind CSS. Built a reusable layout with Navbar and Footer, implemented nested and dynamic routing with path parameters, and created a data-driven practice page using useParams.",
    topics: [
      "Vite React project setup",
      "Tailwind CSS setup",
      "React Router DOM setup",
      "BrowserRouter, Routes and Route",
      "Dynamic routing (useParams)",
      "404 / Not Found route",
      "Outlet",
      "Flexbox layout",
      "Dynamic practice pages",
    ],
  },
];
