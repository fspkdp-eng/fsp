import { motion } from "motion/react";

const steps = [
  {
    id: 1,
    icon: "📄",
    title: "Manuscript Submission",
    description:
      "Submit your manuscript for professional evaluation and planning.",
  },
  {
    id: 2,
    icon: "✍️",
    title: "Professional Editing",
    description:
      "Our editors refine grammar, structure, clarity, and readability.",
  },
  {
    id: 3,
    icon: "🎨",
    title: "Cover Design",
    description: "Premium custom cover design tailored to your genre.",
  },
  {
    id: 4,
    icon: "📚",
    title: "Formatting",
    description: "Print and eBook formatting optimized for all platforms.",
  },
  {
    id: 5,
    icon: "🚀",
    title: "Publishing",
    description: "Publish across Amazon, IngramSpark, Apple Books, and more.",
  },
  {
    id: 6,
    icon: "🌎",
    title: "Global Distribution",
    description:
      "Reach readers worldwide through retail, libraries, and digital stores.",
  },
];

export function Journey() {
  return (
    <section className="py-24 md:py-32 bg-brand-navy text-white relative overflow-hidden">
      {/* Background layer */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="mb-24 text-center max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium mb-6"
          >
            Your Publishing Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-light text-white/80 leading-relaxed"
          >
            From manuscript to worldwide distribution, PS Publishing guides you
            through every step of the publishing process.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop/Tablet) */}
          <div className="hidden lg:block absolute top-[100px] left-[8%] right-[8%] h-[1px] bg-brand-accent/30 z-0"></div>
          <div className="hidden md:block lg:hidden absolute top-[100px] left-[15%] right-[15%] h-[1px] bg-brand-accent/30 z-0"></div>
          <div className="hidden md:block lg:hidden absolute top-[440px] left-[15%] right-[15%] h-[1px] bg-brand-accent/30 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="group flex flex-col items-center text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-6 lg:p-5 xl:p-8 hover:bg-white/10 hover:border-brand-accent/50 transition-all duration-500 hover:-translate-y-2 relative"
              >
                {/* Visual Connector Dot */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-brand-accent bg-brand-navy hidden md:block group-hover:scale-150 transition-transform duration-500 shadow-[0_0_15px_rgba(189,159,103,0.5)]"></div>
                <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-brand-accent bg-brand-navy md:hidden group-hover:scale-150 transition-transform duration-500 shadow-[0_0_15px_rgba(189,159,103,0.5)]"></div>

                <div className="w-16 h-16 xl:w-20 xl:h-20 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-3xl mb-6 group-hover:bg-brand-accent/20 transition-colors duration-500">
                  {step.icon}
                </div>

                <span className="text-brand-accent font-sans text-xs xl:text-sm tracking-widest font-semibold uppercase mb-4 block">
                  STEP 0{step.id}
                </span>

                <h3 className="font-serif font-bold text-lg xl:text-xl mb-4 leading-snug">
                  {step.title}
                </h3>

                <p className="text-white/70 font-sans font-normal text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mobile vertical line */}
          <div className="md:hidden absolute top-0 bottom-0 left-[-4px] w-[1px] bg-brand-accent/30 z-0"></div>
        </div>
      </div>
    </section>
  );
}
