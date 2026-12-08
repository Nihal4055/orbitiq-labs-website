import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./ui/Header";
import { Footer } from "./ui/Footer";
import { Arjun } from "./ui/arjun/Arjun";
import { useLenis } from "./ui/hooks";
import { Cursor } from "./motion/kit";
import { installMagnets, installReveals } from "./motion/core";
import { Home } from "./pages/Home";

const Projects = lazy(() => import("./pages/Projects"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const Finder = lazy(() => import("./pages/Finder"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

export function App() {
  const lenis = useLenis();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const a = installReveals();
    const b = installMagnets();
    return () => {
      a();
      b();
    };
  }, []);
  useEffect(() => {
    if (hash) {
      const t = window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) lenis.current ? lenis.current.scrollTo(el as HTMLElement, { offset: -80 }) : el.scrollIntoView();
      }, 300);
      return () => clearTimeout(t);
    }
    lenis.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname, hash, lenis]);
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<div className="page-loading" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/find" element={<Finder />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Arjun />
      <Cursor />
    </>
  );
}
