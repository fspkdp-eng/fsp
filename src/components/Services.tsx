import { motion } from "motion/react";
import { services } from "../data";
import { Link } from "react-router-dom";

export function Services() {
  return (
    <section className="py-24 md:py-32" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-medium mb-6"
          >
            Publishing{" "}
            <span className="font-script text-brand-accent text-5xl md:text-6xl">
              Excellence
            </span>
          </motion.h2>
          <p className="text-brand-text/70 text-lg font-light">
            We provide an end-to-end editorial suite designed to elevate your
            manuscript to a masterpiece.
          </p>
        </div>

        <div className="space-y-24 md:space-y-32">
          {services.map((service, i) => (
            <div
              key={service.id}
              className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
              >
                <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full md:w-1/2"
              >
                <span className="text-brand-accent font-mono text-sm tracking-widest uppercase mb-4 block">
                  0{i + 1} //
                </span>
                <h3 className="text-3xl md:text-4xl font-serif mb-6">
                  {service.title}
                </h3>
                <p className="text-brand-text/70 text-lg font-light leading-relaxed mb-8">
                  {service.description}
                </p>
                <Link
                  to="/services"
                  className="text-sm font-medium uppercase tracking-widest pb-1 border-b border-brand-text hover:text-brand-accent hover:border-brand-accent transition-colors inline-block"
                >
                  Explore Service
                </Link>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
