import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function FeaturedBooks() {
  return (
    <section
      className="py-24 md:py-32 bg-brand-navy text-brand-bg relative overflow-hidden"
      id="books"
    >
      <div className="max-w-[1400px] mx-auto px-6 w-full">
        <div className="mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-medium tracking-tight text-center md:text-left"
          >
            Featured{" "}
            <span className="font-script text-brand-accent block text-5xl md:text-7xl mt-2">
              Collection
            </span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[20px] md:rounded-[30px] overflow-hidden shadow-2xl shadow-brand-navy/50 group w-full aspect-[4/3] md:aspect-[16/9] xl:aspect-[21/9]"
        >
          <img
            src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2000&auto=format&fit=crop"
            alt="Premium Library Collection"
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0A101D]/90 via-[#0A101D]/40 to-transparent pointer-events-none"></div>

          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:p-16">
            <div className="max-w-3xl">
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-3xl md:text-5xl lg:text-6xl font-serif text-white mb-4 md:mb-6 leading-tight"
              >
                Discover Our Publishing Excellence
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-white/80 font-light text-lg md:text-xl mb-8 md:mb-10 leading-relaxed max-w-2xl"
              >
                Explore professionally crafted books distributed worldwide.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Link
                  to="/books"
                  className="inline-block px-8 py-4 lg:px-10 lg:py-5 bg-brand-accent text-brand-navy rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-brand-navy transition-all duration-300 shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:shadow-[0_15px_40px_rgba(255,255,255,0.4)] hover:-translate-y-1"
                >
                  View Our Books
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
