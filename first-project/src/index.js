import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import Footballpage from "./pages/Footballpage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Cricketpage from "./pages/Cricketpage";
import Nbapage from "./pages/Nbapage";
import Resultpage from "./pages/Resultpage";
import SignIn from "./pages/Signin";
import SignUp from "./pages/Signup";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "football",
    element: <Footballpage />,
  },
  {
    path: "cricket",
    element: <Cricketpage />,
  },
  {
    path: "esports",
    element: <Nbapage />,
  },
  {
    path: "result",
    element: <Resultpage />,
  },
  {
    path: "signin",
    element: <SignIn />
  },
  {
    path: "signup",
    element: <SignUp />
  }
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
