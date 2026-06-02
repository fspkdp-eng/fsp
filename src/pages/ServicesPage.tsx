import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { GlobalDistributionNetwork } from "../components/GlobalDistributionNetwork";
import { Journey } from "../components/Journey";
import { FAQ } from "../components/FAQ";

export function ServicesPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      {/* Hero Section */}
      <div className="bg-brand-navy text-brand-bg py-24 px-6 text-center shadow-2xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-medium mb-6"
        >
          Our{" "}
          <span className="font-script text-brand-accent text-6xl md:text-[6rem] leading-[0.8] block mt-2">
            Services
          </span>
        </motion.h1>
        <p className="text-xl max-w-3xl mx-auto font-light text-brand-bg/80 leading-relaxed">
          From manuscript to global distribution, PS Publishing provides
          everything you need under one roof. A truly full-suite editorial
          experience designed to elevate your manuscript to a masterpiece.
        </p>
      </div>

      {/* 1. Book Formatting & Interior Layout */}
      <section className="py-24 px-6 border-b border-brand-text/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1200&auto=format&fit=crop"
                alt="Book Formatting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <motion.h2
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-brand-navy mb-6"
            >
              Book Formatting & Interior Layout
            </motion.h2>
            <p className="text-lg text-brand-text/70 mb-8 font-light leading-relaxed">
              Meticulous interior design for both print and digital formats,
              ensuring a beautiful, distraction-free reading experience that
              meets all major retailer standards.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <ul className="space-y-3 font-light text-brand-text/80 text-sm">
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Print
                  Interior Formatting
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> eBook
                  Formatting
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Kindle
                  Formatting
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Typography
                  Selection
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Chapter
                  Styling
                </li>
              </ul>
              <ul className="space-y-3 font-light text-brand-text/80 text-sm">
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Table of
                  Contents
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Headers &
                  Footers
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Page
                  Numbering
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Image
                  Placement
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Custom
                  Layout Design
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 border border-brand-text/10 rounded-sm mb-10 shadow-lg">
              <h3 className="font-bold uppercase tracking-widest text-xs text-brand-navy mb-4">
                What You'll Receive:
              </h3>
              <div className="flex flex-wrap gap-4 text-sm font-medium text-brand-navy">
                <span className="bg-brand-beige px-4 py-2 rounded-full border border-brand-text/5">
                  Print-ready PDF
                </span>
                <span className="bg-brand-beige px-4 py-2 rounded-full border border-brand-text/5">
                  ePub File
                </span>
                <span className="bg-brand-beige px-4 py-2 rounded-full border border-brand-text/5">
                  Kindle File
                </span>
                <span className="bg-brand-beige px-4 py-2 rounded-full border border-brand-text/5">
                  Interior Design Review
                </span>
              </div>
            </div>

            <Link
              to="/submit-manuscript"
              className="inline-block bg-brand-navy text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-navy transition-colors shadow-xl"
            >
              Get Formatting Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Book Cover Design */}
      <section className="py-24 px-6 bg-brand-beige/30 border-b border-brand-text/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse gap-16 items-center">
          <div className="w-full md:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[2/3] rounded-sm overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop"
                  alt="Cover Design 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[2/3] rounded-sm overflow-hidden shadow-2xl mt-12">
                <img
                  src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop"
                  alt="Cover Design 2"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-brand-navy mb-6"
            >
              Book Cover Design
            </motion.h2>
            <p className="text-lg text-brand-text/70 mb-8 font-light leading-relaxed">
              Award-winning designers craft bespoke covers that capture
              attention, convey your genre perfectly, and stand out on both
              physical shelves and digital stores.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8 text-sm font-light text-brand-text/80">
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Front Cover
                  Design
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Spine Design
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Back Cover
                  Design
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Hardcover
                  Design
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Paperback
                  Design
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Dust Jacket
                  Design
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> 3D Mockups
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span>{" "}
                  Amazon-Optimized Covers
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Genre
                  Research
                </li>
              </ul>
            </div>

            <div className="mb-10 p-6 bg-white border border-brand-text/10 rounded-sm shadow-lg">
              <h3 className="font-bold uppercase tracking-widest text-xs text-brand-navy mb-5">
                Our Design Process:
              </h3>
              <div className="flex flex-col space-y-4">
                <div className="flex items-center text-sm font-medium">
                  <span className="w-6 h-6 rounded-full bg-brand-navy text-white flex items-center justify-center text-xs mr-4 shrink-0">
                    1
                  </span>{" "}
                  Market Research
                </div>
                <div className="flex items-center text-sm font-medium">
                  <span className="w-6 h-6 rounded-full bg-brand-navy text-white flex items-center justify-center text-xs mr-4 shrink-0">
                    2
                  </span>{" "}
                  Concept Creation
                </div>
                <div className="flex items-center text-sm font-medium">
                  <span className="w-6 h-6 rounded-full bg-brand-navy text-white flex items-center justify-center text-xs mr-4 shrink-0">
                    3
                  </span>{" "}
                  Initial Drafts
                </div>
                <div className="flex items-center text-sm font-medium">
                  <span className="w-6 h-6 rounded-full bg-brand-navy text-white flex items-center justify-center text-xs mr-4 shrink-0">
                    4
                  </span>{" "}
                  Revisions
                </div>
                <div className="flex items-center text-sm font-medium">
                  <span className="w-6 h-6 rounded-full bg-brand-accent text-brand-navy flex items-center justify-center text-xs mr-4 shrink-0">
                    5
                  </span>{" "}
                  Final Delivery
                </div>
              </div>
            </div>

            <Link
              to="/submit-manuscript"
              className="inline-block bg-brand-navy text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-navy transition-colors shadow-xl"
            >
              Start Cover Design
            </Link>
          </div>
        </div>
      </section>

      {/* 3. ISBN & Barcode Services */}
      <section className="py-24 px-6 border-b border-brand-text/10 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 mx-auto bg-brand-beige border border-brand-accent/30 rounded-full flex items-center justify-center text-2xl mb-8">
              🏷️
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-navy mb-6">
              ISBN & Barcode Services
            </h2>
            <p className="text-lg text-brand-text/70 mb-12 font-light max-w-2xl mx-auto">
              Establish your book's professional identity. We handle the
              technical metadata and registration so your book is ready for
              global retail distribution.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 text-left bg-brand-bg p-8 md:p-12 shadow-xl border border-brand-text/10 rounded-sm">
            <div>
              <h3 className="font-bold uppercase tracking-widest text-sm text-brand-navy mb-6 border-b border-brand-text/10 pb-4">
                Services Included
              </h3>
              <ul className="space-y-4 font-light text-brand-text/80">
                <li>• ISBN Registration</li>
                <li>• Barcode Creation</li>
                <li>• Metadata Setup</li>
                <li>• Copyright Page Setup</li>
                <li>• Publisher Information</li>
                <li>• Library Catalog Preparation</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold uppercase tracking-widest text-sm text-brand-navy mb-6 border-b border-brand-text/10 pb-4">
                Key Benefits
              </h3>
              <ul className="space-y-4 font-bold text-brand-navy text-lg">
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Professional
                  Book Identity
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Retail
                  Distribution Ready
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-3">✔</span> Global
                  Publishing Standards
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12">
            <Link
              to="/submit-manuscript"
              className="inline-block bg-brand-navy text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-navy transition-colors shadow-xl"
            >
              Request ISBN Setup
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Publishing & Distribution handled by GlobalDistributionNetwork */}

      {/* 5. Book Marketing & Promotion */}
      <section className="py-24 px-6 border-b border-brand-text/10 bg-brand-beige/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-brand-navy mb-6"
            >
              Book Marketing & Promotion
            </motion.h2>
            <p className="text-lg text-brand-text/70 mb-8 font-light max-w-2xl mx-auto">
              Strategic launch campaigns, PR outreach, and targeted advertising
              to position your book exactly where your readers are looking.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="bg-white p-8 rounded-sm shadow-xl border-t-4 border-brand-navy">
              <h3 className="font-bold text-xl text-brand-navy mb-6">
                Amazon Marketing
              </h3>
              <ul className="space-y-3 text-sm text-brand-text/70 font-light">
                <li>• Keyword Research</li>
                <li>• Category Research</li>
                <li>• Amazon SEO</li>
                <li>• Product Optimization</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-sm shadow-xl border-t-4 border-brand-accent">
              <h3 className="font-bold text-xl text-brand-navy mb-6">
                Social Media Marketing
              </h3>
              <ul className="space-y-3 text-sm text-brand-text/70 font-light">
                <li>• Facebook Campaigns</li>
                <li>• Instagram Campaigns</li>
                <li>• TikTok Promotion</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-sm shadow-xl border-t-4 border-brand-navy">
              <h3 className="font-bold text-xl text-brand-navy mb-6">
                Author Branding
              </h3>
              <ul className="space-y-3 text-sm text-brand-text/70 font-light">
                <li>• Author Website</li>
                <li>• Author Profile</li>
                <li>• Press Kit</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-sm shadow-xl border-t-4 border-brand-accent">
              <h3 className="font-bold text-xl text-brand-navy mb-6">
                Review Campaigns
              </h3>
              <ul className="space-y-3 text-sm text-brand-text/70 font-light">
                <li>• ARC Campaigns</li>
                <li>• Reader Outreach</li>
                <li>• Influencer Marketing</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/submit-manuscript"
              className="inline-block bg-brand-navy text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-navy transition-colors shadow-xl"
            >
              Launch My Marketing Campaign
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Amazon SEO Optimization */}
      <section className="py-24 px-6 bg-white border-b border-brand-text/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-brand-navy mb-6"
            >
              Amazon SEO Optimization
            </motion.h2>
            <p className="text-lg text-brand-text/70 mb-8 font-light leading-relaxed">
              Dominate the world's largest bookstore. We optimize your book's
              metadata to ensure it ranks for the highest-converting search
              terms.
            </p>

            <ul className="space-y-4 font-medium text-brand-navy mb-10 text-sm grid grid-cols-2">
              <li className="flex items-center">
                <span className="text-brand-accent text-lg mr-2">•</span>{" "}
                Keyword Research
              </li>
              <li className="flex items-center">
                <span className="text-brand-accent text-lg mr-2">•</span>{" "}
                Competitor Analysis
              </li>
              <li className="flex items-center">
                <span className="text-brand-accent text-lg mr-2">•</span>{" "}
                Category Optimization
              </li>
              <li className="flex items-center">
                <span className="text-brand-accent text-lg mr-2">•</span> Title
                Optimization
              </li>
              <li className="flex items-center">
                <span className="text-brand-accent text-lg mr-2">•</span>{" "}
                Subtitle Optimization
              </li>
              <li className="flex items-center">
                <span className="text-brand-accent text-lg mr-2">•</span>{" "}
                Backend Keywords
              </li>
              <li className="flex items-center col-span-2">
                <span className="text-brand-accent text-lg mr-2">•</span>{" "}
                Product Description Optimization
              </li>
            </ul>

            <Link
              to="/submit-manuscript"
              className="inline-block bg-brand-navy text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-brand-navy transition-colors shadow-xl"
            >
              Optimize My Book
            </Link>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-brand-navy p-10 md:p-14 shadow-2xl rounded-sm text-brand-bg relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent rounded-bl-full opacity-20 pointer-events-none"></div>
              <h3 className="font-serif text-3xl mb-8 border-b border-brand-bg/20 pb-6">
                The Results
              </h3>
              <ul className="space-y-6 font-bold text-xl">
                <li className="flex items-center">
                  <span className="text-brand-accent mr-4 text-2xl">✔</span>{" "}
                  Better Rankings
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-4 text-2xl">✔</span>{" "}
                  More Visibility
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-4 text-2xl">✔</span>{" "}
                  More Sales
                </li>
                <li className="flex items-center">
                  <span className="text-brand-accent mr-4 text-2xl">✔</span>{" "}
                  Better Conversion
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Publishing Process Timeline (Using Shared Journey Component) */}
      <Journey />

      {/* 8. Why Choose PS Publishing */}
      <section className="py-24 px-6 bg-brand-beige/50 border-b border-brand-text/10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-brand-navy mb-16">
            Why Choose PS Publishing
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-left">
            <div className="flex items-center text-lg md:text-xl font-serif text-brand-navy bg-white p-6 rounded-sm shadow-md">
              <span className="text-brand-accent mr-4 text-2xl">✔</span>{" "}
              Experienced Publishing Team
            </div>
            <div className="flex items-center text-lg md:text-xl font-serif text-brand-navy bg-white p-6 rounded-sm shadow-md">
              <span className="text-brand-accent mr-4 text-2xl">✔</span> Global
              Distribution Network
            </div>
            <div className="flex items-center text-lg md:text-xl font-serif text-brand-navy bg-white p-6 rounded-sm shadow-md">
              <span className="text-brand-accent mr-4 text-2xl">✔</span> Amazon
              Publishing Experts
            </div>
            <div className="flex items-center text-lg md:text-xl font-serif text-brand-navy bg-white p-6 rounded-sm shadow-md">
              <span className="text-brand-accent mr-4 text-2xl">✔</span>{" "}
              Professional Designers
            </div>
            <div className="flex items-center text-lg md:text-xl font-serif text-brand-navy bg-white p-6 rounded-sm shadow-md">
              <span className="text-brand-accent mr-4 text-2xl">✔</span>{" "}
              Marketing Specialists
            </div>
            <div className="flex items-center text-lg md:text-xl font-serif text-brand-navy bg-white p-6 rounded-sm shadow-md">
              <span className="text-brand-accent mr-4 text-2xl">✔</span>{" "}
              Dedicated Project Manager
            </div>
            <div className="flex items-center text-lg md:text-xl font-serif text-brand-navy bg-white p-6 rounded-sm shadow-md">
              <span className="text-brand-accent mr-4 text-2xl">✔</span> Fast
              Turnaround
            </div>
            <div className="flex items-center text-lg md:text-xl font-serif text-brand-navy bg-white p-6 rounded-sm shadow-md">
              <span className="text-brand-accent mr-4 text-2xl">✔</span> Premium
              Support
            </div>
          </div>
        </div>
      </section>

      {/* 9. Standalone Global Distribution Logos Component */}
      <GlobalDistributionNetwork />

      {/* 10. FAQ Section */}
      <FAQ />

      {/* 11. Final CTA */}
      <section className="py-32 px-6 bg-brand-navy text-center text-brand-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif mb-6"
          >
            Ready To Publish Your Book?
          </motion.h2>
          <p className="text-xl md:text-2xl text-brand-bg/80 font-light italic mb-12 max-w-2xl mx-auto">
            From manuscript to global distribution, PS Publishing provides
            everything you need under one roof.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/submit-manuscript"
              className="bg-brand-accent text-brand-navy px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors shadow-2xl"
            >
              Get Free Consultation
            </Link>
            <Link
              to="/submit-manuscript"
              className="border border-brand-bg/40 text-brand-bg px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-bg hover:text-brand-navy transition-colors"
            >
              Request A Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
