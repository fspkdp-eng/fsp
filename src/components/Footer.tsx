import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-brand-bg pt-20 pb-10 border-t border-brand-text/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link
              to="/"
              className="font-serif text-3xl font-bold tracking-tight mb-6 block"
            >
              Édit<span className="text-brand-accent">o</span>r.
            </Link>
            <p className="text-brand-text/60 text-sm leading-relaxed mb-6">
              A luxury publishing house dedicated to transforming exceptional
              manuscripts into timeless works of art.
            </p>
          </div>

          <div>
            <h4 className="font-medium uppercase tracking-widest text-xs mb-6 text-brand-nav">
              Publishing
            </h4>
            <ul className="space-y-4 text-sm text-brand-text/60">
              <li>
                <Link
                  to="/publishing"
                  className="hover:text-brand-accent transition-colors"
                >
                  Manuscript Review
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-brand-accent transition-colors"
                >
                  Editorial Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-brand-accent transition-colors"
                >
                  Cover Art & Design
                </Link>
              </li>
              <li>
                <Link
                  to="/publishing"
                  className="hover:text-brand-accent transition-colors"
                >
                  Global Distribution
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium uppercase tracking-widest text-xs mb-6 text-brand-nav">
              Company
            </h4>
            <ul className="space-y-4 text-sm text-brand-text/60">
              <li>
                <Link
                  to="/about"
                  className="hover:text-brand-accent transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/authors"
                  className="hover:text-brand-accent transition-colors"
                >
                  Our Authors
                </Link>
              </li>
              <li>
                <Link
                  to="/books"
                  className="hover:text-brand-accent transition-colors"
                >
                  News & Events
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-brand-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium uppercase tracking-widest text-xs mb-6 text-brand-nav">
              Newsletter
            </h4>
            <p className="text-sm text-brand-text/60 mb-4">
              Subscribe to discover new releases and exclusive events.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-transparent border-b border-brand-text/20 py-2 w-full text-sm focus:outline-none focus:border-brand-accent transition-colors"
              />
              <button className="border-b border-brand-text/20 py-2 px-4 hover:border-brand-accent hover:text-brand-accent transition-colors text-sm uppercase tracking-widest">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-brand-text/10 text-xs text-brand-text/40">
          <p>
            &copy; {new Date().getFullYear()} Éditor Publishing House. All
            rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-accent transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-brand-accent transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-brand-accent transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
