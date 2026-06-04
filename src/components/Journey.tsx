import { motion } from "motion/react";
import { 
  FileText, 
  PenTool, 
  Image as ImageIcon, 
  LayoutTemplate, 
  Rocket, 
  Globe 
} from "lucide-react";
import { useState } from "react";

const steps = [
  {
    id: 1,
    icon: FileText,
    title: "Submission",
    description: "Submit your finished manuscript for professional evaluation and holistic campaign planning.",
  },
  {
    id: 2,
    icon: PenTool,
    title: "Editing",
    description: "Our world-class editorial team refines grammar, story structure, clarity, and overall readability.",
  },
  {
    id: 3,
    icon: ImageIcon,
    title: "Cover Design",
    description: "Award-winning designers craft a custom, premium cover perfectly tailored to genre expectations.",
  },
  {
    id: 4,
    icon: LayoutTemplate,
    title: "Formatting",
    description: "Exquisite print and eBook interior layouts optimized for flawless reading across all platforms.",
  },
  {
    id: 5,
    icon: Rocket,
    title: "Publishing",
    description: "Your book goes live across Amazon, IngramSpark, Apple Books, and other major retailers.",
  },
  {
    id: 6,
    icon: Globe,
    title: "Distribution",
    description: "Global reach to physical bookstores, digital storefronts, and major library catalogs.",
  },
];

export function Journey() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-[#F8F6F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-navy mb-6"
          >
            Your Publishing <span className="font-script text-brand-accent text-5xl md:text-[5rem] font-normal">Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-light text-brand-text/70 leading-relaxed"
          >
            From raw manuscript to worldwide distribution, we guide you through every milestone in the publishing process.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop only) */}
          <div className="hidden lg:block absolute top-[45px] left-[8%] right-[8%] h-[2px] bg-brand-text/5 z-0"></div>

          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-4 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
                className="flex-1 flex flex-col items-center text-center group cursor-pointer"
              >
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 relative z-10 ${hoveredStep === step.id ? 'bg-brand-navy text-white shadow-xl scale-110' : 'bg-white text-brand-navy border border-black/5 shadow-sm'}`}>
                    <step.icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  {/* Outer glow on hover */}
                  <div className={`absolute inset-0 rounded-full bg-brand-accent transition-all duration-500 blur-xl opacity-0 ${hoveredStep === step.id ? 'opacity-30 scale-150' : ''}`}></div>
                </div>

                <div className="flex flex-col items-center">
                  <span className={`text-xs font-bold tracking-widest uppercase transition-colors duration-300 mb-3 ${hoveredStep === step.id ? 'text-brand-accent' : 'text-brand-text/40'}`}>
                    Step 0{step.id}
                  </span>
                  <h3 className={`font-serif text-xl md:text-2xl font-bold transition-all duration-300 ${hoveredStep === step.id ? 'text-brand-navy -translate-y-1' : 'text-brand-navy mb-2'}`}>
                    {step.title}
                  </h3>
                  
                  {/* Expanded info on hover */}
                  <div className={`overflow-hidden transition-all duration-500 ${hoveredStep === step.id ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0 lg:hidden'}`}>
                    <p className="text-sm text-brand-text/70 leading-relaxed max-w-[200px]">
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Keep text visible on mobile since there is no hover */}
                  <p className="text-sm text-brand-text/70 leading-relaxed mt-2 lg:hidden">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
