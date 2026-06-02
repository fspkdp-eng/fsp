import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqData = [
  {
    category: "Publishing",
    questions: [
      {
        q: "How long does the publishing process take?",
        a: "Typically, a full-service publishing journey takes between 4 to 6 months from the moment editing begins to global release.",
      },
      {
        q: "Do I keep the rights to my book?",
        a: "Yes. You retain 100% of your intellectual property rights and net royalties. We provide the professional services to make your book a reality.",
      },
      {
        q: "What publishing packages do you offer?",
        a: "We offer diverse packages ranging from basic platform setup and editorial services to premium full-service publishing that includes deep marketing.",
      },
      {
        q: "Can I publish both print and eBook versions?",
        a: "Absolutely. We strongly recommend publishing in multiple formats simultaneously to maximize your reach.",
      },
      {
        q: "Do you help first-time authors?",
        a: "Yes, we specialize in guiding first-time authors through the complexities of the publishing industry step-by-step.",
      },
      {
        q: "Can I update my book after publishing?",
        a: "Yes, subsequent editions or minor revisions can be managed. Major retailer updates post-launch may incur additional processing fees.",
      },
    ],
  },
  {
    category: "Formatting",
    questions: [
      {
        q: "What formatting services are included?",
        a: "Depending on your package, we include meticulous interior design for print, ePub, and Kindle file formats, ensuring widow/orphan control and custom chapter headers.",
      },
      {
        q: "Do you format for Amazon KDP?",
        a: "Yes, we ensure all digital and print files meet strict specifications for seamless upload and approval on Amazon KDP.",
      },
      {
        q: "Do you provide print-ready PDFs?",
        a: "Yes, we provide high-resolution, print-ready PDF files perfectly formatted for your specific trim size and paper selections.",
      },
      {
        q: "Can you format illustrated books?",
        a: "Yes. Our design team is experienced in fixed-layout formatting for children's books, photography collections, and complex illustrated manuscripts.",
      },
    ],
  },
  {
    category: "Cover Design",
    questions: [
      {
        q: "How many cover design concepts are included?",
        a: "We typically present 2 to 3 distinct initial design concepts based on our initial creative brief and deep genre research.",
      },
      {
        q: "Can I request revisions?",
        a: "Yes, our cover design process includes multiple rounds of revisions to ensure you are completely satisfied with the final masterpiece.",
      },
      {
        q: "Do I own the final cover design?",
        a: "Yes, upon final delivery and project completion, you hold the commercial rights to use your cover art for your book in any capacity.",
      },
      {
        q: "Will my cover be optimized for Amazon?",
        a: "Absolutely. We design heavily for thumbnail readability and genre-expectation, which is crucial for maximizing conversion rates on Amazon.",
      },
    ],
  },
  {
    category: "ISBN & Barcode",
    questions: [
      {
        q: "Do I need an ISBN?",
        a: "Yes, an International Standard Book Number (ISBN) is required for most physical retail distribution channels to identify your specific edition.",
      },
      {
        q: "Do you provide ISBN registration?",
        a: "Yes, we can provide official ISBNs under our publishing imprint, or we can assist you in registering and assigning your own.",
      },
      {
        q: "Is barcode creation included?",
        a: "Yes, we generate retail-ready barcodes containing your ISBN and optional retail price for the back cover of your print editions.",
      },
    ],
  },
  {
    category: "Distribution",
    questions: [
      {
        q: "Which platforms will my book be distributed to?",
        a: "Your book will be distributed to major global networks, including Amazon, IngramSpark, Barnes & Noble, Apple Books, and Kobo.",
      },
      {
        q: "Will my book be available internationally?",
        a: "Yes, our distribution network places your book in catalogs accessed by retailers in over 190 countries.",
      },
      {
        q: "Can libraries order my book?",
        a: "Yes, through our IngramSpark integration, your book will be made available in the major catalogs used by academic and public libraries.",
      },
    ],
  },
  {
    category: "Marketing",
    questions: [
      {
        q: "Do you provide Amazon SEO?",
        a: "Yes, we conduct comprehensive keyword research and category analysis to optimize your book's metadata for organic Amazon discovery.",
      },
      {
        q: "Do you offer book marketing services?",
        a: "We offer robust marketing services covering social media campaigns, PR outreach, reader targeting, and strategic product placement.",
      },
      {
        q: "Can you help me get reviews?",
        a: "We facilitate Advanced Reader Copy (ARC) distribution to help build organic reviews prior to and during your crucial launch window.",
      },
      {
        q: "Do you create author websites?",
        a: "Yes, author branding, high-conversion landing pages, and professional website creation are available as part of our premium marketing programs.",
      },
    ],
  },
  {
    category: "Royalties",
    questions: [
      {
        q: "Who receives the royalties?",
        a: "You do. As a comprehensive service provider, once published through your own accounts, 100% of net royalties go directly to you.",
      },
      {
        q: "How often are royalties paid?",
        a: "Retailers typically direct-deposit royalties on a 60-to-90 day schedule after the end of the month in which the sale occurred.",
      },
    ],
  },
  {
    category: "Support",
    questions: [
      {
        q: "Will I have a dedicated project manager?",
        a: "Yes, every author is assigned a dedicated project manager to guide them from initial manuscript submission all the way to launch day.",
      },
      {
        q: "How can I contact support during my project?",
        a: "You will have direct email, direct line access, and secure collaborative portal access to your project manager during regular business hours.",
      },
    ],
  },
];

