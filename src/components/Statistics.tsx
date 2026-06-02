import { motion } from "motion/react";
import { statistics } from "../data";

export function Statistics() {
  return (
    <section className="py-24 border-y border-brand-text/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 gap-y-16 text-center">
          {statistics.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
            >
              <div className="text-5xl md:text-7xl font-serif font-medium mb-4 text-brand-navy">
                {stat.value}
              </div>
              <div className="text-sm uppercase tracking-widest text-brand-accent font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
