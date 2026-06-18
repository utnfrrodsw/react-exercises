import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import "./index.css";

import { Home } from "./pages/Home.tsx";
import { Exercise1 } from "./exercise_001/Exercise1.tsx";
import { Exercise2 } from "./exercise_002/Exercise2.tsx";
import { Exercise3 } from "./exercise_003/Exercise3.tsx";
import { Exercise4 } from "./exercise_004/Exercise4.tsx";
import { Exercise5 } from "./exercise_005/Exercise5.tsx";
import { Exercise6 } from "./exercise_006/Exercise6.tsx";
import { Exercise7 } from "./exercise_007/Exercise7.tsx";
import { Exercise8 } from "./exercise_008/Exercise8.tsx";
import { Exercise9 } from "./exercise_009/Exercise9.tsx";
import { Exercise10 } from "./exercise_010/Exercise10.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/exercises/1",
    Component: Exercise1,
  },
  {
    path: "/exercises/2",
    Component: Exercise2,
  },
  {
    path: "/exercises/3",
    Component: Exercise3,
  },
  {
    path: "/exercises/4",
    Component: Exercise4,
  },
  {
    path: "/exercises/5",
    Component: Exercise5,
  },
  {
    path: "/exercises/6",
    Component: Exercise6,
  },
  {
    path: "/exercises/7",
    Component: Exercise7,
  },
  {
    path: "/exercises/8",
    Component: Exercise8,
  },
  {
    path: "/exercises/9",
    Component: Exercise9,
  },
  {
    path: "/exercises/10",
    Component: Exercise10,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
