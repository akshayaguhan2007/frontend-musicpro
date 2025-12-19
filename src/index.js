import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import Tracks from "./Pages/Tracks";
import Favorite from "./Pages/Favorite";
import Playlist from "./Pages/Playlist";
import PlaylistDetail from "./Pages/PlaylistDetail";
import Profile from "./Pages/Profile";
import Login from "./Pages/login";
import Register from "./Pages/Register";
import AboutPg from "./Pages/about_pg";
import Contact from "./Pages/Contact";
import ProtectedRoute from "./Components/ProtectedRoute";
// just to create url and on which url which page should displayed
const routerVariables = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <ProtectedRoute><Home /></ProtectedRoute>,
      },
      {
        path: "/about",
        element: <Tracks></Tracks>,
      },
      {
        path: "/tracks",
        element: <ProtectedRoute><Tracks /></ProtectedRoute>,
      },
      {
        path: "/search",
        element: <Favorite></Favorite>,
      },
      {
        path: "/favorite",
        element: <ProtectedRoute><Favorite /></ProtectedRoute>,
      },
      {
        path: "/cart",
        element: <Playlist></Playlist>,
      },
      {
        path: "/playlist",
        element: <ProtectedRoute><Playlist /></ProtectedRoute>,
      },
      {
        path: "/playlist/:id",
        element: <ProtectedRoute><PlaylistDetail /></ProtectedRoute>,
      },
      {
        path: "*",
        element: <h1>Page not found Please check your URL</h1>,
      },
            {
        path: "/profile",
        element: <ProtectedRoute><Profile /></ProtectedRoute>,
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/about_pg",
        element: <AboutPg></AboutPg>,
      },
      {
        path: "/contact",
        element: <Contact></Contact>,
      }
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={routerVariables}></RouterProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();