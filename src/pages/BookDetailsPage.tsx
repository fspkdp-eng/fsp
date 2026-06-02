import { motion } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { books } from "../data";

export function BookDetailsPage() {
  const { id } = useParams();
  const book = books.find((b) => b.id.toString() === id) || books[0];

  return (
    <div className="pt-24 min-h-screen bg-brand-bg relative">
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-brand-navy pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <Link
          to="/books"
          className="text-brand-bg/60 hover:text-brand-accent text-sm uppercase tracking-widest mb-12 inline-block transition-colors"
        >
          &larr; Back to Library
        </Link>

        <div className="flex flex-col md:flex-row gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full md:w-1/3 shrink-0"
          >
            <div className="aspect-[2/3] shadow-2xl rounded-sm overflow-hidden mb-8 w-full max-w-sm mx-auto md:mx-0">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-2/3 md:pt-12 text-brand-text"
          >
            <div className="bg-white p-8 md:p-12 shadow-xl rounded-sm">
              <span className="text-brand-accent font-bold text-xs uppercase tracking-widest block mb-4">
                {book.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-serif mb-2 text-brand-navy">
                {book.title}
              </h1>
              <p className="text-2xl font-light italic mb-8 border-b border-brand-text/10 pb-8 text-brand-text/70">
                {book.author}
              </p>

              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-navy mb-4">
                Synopsis
              </h2>
              <div className="prose prose-lg text-brand-text/80 font-light mb-12">
                <p>
                  A gripping exploration into the nature of reality and the
                  human condition. {book.title} takes readers on a sweeping
                  journey that challenges everything they thought they knew.
                </p>
                <p>
                  Set against a stunning backdrop of vivid prose, our
                  protagonist must navigate a labyrinth of choices that will
                  ultimately define their legacy. Perfect for fans of deep,
                  thought-provoking literature that lingers long after the final
                  page.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-12 text-sm font-light text-brand-text/70 border-y border-brand-text/10 py-6">
                <div>
                  <strong className="text-brand-navy font-bold mr-2">
                    ISBN:
                  </strong>{" "}
                  978-X-XX-XXXXXX-X
                </div>
                <div>
                  <strong className="text-brand-navy font-bold mr-2">
                    Pages:
                  </strong>{" "}
                  342
                </div>
                <div>
                  <strong className="text-brand-navy font-bold mr-2">
                    Published:
                  </strong>{" "}
                  October 2024
                </div>
                <div>
                  <strong className="text-brand-navy font-bold mr-2">
                    Format:
                  </strong>{" "}
                  Hardcover, ePub, Audio
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button className="bg-brand-navy text-white px-8 py-4 rounded-full text-sm font-bold hover:bg-brand-accent transition-colors shadow-lg">
                  Purchase Hardcover
                </button>
                <button className="border border-brand-navy text-brand-navy px-8 py-4 rounded-full text-sm font-bold hover:bg-brand-bg transition-colors">
                  Available on Amazon
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
