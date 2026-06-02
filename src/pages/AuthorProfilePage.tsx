import { motion } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { authors, books } from "../data";

export function AuthorProfilePage() {
  const { id } = useParams();
  const author = authors.find((a) => a.id.toString() === id) || authors[0];
  const relatedBooks = books.filter((b) => b.author === author.name) || [
    books[0],
  ];

  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <Link
          to="/authors"
          className="text-brand-text/60 hover:text-brand-accent text-sm uppercase tracking-widest mb-12 inline-block transition-colors"
        >
          &larr; All Authors
        </Link>

        <div className="flex flex-col md:flex-row gap-16 lg:gap-24 mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full md:w-1/3 shrink-0"
          >
            <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-2xl">
              <img
                src={author.photo}
                alt={author.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-2/3 md:pt-12"
          >
            <h1 className="text-5xl md:text-7xl font-serif mb-6 text-brand-navy">
              {author.name}
            </h1>
            <p className="text-xl font-light italic text-brand-accent mb-12 border-b border-brand-text/10 pb-8">
              Award-Winning Author & Storyteller
            </p>

            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-navy mb-4">
              Biography
            </h2>
            <div className="prose prose-lg text-brand-text/80 font-light mb-12">
              <p>
                {author.name} is a celebrated voice in contemporary literature.{" "}
                {author.story}
              </p>
              <p>
                Her work often explores the delicate boundaries between memory,
                identity, and the passage of time. When not writing, she splits
                her time between her desk overlooking the coast and traveling
                the world in search of the next Great Story.
              </p>
            </div>

            <div className="flex gap-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-brand-text/20 flex items-center justify-center hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-all"
              >
                In
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-brand-text/20 flex items-center justify-center hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-all"
              >
                Tw
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-brand-text/10 pt-24"
        >
          <h2 className="text-3xl font-serif text-brand-navy mb-12 text-center">
            Published Works by {author.name}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {relatedBooks.slice(0, 4).map((book) => (
              <Link
                to={`/books/${book.id}`}
                key={book.id}
                className="group cursor-pointer"
              >
                <div className="aspect-[2/3] shadow-lg mb-4 overflow-hidden rounded-sm">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="font-serif leading-tight group-hover:text-brand-accent transition-colors text-center">
                  {book.title}
                </h3>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
