import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function SubmitManuscriptPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      {/* Hero Section */}
      <div className="bg-brand-navy text-brand-bg py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-medium mb-6"
          >
            Submit Your{" "}
            <span className="font-script font-normal text-brand-accent text-6xl md:text-8xl block mt-2">
              Manuscript
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            Take the first step toward professional publishing. Share your
            manuscript with PS Publishing and our team will review your project.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-3 gap-16">
        {/* Left Side: Form */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 md:p-12 shadow-2xl shadow-brand-navy/5 rounded-sm border border-brand-text/5">
            <h2 className="text-3xl font-serif mb-8 text-brand-navy">
              Manuscript Submission Form
            </h2>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full border-b border-brand-text/20 py-3 bg-transparent focus:outline-none focus:border-brand-accent transition-colors font-light"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full border-b border-brand-text/20 py-3 bg-transparent focus:outline-none focus:border-brand-accent transition-colors font-light"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full border-b border-brand-text/20 py-3 bg-transparent focus:outline-none focus:border-brand-accent transition-colors font-light"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                    Book Title
                  </label>
                  <input
                    type="text"
                    className="w-full border-b border-brand-text/20 py-3 bg-transparent focus:outline-none focus:border-brand-accent transition-colors font-light"
                    placeholder="Working Title"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                    Genre
                  </label>
                  <select className="w-full border-b border-brand-text/20 py-3 bg-transparent focus:outline-none focus:border-brand-accent transition-colors font-light">
                    <option value="">Select Genre...</option>
                    <option>Literary Fiction</option>
                    <option>Non-Fiction / Memoir</option>
                    <option>Science Fiction / Fantasy</option>
                    <option>Romance</option>
                    <option>Thriller / Mystery</option>
                    <option>Poetry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                    Word Count
                  </label>
                  <input
                    type="number"
                    className="w-full border-b border-brand-text/20 py-3 bg-transparent focus:outline-none focus:border-brand-accent transition-colors font-light"
                    placeholder="e.g. 50000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                  Publishing Goals
                </label>
                <select className="w-full border-b border-brand-text/20 py-3 bg-transparent focus:outline-none focus:border-brand-accent transition-colors font-light">
                  <option value="">What do you want to achieve?</option>
                  <option>Publishing for personal/family use</option>
                  <option>Building a professional author career</option>
                  <option>Supporting a business/brand</option>
                  <option>Traditional retail distribution</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                  Tell Us About Your Book
                </label>
                <textarea
                  rows={4}
                  placeholder="Provide a brief synopsis or blurb..."
                  className="w-full border border-brand-text/20 p-4 bg-transparent focus:outline-none focus:border-brand-accent transition-colors rounded-sm font-light mt-2"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-brand-navy mb-2">
                  Upload Manuscript File
                </label>
                <div className="border-2 border-dashed border-brand-text/20 p-10 text-center rounded-sm hover:border-brand-accent hover:bg-brand-accent/5 transition-colors cursor-pointer mt-2 group">
                  <div className="w-12 h-12 rounded-full bg-brand-navy text-white flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                      ></path>
                    </svg>
                  </div>
                  <p className="text-brand-navy font-bold text-sm mb-1">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-brand-text/50 font-light text-xs">
                    Accepted Formats: DOCX, PDF, EPUB (Max 50MB)
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <button className="bg-brand-accent text-brand-navy px-12 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-colors shadow-2xl w-full">
                  Submit Manuscript
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side: Benefits */}
        <div className="lg:col-span-1">
          <div className="sticky top-32">
            <h3 className="font-serif text-2xl text-brand-navy mb-8">
              Why Submit To PS Publishing?
            </h3>

            <div className="space-y-6">
              {[
                {
                  title: "Professional Review",
                  desc: "Expert evaluation of your manuscript's potential.",
                },
                {
                  title: "Global Distribution",
                  desc: "Access to 40,000+ retailers and libraries worldwide.",
                },
                {
                  title: "Experienced Publishing Team",
                  desc: "Work with industry veterans who care.",
                },
                {
                  title: "Dedicated Project Manager",
                  desc: "One-on-one guidance from start to finish.",
                },
                {
                  title: "Marketing Support",
                  desc: "Launch campaigns to maximize your reach.",
                },
                {
                  title: "Worldwide Reach",
                  desc: "Print on demand facilities on multiple continents.",
                },
              ].map((benefit, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="w-6 h-6 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy mb-1">
                      {benefit.title}
                    </h4>
                    <p className="text-sm text-brand-text/70 font-light">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-brand-navy text-white rounded-sm text-center">
              <h4 className="font-serif text-xl mb-3">
                Looking for something else?
              </h4>
              <p className="text-white/70 font-light text-sm mb-6">
                Contact our general support line for non-publishing inquiries.
              </p>
              <a
                href="mailto:support@pspublishing.com"
                className="text-brand-accent hover:text-white font-bold text-sm tracking-widest uppercase transition-colors"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
