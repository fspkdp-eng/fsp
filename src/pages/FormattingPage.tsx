import { motion } from "motion/react";
import {
  BookOpen,
  Smartphone,
  Monitor,
  Palette,
  Type,
  Library,
  List,
  FileText,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export function FormattingPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      {/* Hero Section */}
      <div className="bg-brand-navy text-brand-bg py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-medium mb-6"
          >
            Professional{" "}
            <span className="font-script font-normal text-brand-accent text-6xl md:text-8xl block mt-2">
              Formatting
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            Beautiful interior layout design that elevates your manuscript to a
            premium reading experience across print and digital formats.
          </motion.p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8 mb-24">
          {[
            {
              icon: <BookOpen className="w-6 h-6 text-brand-accent" />,
              title: "Print Formatting",
              desc: "Perfectly balanced margins, widow/orphan control, and custom print layouts.",
            },
            {
              icon: <Smartphone className="w-6 h-6 text-brand-accent" />,
              title: "eBook Formatting",
              desc: "Reflowable EPUB files optimized for all major e-readers and devices.",
            },
            {
              icon: <Monitor className="w-6 h-6 text-brand-accent" />,
              title: "Kindle Formatting",
              desc: "Specialized formatting tailored precisely for Amazon KDP devices.",
            },
            {
              icon: <Palette className="w-6 h-6 text-brand-accent" />,
              title: "Interior Layout",
              desc: "Custom decorative elements, scene breaks, and beautiful front matter.",
            },
            {
              icon: <Type className="w-6 h-6 text-brand-accent" />,
              title: "Typography Setup",
              desc: "Premium font selection to enhance readability and genre aesthetic.",
            },
            {
              icon: <Library className="w-6 h-6 text-brand-accent" />,
              title: "Chapter Design",
              desc: "Elegant chapter headers and drop caps customized for your book.",
            },
            {
              icon: <List className="w-6 h-6 text-brand-accent" />,
              title: "TOC Creation",
              desc: "Dynamic interactive tables of contents for flawless digital navigation.",
            },
            {
              icon: <FileText className="w-6 h-6 text-brand-accent" />,
              title: "PDF & EPUB",
              desc: "High-resolution, press-ready PDF and validated EPUB final files.",
            },
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className="group bg-gradient-to-b from-white to-[#fcfaf8] p-8 lg:p-10 shadow-xl shadow-brand-navy/5 border border-brand-text/10 rounded-3xl hover:-translate-y-3 hover:scale-[1.03] transition-all duration-500 hover:border-brand-accent/50 hover:shadow-[0_20px_40px_-15px_rgba(212,175,55,0.15)] flex flex-col h-full relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-brand-accent/10 to-transparent flex items-center justify-center mb-6 border border-brand-accent/20 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                {service.icon}
              </div>

              <div className="relative z-10 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/80 mb-2 block">
                  Formatting Service
                </span>
                <h3 className="font-serif text-2xl text-brand-navy mb-4 group-hover:text-brand-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-sans font-light text-brand-text/70 leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-brand-text/5 flex items-center text-sm font-bold uppercase tracking-widest text-brand-navy group-hover:text-brand-accent transition-colors duration-300 cursor-pointer">
                Learn More
                <ArrowRight className="w-4 h-4 ml-2 opacity-70 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-brand-beige/50 p-12 text-center rounded-2xl border border-brand-text/10">
          <h2 className="text-3xl font-serif text-brand-navy mb-6">
            Ready to perfectly format your manuscript?
          </h2>
          <Link
            to="/submit-manuscript"
            className="inline-block bg-brand-navy text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-navy transition-colors shadow-xl"
          >
            Submit Your Manuscript
          </Link>
        </div>
      </div>
    </div>
  );
}
