import { motion } from "motion/react";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-brand-beige text-brand-text">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-8xl md:text-9xl font-serif text-brand-accent leading-none mb-6 opacity-40"
        >
          &ldquo;
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-serif italic font-light leading-relaxed mb-12"
        >
          They didn't just publish my book; they understood the soul of the
          story. The entire process felt less like a business transaction and
          more like a collaborative art curation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full overflow-hidden mb-4 shadow-lg border-2 border-brand-bg">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
              alt="Clara Vane"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="font-medium tracking-wide uppercase text-sm">
            Clara Vane
          </p>
          <p className="text-brand-text/60 italic text-sm mt-1">
            Author of "Midnight Sun"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
