import { motion } from "motion/react";
import { Check, X, ArrowRight, BookOpen, Crown, Star } from "lucide-react";
import { Link } from "react-router-dom";

export function PricingPage() {
  const faqs = [
    {
      q: "Which package is best for first-time authors?",
      a: "Our Starter Package is typically recommended for first-time authors who want to ensure their manuscript is professionally formatted and made available on Amazon KDP without a large upfront investment. However, if you're serious about building a platform, the Professional Package offers the best value with a premium cover design and broader distribution.",
    },
    {
      q: "Can I upgrade later?",
      a: "Yes. You can start with a lower-tier package and upgrade later. For example, if you start with the Starter Package, you can always upgrade to the Professional Package to get IngramSpark distribution and marketing optimization at any point.",
    },
    {
      q: "Do I keep my royalties?",
      a: "Absolutely. With PS Publishing, you retain 100% of your book rights and receive 100% of the net royalties paid by retailers. We do not take a percentage of your book sales.",
    },
    {
      q: "Is ISBN included?",
      a: "Official ISBN registration is included in the Professional and Elite packages. If you choose the Starter package, you will either need to provide your own ISBN or use a free Amazon assigned ASIN which restricts your distribution entirely to Amazon.",
    },
    {
      q: "Do you provide marketing?",
      a: "Our Elite Package includes a comprehensive Book Marketing Strategy, Author Branding consultation, Press Release Creation, and Social Media Marketing Assets to help propel your book's success.",
    },
    {
      q: "Do I own the rights to my book?",
      a: "Yes. You retain 100% copyright and intellectual property rights to your manuscript. We simply serve as your professional publishing partner to get your book into the market with the highest possible quality standards.",
    },
  ];

  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      {/* Hero Section */}
      <div className="bg-brand-navy text-brand-bg py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-medium mb-6 text-white"
          >
            Publishing{" "}
            <span className="font-script font-normal text-brand-accent text-6xl md:text-[6rem] block mt-2">
              Packages
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            Choose the publishing package that best fits your goals and let PS
            Publishing help bring your book to readers worldwide.
          </motion.p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-3 gap-8 items-center mb-24">
          {/* PACKAGE 1: STARTER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-10 rounded-2xl shadow-xl shadow-brand-navy/5 border border-brand-text/10 hover:-translate-y-2 transition-all duration-300 h-[calc(100%-2rem)] flex flex-col relative"
          >
            <div className="mb-8">
              <span className="text-[11px] font-bold uppercase tracking-widest text-brand-text/60 mb-2 block">
                PACKAGE 1
              </span>
              <h3 className="font-serif text-3xl text-brand-navy mb-4">
                Starter Package
              </h3>
              <p className="font-sans font-light text-brand-text/70 text-sm">
                Perfect for first-time authors.
              </p>
            </div>

            <div className="flex-1">
              <ul className="space-y-4 mb-8">
                {[
                  "Interior Formatting",
                  "eBook Formatting",
                  "Kindle Formatting",
                  "PDF Generation",
                  "Basic Cover Design",
                  "Publishing Consultation",
                  "Amazon KDP Upload Assistance",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                    <span className="font-light text-sm text-brand-navy">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/submit-manuscript"
              className="block w-full py-4 text-center border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white rounded-full text-sm font-bold uppercase tracking-widest transition-colors mt-auto"
            >
              Get Started
            </Link>
          </motion.div>

          {/* PACKAGE 2: PROFESSIONAL */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-gradient-to-b from-brand-navy to-[#0F172A] p-10 rounded-2xl shadow-2xl shadow-brand-accent/20 border border-brand-accent/40 hover:-translate-y-3 transition-all duration-300 transform scale-100 lg:scale-105 z-10 flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-70"></div>

            <div className="absolute top-6 right-6 flex items-center gap-1 bg-brand-accent/10 px-3 py-1 rounded-full border border-brand-accent/20">
              <Star className="w-3.5 h-3.5 text-brand-accent fill-brand-accent" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">
                Most Popular
              </span>
            </div>

            <div className="mb-8">
              <span className="text-[11px] font-bold uppercase tracking-widest text-brand-accent/80 mb-2 block">
                PACKAGE 2
              </span>
              <h3 className="font-serif text-3xl text-white mb-4">
                Professional Package
              </h3>
              <p className="font-sans font-light text-white/70 text-sm">
                Includes everything in Starter plus:
              </p>
            </div>

            <div className="flex-1">
              <ul className="space-y-4 mb-8">
                {[
                  "Premium Cover Design",
                  "ISBN Registration",
                  "Barcode Creation",
                  "Amazon KDP Publishing",
                  "IngramSpark Publishing",
                  "Metadata Optimization",
                  "Category Research",
                  "Keyword Research",
                  "Global Distribution Setup",
                  "3D Book Mockups",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                    <span className="font-light text-sm text-white/90">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/submit-manuscript"
              className="block w-full py-4 text-center bg-brand-accent text-brand-navy hover:bg-white rounded-full text-sm font-bold uppercase tracking-widest transition-colors mt-auto shadow-xl"
            >
              Choose Professional
            </Link>
          </motion.div>

          {/* PACKAGE 3: ELITE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-10 rounded-2xl shadow-xl shadow-brand-navy/5 border border-brand-text/10 hover:-translate-y-2 transition-all duration-300 h-[calc(100%-2rem)] flex flex-col relative"
          >
            <div className="mb-8">
              <span className="text-[11px] font-bold uppercase tracking-widest text-brand-text/60 mb-2 block">
                PACKAGE 3
              </span>
              <h3 className="font-serif text-3xl text-brand-navy mb-4">
                Elite Package
              </h3>
              <p className="font-sans font-light text-brand-text/70 text-sm">
                For serious authors seeking maximum exposure.
              </p>
            </div>

            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest text-brand-navy mb-4 font-bold">
                Includes Professional plus:
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Advanced Amazon SEO",
                  "Book Marketing Strategy",
                  "Author Branding",
                  "Press Release Creation",
                  "Social Media Marketing Assets",
                  "Dedicated Project Manager",
                  "Priority Support",
                  "Marketing Consultation",
                  "Worldwide Distribution Optimization",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Crown className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                    <span className="font-light text-sm text-brand-navy">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/submit-manuscript"
              className="block w-full py-4 text-center border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white rounded-full text-sm font-bold uppercase tracking-widest transition-colors mt-auto"
            >
              Choose Elite
            </Link>
          </motion.div>
        </div>

        {/* Comparison Table */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-brand-navy">
              Compare All Features
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr>
                  <th className="py-6 px-6 font-bold uppercase tracking-widest text-xs text-brand-navy/70 border-b border-brand-text/10 w-1/4">
                    Features
                  </th>
                  <th className="py-6 px-6 font-bold text-center text-brand-navy text-xl border-b border-brand-text/10 w-1/4">
                    Starter
                  </th>
                  <th className="py-6 px-6 font-bold text-center text-brand-navy text-xl border-b border-brand-text/10 bg-brand-accent/5 w-1/4">
                    Professional
                  </th>
                  <th className="py-6 px-6 font-bold text-center text-brand-navy text-xl border-b border-brand-text/10 w-1/4">
                    Elite
                  </th>
                </tr>
              </thead>
              <tbody className="font-light text-sm text-brand-navy">
                {[
                  {
                    feature: "Formatting",
                    starter: true,
                    pro: true,
                    elite: true,
                  },
                  {
                    feature: "Cover Design",
                    starter: "Basic",
                    pro: "Premium",
                    elite: "Premium",
                  },
                  { feature: "ISBN", starter: false, pro: true, elite: true },
                  {
                    feature: "Barcode",
                    starter: false,
                    pro: true,
                    elite: true,
                  },
                  {
                    feature: "Publishing",
                    starter: "Amazon Only",
                    pro: "Amazon & IngramSpark",
                    elite: "Amazon & IngramSpark",
                  },
                  {
                    feature: "Distribution",
                    starter: "Standard",
                    pro: "Global",
                    elite: "Global Optimized",
                  },
                  {
                    feature: "Marketing",
                    starter: false,
                    pro: false,
                    elite: true,
                  },
                  {
                    feature: "SEO",
                    starter: false,
                    pro: "Basic",
                    elite: "Advanced",
                  },
                  {
                    feature: "Support",
                    starter: "Standard",
                    pro: "Priority",
                    elite: "Dedicated Manager",
                  },
                ].map((row, index) => (
                  <tr
                    key={index}
                    className="hover:bg-brand-beige/30 transition-colors border-b border-brand-text/5"
                  >
                    <td className="py-5 px-6 font-medium text-brand-navy">
                      {row.feature}
                    </td>

                    <td className="py-5 px-6 text-center text-brand-text/70">
                      {typeof row.starter === "boolean" ? (
                        row.starter ? (
                          <Check className="w-5 h-5 text-brand-accent mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-brand-text/30 mx-auto" />
                        )
                      ) : (
                        row.starter
                      )}
                    </td>

                    <td className="py-5 px-6 text-center bg-brand-accent/5 font-medium">
                      {typeof row.pro === "boolean" ? (
                        row.pro ? (
                          <Check className="w-5 h-5 text-brand-accent mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-brand-text/30 mx-auto" />
                        )
                      ) : (
                        row.pro
                      )}
                    </td>

                    <td className="py-5 px-6 text-center text-brand-text/70">
                      {typeof row.elite === "boolean" ? (
                        row.elite ? (
                          <Check className="w-5 h-5 text-brand-accent mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-brand-text/30 mx-auto" />
                        )
                      ) : (
                        row.elite
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-32 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-brand-navy mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-8 border border-brand-text/5 rounded-xl shadow-sm"
              >
                <h4 className="font-serif text-xl text-brand-navy mb-4">
                  {faq.q}
                </h4>
                <p className="font-sans font-light text-brand-text/70 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-brand-navy text-brand-bg py-24 select-none relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Ready To Publish Your Book?
          </h2>
          <p className="text-lg font-light text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's discuss your manuscript and recommend the best package for
            your publishing goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link
              to="/submit-manuscript"
              className="bg-brand-accent text-brand-navy px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors shadow-2xl w-full sm:w-auto"
            >
              Submit Your Manuscript
            </Link>
            <Link
              to="/submit-manuscript"
              className="border border-brand-bg/40 text-brand-bg px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-bg hover:text-brand-navy transition-colors w-full sm:w-auto"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
