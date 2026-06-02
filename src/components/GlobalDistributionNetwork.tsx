import { motion } from "motion/react";

const logos = [
  { name: "Amazon KDP", url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "IngramSpark", url: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Ingram_Micro_Logo.svg" },
  { name: "Draft2Digital", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Draft2Digital_Logo.svg/512px-Draft2Digital_Logo.svg.png" },
  { name: "Kobo Writing Life", url: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Kobo_Inc_logo.svg" },
  
  { name: "Apple Books", url: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { name: "Barnes & Noble Press", url: "https://upload.wikimedia.org/wikipedia/en/e/e0/Barnes_and_Noble_logo.svg" },
  { name: "Google Play Books", url: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Google_Play_Books_icon_%282022%29.svg" },
  { name: "Smashwords", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Smashwords-logo.png/500px-Smashwords-logo.png" },
  
  { name: "Audible", url: "https://upload.wikimedia.org/wikipedia/commons/4/45/Audible_logo.svg" },
  { name: "ACX", url: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Amazon_ACX_Logo.png" },
  { name: "Hoopla", url: "https://upload.wikimedia.org/wikipedia/commons/8/86/Hoopla_logo.png" },
  { name: "OverDrive", url: "https://upload.wikimedia.org/wikipedia/commons/3/36/OverDrive_Inc_Logo.svg" },
  
  { name: "Baker & Taylor", url: "https://upload.wikimedia.org/wikipedia/en/6/6f/Baker_and_Taylor.png" },
  { name: "Gardners", url: "https://www.gardners.com/images/gardners-logo.png" },
  { name: "Goodreads", url: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Goodreads_logo.svg" },
  { name: "BookBaby", url: "https://www.bookbaby.com/Content/Images/logo.png" }
];

export function GlobalDistributionNetwork() {
  return (
    <section className="py-32 bg-[#0A101D] text-brand-bg relative overflow-hidden" id="distribution">
      {/* Background Enhancements */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-screen">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop"
          alt="Globe Network"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Radial Gradient Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none"></div>

      {/* Animated Connection Lines (Abstract) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mb-20"
        >
          <div className="text-brand-accent text-sm font-bold uppercase tracking-widest mb-4">
            Trusted Partners
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-medium text-white mb-6">
            Global Distribution Network
          </h2>
          <p className="text-brand-bg/80 text-lg md:text-xl font-light leading-relaxed">
            Your book reaches readers everywhere. We distribute to thousands of
            bookstores, online retailers, libraries, and audiobook marketplaces
            across the globe.
          </p>
        </motion.div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full max-w-6xl mx-auto mb-24">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group relative flex items-center justify-center p-8 h-32 rounded-2xl bg-brand-navy/60 border border-brand-accent/20 backdrop-blur-md shadow-lg transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2 hover:border-brand-accent/60 hover:shadow-[0_15px_30px_rgba(212,175,55,0.15)] overflow-hidden"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <img
                src={logo.url}
                alt={`${logo.name} logo`}
                title={logo.name}
                className="max-w-full max-h-full object-contain relative z-10 transition-all duration-500 opacity-60 group-hover:opacity-100 filter brightness-0 invert group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!target.classList.contains('fallback')) {
                    target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'%3E%3C/path%3E%3C/svg%3E";
                    target.classList.add('fallback');
                    target.classList.remove('brightness-0', 'invert');
                    target.classList.add('w-8', 'h-8');
                  }
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Premium Stats Row */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
        >
            {[
               { icon: "🌎", title: "190+ Countries Reached", desc: "Global availability across physical and digital storefronts." },
               { icon: "🏪", title: "40,000+ Channels", desc: "Independent bookstores, libraries, and major retail networks." },
               { icon: "📚", title: "Print & Digital", desc: "Simultaneous print and digital global release formats." },
               { icon: "🎧", title: "Global Audiobook", desc: "Top marketplaces including Audible, Apple Books, and Spotify." }
            ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:border-brand-accent/30 transition-colors">
                    <div className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all">{stat.icon}</div>
                    <h4 className="font-serif text-lg text-white mb-2">{stat.title}</h4>
                    <p className="font-light text-sm text-brand-bg/60 text-center">{stat.desc}</p>
                </div>
            ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20"
        >
          <a
            href="/submit-manuscript"
            className="inline-block bg-brand-accent text-brand-navy px-12 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-brand-navy transition-colors shadow-2xl"
          >
            Submit Your Manuscript
          </a>
        </motion.div>
      </div>
    </section>
  );
}
