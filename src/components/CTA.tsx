import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function CTA() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden bg-brand-navy text-brand-bg flex items-center justify-center">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=2000&auto=format&fit=crop"
          alt="Abstract Library"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-medium tracking-tight mb-6"
        >
          Every Great Book{" "}
          <span className="block font-script text-brand-accent mt-2 text-6xl md:text-8xl">
            Begins With A Story
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-brand-bg/70 mb-12 font-light italic"
        >
          Let's bring yours to life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link
            to="/submit-manuscript"
            className="inline-block bg-brand-accent text-brand-navy px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-brand-navy transition-colors shadow-2xl cursor-pointer"
          >
            Submit Your Manuscript
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
