import { motion } from "motion/react";
import { books } from "../data";
import { Link } from "react-router-dom";

export function FeaturedBooks() {
  return (
    <section
      className="py-24 md:py-32 bg-brand-navy text-brand-bg relative overflow-hidden"
      id="books"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-medium tracking-tight"
          >
            Featured{" "}
            <span className="font-script text-brand-accent block text-5xl md:text-7xl mt-2">
              Collection
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:flex items-center gap-4 text-sm uppercase tracking-widest text-brand-bg/60"
          >
            <Link
              to="/books"
              className="hover:text-brand-accent transition-colors"
            >
              Explore All
            </Link>
            <div className="w-12 h-[1px] bg-brand-bg/60"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.slice(0, 4).map((book, i) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className={`group relative ${i % 2 !== 0 ? "md:mt-16" : ""}`}
            >
              <div className="relative aspect-[2/3] rounded-sm overflow-hidden mb-6 shadow-2xl">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-brand-accent text-sm tracking-widest uppercase mb-2 block">
                    {book.category}
                  </span>
                  <Link
                    to={`/books/${book.id}`}
                    className="mt-4 px-6 py-2 border border-brand-bg rounded-full text-sm hover:bg-brand-bg hover:text-brand-navy transition-colors inline-block"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-xl font-serif mb-1">{book.title}</h3>
                <p className="text-brand-bg/60 text-sm font-light italic">
                  {book.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
