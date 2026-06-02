import { motion } from "motion/react";

export function About() {
  return (
    <section className="py-24 md:py-32 bg-brand-beige/30" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-start gap-16 md:gap-24">
          <div className="md:w-1/2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-5xl md:text-6xl font-serif font-bold tracking-tight mb-4 text-brand-navy"
            >
              About the{" "}
              <span className="font-script font-normal text-brand-accent text-6xl md:text-[6rem] leading-[0.8] block mt-4 -ml-2">
                publishing house
              </span>
            </motion.h2>
          </div>

          <div className="md:w-1/2 md:pt-8 sticky top-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="prose prose-lg text-brand-text/80 font-light leading-relaxed group"
            >
              <p className="text-xl md:text-2xl mb-8">
                Welcome to{" "}
                <strong className="font-serif font-bold text-brand-navy">
                  PS Publishing
                </strong>
                , where literary creativity meets professional publishing
                excellence.
              </p>
              <p className="mb-8">
                We help authors transform manuscripts into professionally
                published books available across the world's largest bookstores,
                online retailers, libraries, and digital reading platforms. From
                editing and design to global distribution and marketing, our
                team is committed to helping every author reach readers
                worldwide.
              </p>
              <p>
                Explore our growing catalog, discover bestselling titles, and
                join hundreds of successful authors who trust PS Publishing to
                bring their stories to life.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
