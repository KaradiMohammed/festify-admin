import { createBrowserRouter } from "react-router-dom";
import Home from "@/pages/Home";
import PageNotFound from "@/pages/PageNotFound";
import Artist from "@/pages/artist";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/artists", element: <Artist /> },
  { path: "*", element: <PageNotFound /> },
]);
