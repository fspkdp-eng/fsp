import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(250, 249, 247, 0)", "rgba(250, 249, 247, 0.9)"],
  );
  const backdropFilter = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(8px)"],
  );

  const links = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Formatting", path: "/formatting" },
    { name: "Cover Design", path: "/cover-design" },
    { name: "Publishing", path: "/publishing" },
    { name: "Books", path: "/books" },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/about" },
  ];

  return (
    <motion.header
      style={{ backgroundColor, backdropFilter }}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b border-brand-text/5"
    >
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex-none pr-2 lg:pr-4">
          <Link
            to="/"
            className="font-serif text-xl xl:text-2xl font-bold tracking-tight whitespace-nowrap"
          >
            Édit<span className="text-brand-accent">o</span>r.
          </Link>
        </div>

        <nav className="hidden md:flex flex-1 justify-center items-center gap-2 lg:gap-5 xl:gap-8 px-2">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[11px] lg:text-[13px] xl:text-sm whitespace-nowrap font-medium hover:text-brand-accent transition-colors ${
                pathname === link.path ? "text-brand-accent" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex flex-none justify-end items-center pl-2 lg:pl-4">
          <Link
            to="/submit-manuscript"
            className="bg-brand-text text-brand-bg px-4 py-2 lg:px-5 lg:py-2.5 xl:px-6 xl:py-3 rounded-full text-[11px] lg:text-[13px] xl:text-sm font-medium hover:bg-brand-accent transition-colors whitespace-nowrap"
          >
            Submit Your Manuscript
          </Link>
        </div>

        <button
          className="md:hidden p-2 ml-auto"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-24 left-0 right-0 bg-brand-bg border-b border-brand-text/10 shadow-lg">
          <nav className="flex flex-col p-6 space-y-6">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium hover:text-brand-accent transition-colors ${
                  pathname === link.path ? "text-brand-accent" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-6 border-t border-brand-text/10 flex flex-col space-y-4">
              <Link
                to="/submit-manuscript"
                onClick={() => setIsOpen(false)}
                className="bg-brand-text text-center text-brand-bg px-6 py-3 rounded-full text-lg font-medium hover:bg-brand-accent transition-colors"
              >
                Submit Your Manuscript
              </Link>
            </div>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
