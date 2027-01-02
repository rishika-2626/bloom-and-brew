import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Layout from "./components/layout/Layout";
import Home from "./pages/Home";

const Menu = lazy(() => import("./pages/Menu"));
const About = lazy(() => import("./pages/About"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Visit = lazy(() => import("./pages/Visit"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageLoader() {
  return (
    <div
      role="status"
      className="flex min-h-[60vh] flex-col items-center justify-center bg-ivory"
    >
      <div
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-2 border-sand border-t-sage motion-reduce:animate-none"
      />

      <p className="mt-4 text-sm text-muted">
        Brewing something good...
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          <Route
            path="menu"
            element={
              <Suspense fallback={<PageLoader />}>
                <Menu />
              </Suspense>
            }
          />

          <Route
            path="about"
            element={
              <Suspense fallback={<PageLoader />}>
                <About />
              </Suspense>
            }
          />

          <Route
            path="gallery"
            element={
              <Suspense fallback={<PageLoader />}>
                <Gallery />
              </Suspense>
            }
          />

          <Route
            path="visit"
            element={
              <Suspense fallback={<PageLoader />}>
                <Visit />
              </Suspense>
            }
          />

          <Route
            path="*"
            element={
              <Suspense fallback={<PageLoader />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}