export function FAQ() {
  const [activeTab, setActiveTab] = useState(faqData[0].category);
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleQuestion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredData = faqData
    .map((category) => {
      return {
        ...category,
        questions: category.questions.filter(
          (q) =>
            q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.a.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      };
    })
    .filter((category) => category.questions.length > 0);

  const displayData = searchQuery
    ? filteredData
    : faqData.filter((c) => c.category === activeTab);

  return (
    <section
      className="py-24 px-6 bg-brand-bg border-t border-brand-text/10"
      id="faq"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-brand-navy mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-brand-text/70 text-lg font-light max-w-2xl mx-auto">
            Everything you need to know about our publishing process, services,
            and policies.
          </p>
        </div>

        <div className="mb-12 relative w-full max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Search Frequently Asked Questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-brand-text/20 p-5 pl-14 rounded-full shadow-sm focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all text-brand-navy font-light"
          />
          <svg
            className="w-6 h-6 absolute left-5 top-1/2 -translate-y-1/2 text-brand-text/30"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
        </div>

        {!searchQuery && (
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {faqData.map((cat) => (
              <button
                key={cat.category}
                onClick={() => {
                  setActiveTab(cat.category);
                  setOpenId(null);
                }}
                className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === cat.category
                    ? "bg-brand-navy text-white shadow-md transform scale-105"
                    : "bg-white text-brand-text/60 hover:bg-brand-beige border border-brand-text/10"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        )}

        <div className="space-y-4 min-h-[400px]">
          {displayData.map((category) => (
            <div key={category.category} className="mb-10">
              {searchQuery && (
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-6 text-center border-b border-brand-text/10 pb-4">
                  {category.category}
                </h3>
              )}
              <div className="space-y-4">
                {category.questions.map((item, index) => {
                  const id = `${category.category}-${index}`;
                  const isOpen = openId === id;

                  return (
                    <div
                      key={id}
                      className={`bg-white border transition-all duration-300 rounded-lg overflow-hidden ${isOpen ? "border-brand-accent shadow-lg shadow-brand-accent/5" : "border-brand-text/10 shadow-sm hover:border-brand-accent/50"}`}
                    >
                      <button
                        onClick={() => toggleQuestion(id)}
                        className="w-full text-left p-6 md:p-8 flex items-center justify-between focus:outline-none group relative"
                      >
                        <span
                          className={`font-serif font-medium text-xl md:text-2xl transition-colors pr-8 ${isOpen ? "text-brand-accent" : "text-brand-navy"}`}
                        >
                          {item.q}
                        </span>
                        <div
                          className={`w-8 h-8 shrink-0 flex items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "bg-brand-accent text-white" : "bg-brand-beige text-brand-text/60 group-hover:bg-brand-accent group-hover:text-white"}`}
                        >
                          <span
                            className="text-2xl font-light transform transition-transform duration-300 leading-none"
                            style={{ marginTop: isOpen ? "-2px" : "0" }}
                          >
                            {isOpen ? "−" : "+"}
                          </span>
                        </div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                          >
                            <div className="px-6 md:px-8 pb-8 text-brand-text/70 font-sans font-normal leading-relaxed border-t border-brand-text/5 mt-2 pt-6 text-lg">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {displayData.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-4xl mb-4 opacity-50">🔍</div>
              <h3 className="text-xl font-serif text-brand-navy mb-2">
                No Results Found
              </h3>
              <p className="text-brand-text/50 font-light">
                We couldn't find any questions matching "{searchQuery}".
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
