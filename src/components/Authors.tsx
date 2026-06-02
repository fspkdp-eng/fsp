import { motion } from "motion/react";
import { authors } from "../data";

export function Authors() {
  return (
    <section className="py-24 md:py-32 bg-brand-gray/30" id="authors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-24 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-medium tracking-tight"
          >
            Author{" "}
            <span className="font-script text-brand-accent text-5xl md:text-7xl">
              Showcase
            </span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {authors.map((author, i) => (
            <motion.div
              key={author.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden mb-8 shadow-xl">
                <img
                  src={author.photo}
                  alt={author.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 border-[16px] border-brand-bg/20 group-hover:border-transparent transition-all duration-500"></div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-2xl font-serif mb-2">{author.name}</h3>
                <p className="text-brand-accent italic mb-4 font-light text-sm">
                  Author of "{author.bookTitle}"
                </p>
                <p className="text-brand-text/70 text-sm leading-relaxed">
                  {author.story}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
