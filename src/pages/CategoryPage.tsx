import { motion } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { books, categories } from "../data";

export function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find((c) => c.id === slug) || categories[0];

  // We'll mock filtering by category by just using all books or randomizing for the preview
  // In a real app we would map this properly
  const categoryBooks = books;

  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      <div className="bg-brand-navy py-20 px-6 text-center text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img
            src={category.image}
            alt={category.title}
            className="w-full h-full object-cover grayscale mix-blend-overlay"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <div className="text-5xl mb-6">{category.icon}</div>
          <h1 className="text-5xl md:text-7xl font-medium mb-6">
            {category.title}{" "}
            <span className="font-script text-brand-accent text-6xl md:text-[6rem] leading-[0.8] block mt-2 -ml-4">
              Collection
            </span>
          </h1>
          <p className="text-xl font-light text-white/80 max-w-2xl mx-auto">
            Discover our meticulously curated selection of thought-provoking and
            beautifully crafted {category.title.toLowerCase()} titles.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative">
        <Link
          to="/books"
          className="text-brand-text/60 hover:text-brand-accent text-sm uppercase tracking-widest mb-12 inline-block transition-colors"
        >
          &larr; Back to Categories
        </Link>

        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-16 pb-8 border-b border-brand-text/10">
          <div className="w-full md:w-1/3">
            <input
              type="text"
              placeholder="Search books in this category..."
              className="w-full border-b border-brand-text/20 py-2 bg-transparent focus:outline-none focus:border-brand-accent transition-colors"
            />
          </div>

          <div className="w-full md:w-auto flex flex-col md:flex-row items-center gap-6">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-navy">
              Sort By:
            </span>
            <div className="flex flex-wrap gap-4 text-sm text-brand-text/70">
              <button className="text-brand-accent hover:text-brand-accent transition-colors">
                Newest
              </button>
              <button className="hover:text-brand-accent transition-colors">
                Bestselling
              </button>
              <button className="hover:text-brand-accent transition-colors">
                Author Name
              </button>
              <button className="hover:text-brand-accent transition-colors">
                Publication Date
              </button>
            </div>
          </div>
        </div>

        {/* Book Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {categoryBooks.map((book, i) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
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
                  <h3 className="text-xl font-serif mb-1 group-hover:text-brand-accent transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-brand-text/60 text-sm font-light italic mb-4">
                    {book.author}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
