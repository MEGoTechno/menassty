import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { LanguageProvider } from "./i18n/LanguageProvider";
import "./styles/global.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import HomePage from "./pages/HomePage.jsx";
import Value from "./pages/Value.jsx";
import Services from "./pages/Services.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import FeaturesPage from "./pages/FeaturesPage.jsx";
import { HelmetProvider } from "react-helmet-async";


const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/value", element: <Value /> },
  { path: "/services", element: <Services /> },
  { path: "/portfolio", element: <PortfolioPage /> },
  { path: "/features", element: <FeaturesPage /> },
  { path: "*", element: <div>404</div> }
];

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, children: routes
  },
]);


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <LanguageProvider>
        <RouterProvider router={router} />
      </LanguageProvider>
    </HelmetProvider>
  </StrictMode>
);
