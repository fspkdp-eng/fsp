import { motion } from "motion/react";
import { categories, books } from "../data";
import { Link } from "react-router-dom";

export function BooksPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      <div className="py-20 px-6 max-w-7xl mx-auto text-center border-b border-brand-text/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-brand-navy max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-medium mb-6">
            Browse By{" "}
            <span className="font-script text-brand-accent text-6xl md:text-[6rem] leading-[0.8] block mt-2">
              Category
            </span>
          </h1>
          <p className="text-xl font-light text-brand-text/80 leading-relaxed">
            Explore our growing collection across multiple genres and discover
            books that match your interests.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 mb-10">
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group h-full"
            >
              <a
                href={`#category-${category.id}`}
                className="block h-full cursor-pointer"
              >
                <div className="bg-white rounded-sm shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col overflow-hidden relative">
                  {/* Category Image Background */}
                  <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                  </div>

                  <div className="relative z-10 p-6 flex flex-col items-center justify-center flex-grow text-center">
                    <span className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                      {category.icon}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-brand-navy mb-2 group-hover:text-brand-accent transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-brand-text/60 text-xs font-bold uppercase tracking-widest mb-4">
                      {category.count} Books
                    </p>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-accent border-b border-brand-accent pb-1">
                      See More
                    </span>
                  </div>

                  {/* Bottom Accent Line */}
                  <div className="h-1 w-0 bg-brand-accent group-hover:w-full transition-all duration-500 absolute bottom-0 left-0 z-20"></div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="py-24 px-6 max-w-7xl mx-auto">
        {categories.map((category, index) => {
          // Mock taking 4 books for preview. In a real app we'd filter by category.
          const previewBooks = [...books, ...books.slice().reverse()].slice(
            index % 3,
            (index % 3) + 4,
          );

          return (
            <div
              key={category.id}
              id={`category-${category.id}`}
              className="mb-32 last:mb-0 scroll-mt-32"
            >
              <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-brand-text/10 pb-6">
                <div>
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h2 className="text-4xl md:text-5xl font-serif text-brand-navy">
                    {category.title}
                  </h2>
                </div>
                <Link
                  to={`/books/category/${category.id}`}
                  className="hidden md:inline-flex items-center text-sm font-bold uppercase tracking-widest text-brand-accent hover:text-brand-navy transition-colors bg-brand-bg"
                >
                  See More {category.title} Books &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
                {previewBooks.map((book, i) => (
                  <motion.div
                    key={`${category.id}-${book.id}-${i}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.1 }}
                    className="group flex flex-col"
                  >
                    <div className="relative aspect-[2/3] rounded-sm overflow-hidden mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500">
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                        <Link
                          to={`/books/${book.id}`}
                          className="px-6 py-3 border border-brand-bg text-brand-bg rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-bg hover:text-brand-navy transition-colors"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>

                    <div className="text-center flex-grow flex flex-col justify-between">
                      <div>
                        <div className="text-xs text-brand-accent font-bold uppercase tracking-widest mb-2">
                          ★★★★★
                        </div>
                        <h3 className="text-xl font-serif mb-1 group-hover:text-brand-accent transition-colors truncate px-2">
                          {book.title}
                        </h3>
                        <p className="text-brand-text/60 text-sm font-light italic mb-3">
                          {book.author}
                        </p>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/50">
                          {category.title}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 text-center md:hidden">
                <Link
                  to={`/books/category/${category.id}`}
                  className="inline-flex items-center justify-center text-sm font-bold uppercase tracking-widest text-brand-accent border-b border-brand-accent pb-1 hover:text-brand-navy hover:border-brand-navy transition-colors"
                >
                  See More {category.title} Books &rarr;
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
