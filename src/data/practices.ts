import { ComponentType } from "react";
import { Datafetching } from "../practice/day-02/DataFetching";
import { NativeFetch } from "../practice/day-03/NativeFetch";
import { FetchPractice } from "../practice/day-04/FetchPractice";

export interface Practice {
  id: string;
  title: string;
  description: string;
  topics: string[];
  component?: ComponentType;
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
  {
    id: "2",
    title: "TypeScript Migration, UI Updates & Data Fetching",
    description:
      "Migrated the React project from JavaScript to TypeScript, made small UI improvements, and practiced fetching and displaying data from an external API.",
    topics: [
      "JavaScript to TypeScript migration",
      "TypeScript configuration (tsconfig.json)",
      "Type definitions and interfaces",
      "React TypeScript props",
      "Tailwind CSS UI updates",
      "API data fetching",
      "fetch API",
      "useEffect",
      "useState",
      "Loading state",
      "Error state",
      "Rendering fetched data",
    ],
    component: Datafetching,
  },
  {
    id: "3",
    title: "POST Fetch & Authentication",
    description:
      "Practice making POST requests with the Fetch API, implementing a login flow with cookies, and sharing authenticated user data using React Context.",
    topics: [
      "Fetch API - POST",
      "Login Flow",
      "Cookie-Based Authentication",
      "React Context",
      "User Context",
      "TypeScript Interfaces",
    ],
    component: NativeFetch,
  },
  {
    id: "4",
    title: "Native Fetch API & CRUD Operations",
    description:
      "Practiced making native Fetch API requests in React with TypeScript. Practiced handling requests using both async/await with try/catch/finally and Promise chaining with then/catch/finally.",
    topics: [
      "Native Fetch API",
      "HTTP headers",
      "Content-Type",
      "Accept",
      "Request body",
      "async/await",
      "Promise chaining",
      "Error handling",
      "Loading state",
      "Empty state",
      "Success state",
      "TypeScript interfaces",
    ],
    component: FetchPractice,
  },
];
