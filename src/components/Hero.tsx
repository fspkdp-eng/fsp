import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { books } from "../data";
import { Link } from "react-router-dom";

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % books.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const visibleBooks = [
    books[(activeIndex + 0) % books.length],
    books[(activeIndex + 1) % books.length],
    books[(activeIndex + 2) % books.length],
    books[(activeIndex + 3) % books.length],
  ];

  return (
    <section
      className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-brand-bg"
      id="home"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-12rem)]">
        {/* LEFT SIDE: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl z-20"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-medium tracking-tight leading-[1.1] mb-6">
            Transform{" "}
            <span className="font-script font-normal text-brand-accent">
              Your Story
            </span>{" "}
            Into A Timeless Book
          </h1>
          <p className="text-lg md:text-xl text-brand-text/70 mb-10 leading-relaxed">
            From manuscript to worldwide distribution, we help authors publish
            books that leave a lasting impact.
          </p>
          <Link
            to="/submit-manuscript"
            className="bg-brand-text text-brand-bg px-8 py-4 rounded-full text-sm font-medium hover:bg-brand-accent transition-colors shadow-xl shadow-brand-text/10 inline-flex items-center gap-2 group"
          >
            Submit Your Manuscript
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </motion.div>

        {/* RIGHT SIDE: Visual Gallery */}
        <div className="relative h-[500px] md:h-[600px] w-full z-10 hidden md:block">
          <motion.div
            initial={{ opacity: 0, y: 100, rotate: -5 }}
            animate={{ opacity: 1, y: 0, rotate: -10 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute left-0 top-1/4 w-48 h-72 rounded-2xl overflow-hidden shadow-2xl group hover:z-30 transition-all duration-300"
          >
            <AnimatePresence>
              <motion.img
                key={visibleBooks[0].id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                src={visibleBooks[0].cover}
                alt="Book"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="absolute left-1/4 top-10 w-56 h-[340px] rounded-2xl overflow-hidden shadow-2xl z-20 group hover:z-30 transition-all duration-300"
          >
            <AnimatePresence>
              <motion.img
                key={visibleBooks[1].id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                src={visibleBooks[1].cover}
                alt="Book"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute left-1/2 -translate-x-1/4 top-0 w-64 h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-bg z-30 group"
          >
            <AnimatePresence>
              <motion.img
                key={visibleBooks[2].id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                src={visibleBooks[2].cover}
                alt="Book"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100, rotate: 5 }}
            animate={{ opacity: 1, y: 0, rotate: 8 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute right-0 top-20 w-48 h-72 rounded-2xl overflow-hidden shadow-2xl z-20 group hover:z-30 transition-all duration-300"
          >
            <AnimatePresence>
              <motion.img
                key={visibleBooks[3].id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                src={visibleBooks[3].cover}
                alt="Book"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
          </motion.div>
        </div>

        {/* Mobile Gallery (simplified) */}
        <div className="md:hidden flex gap-4 overflow-x-auto pb-8 snap-x">
          {books.map((b) => (
            <div
              key={b.id}
              className="min-w-[200px] h-[300px] rounded-xl overflow-hidden shadow-xl snap-center shrink-0"
            >
              <img
                src={b.cover}
                alt={b.title}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
