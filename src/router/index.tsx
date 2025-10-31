import { createBrowserRouter } from "react-router-dom";
import Home from "@/pages/Home";
import PageNotFound from "@/pages/PageNotFound";
import Artist from "@/pages/Artist";
import NuevoArtista from "@/pages/NuevoArtista";


export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/artists", element: <Artist /> },
  { path: "/newArtists", element: <NuevoArtista /> },
  { path: "*", element: <PageNotFound /> },
  { path: "/", element: <PageNotFound /> },

  
]);
