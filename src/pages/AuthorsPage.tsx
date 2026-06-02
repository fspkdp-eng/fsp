import { motion } from "motion/react";
import { authors } from "../data";
import { Link } from "react-router-dom";

export function AuthorsPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      <div className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-medium text-brand-navy mb-6">
            Author{" "}
            <span className="font-script font-normal text-brand-accent text-6xl md:text-[6rem]">
              Showcase
            </span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto font-light text-brand-text/80">
            Discover the brilliant minds behind our award-winning library.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {authors.map((author, i) => (
            <motion.div
              key={author.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <Link to={`/authors/${author.id}`}>
                <div className="relative aspect-[3/4] rounded-sm overflow-hidden mb-8 shadow-xl">
                  <img
                    src={author.photo}
                    alt={author.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 border-[16px] border-brand-bg/20 group-hover:border-transparent transition-all duration-500"></div>
                </div>
                <div className="text-center px-4">
                  <h3 className="text-3xl font-serif mb-2 group-hover:text-brand-accent transition-colors">
                    {author.name}
                  </h3>
                  <p className="text-brand-navy font-bold uppercase tracking-widest text-xs mb-4">
                    Author of "{author.bookTitle}"
                  </p>
                  <button className="text-sm border-b border-brand-accent text-brand-accent pb-1 hover:text-brand-navy hover:border-brand-navy transition-colors">
                    View Profile
                  </button>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
