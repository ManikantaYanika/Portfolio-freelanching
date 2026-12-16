import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { TransitionProvider, useTransitionNav } from "@/components/site/Transition";
import { Header, SiteFooter } from "@/components/site/Chrome";
import { initSmoothScroll } from "@/components/site/smoothScroll";
import Home from "./pages/Home";
import Work from "./pages/Work";
import WorkDetail from "./pages/WorkDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const Shell = () => {
  const { pathname } = useLocation();
  const { visit } = useTransitionNav();
  useEffect(() => initSmoothScroll(), []);

  return (
    <div className="site">
      <Header />
      {/* keyed by visit so entrance animations replay once the curtain lifts */}
      <main key={`${pathname}-${visit > 0}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:id" element={<WorkDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {pathname !== "/contact" && <SiteFooter />}
    </div>
  );
};

const App = () => (
  <MotionConfig reducedMotion="user">
    <Toaster />
    <BrowserRouter>
      <TransitionProvider>
        <Shell />
      </TransitionProvider>
    </BrowserRouter>
  </MotionConfig>
);

export default App;
