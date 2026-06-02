import { motion } from "motion/react";
import { books } from "../data";

export function Bestsellers() {
  return (
    <section className="py-24 md:py-32" id="bestsellers">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-medium tracking-tight"
          >
            Bestseller{" "}
            <span className="font-script text-brand-accent text-5xl md:text-7xl">
              Collection
            </span>
          </motion.h2>
        </div>

        {/* Masonry-like Layout for 3 Featured Bestsellers */}
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 group relative"
          >
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-2xl">
              <img
                src={books[4].cover}
                alt="Bestseller"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-brand-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-brand-bg">
                <h3 className="text-2xl font-serif mb-2">{books[4].title}</h3>
                <p className="font-light italic mb-6">
                  A New York Times Bestseller
                </p>
                <button className="self-start uppercase tracking-widest text-xs border-b border-brand-accent text-brand-accent pb-1">
                  Get Copy
                </button>
              </div>
            </div>
          </motion.div>

          <div className="md:col-span-7 grid gap-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative md:w-3/4 md:ml-auto"
            >
              <div className="relative aspect-[16/9] md:aspect-[3/2] rounded-sm overflow-hidden shadow-2xl">
                <img
                  src={books[1].cover}
                  alt="Bestseller"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-brand-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-brand-bg">
                  <h3 className="text-2xl font-serif mb-2">{books[1].title}</h3>
                  <button className="self-start uppercase tracking-widest text-xs border-b border-brand-accent text-brand-accent pb-1">
                    Get Copy
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative md:w-2/3"
            >
              <div className="relative aspect-square md:aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
                <img
                  src={books[2].cover}
                  alt="Bestseller"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-brand-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-brand-bg">
                  <h3 className="text-2xl font-serif mb-2">{books[2].title}</h3>
                  <button className="self-start uppercase tracking-widest text-xs border-b border-brand-accent text-brand-accent pb-1">
                    Get Copy
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
