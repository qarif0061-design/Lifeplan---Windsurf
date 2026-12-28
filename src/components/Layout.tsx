import CommandMenu from "./CommandMenu";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import TopHeader from "./TopHeader";
import BoostLinks from "./BoostLinks";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileNavOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileNavOpen]);

  return (
    <div className="min-h-screen overflow-x-hidden transition-colors duration-300">
      <div className="flex min-h-screen">
        <div className="hidden md:block shrink-0">
          <Sidebar collapsed={sidebarCollapsed} onToggleCollapsed={() => setSidebarCollapsed((v) => !v)} />
        </div>
        {mobileNavOpen && (
          <div className="md:hidden">
            <button
              type="button"
              className="fixed inset-0 z-50 bg-black/50"
              aria-label="Close menu"
              onClick={() => setMobileNavOpen(false)}
            />
            <div className="fixed inset-y-0 left-0 z-50 shadow-xl">
              <Sidebar collapsed={false} onToggleCollapsed={() => setMobileNavOpen(false)} />
            </div>
          </div>
        )}
        <div className="flex-1 flex flex-col min-w-0 w-full">
          <TopHeader onOpenMobileNav={() => setMobileNavOpen(true)} />
          <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
            <div className="animate-fade-up">
              <div className="rounded-[2.5rem] bg-card/70 backdrop-blur-xl supports-[backdrop-filter]:bg-card/60 border border-border/60 shadow-sm transition-all duration-300">
                <div className="p-4 sm:p-8">
                  {children}
                  <BoostLinks />
                </div>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      </div>
      <CommandMenu />
    </div>
  );
};

export default Layout;
