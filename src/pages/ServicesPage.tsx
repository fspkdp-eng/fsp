import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Journey } from "../components/Journey";
import { FAQ } from "../components/FAQ";
import { 
  BookHeart, 
  PenTool, 
  Barcode, 
  Rocket, 
  TrendingUp, 
  Globe, 
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export function ServicesPage() {
  return (
    <div className="pt-24 min-h-screen bg-[#F8F6F2]">
      {/* 1. Header Section */}
      <section className="relative py-28 px-6 text-center overflow-hidden bg-brand-navy">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1221] via-brand-navy to-[#1a2b4c] opacity-90 animate-gradient"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/10 blur-[100px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent/10 blur-[100px] rounded-full pointer-events-none -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-medium text-white mb-6">
              Our <span className="font-script text-brand-accent font-normal text-6xl md:text-[6rem]">Services</span>
            </h1>
            <p className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto leading-relaxed">
              A fully integrated, editorial-first approach to publishing. From manuscript refinement to global marketplace dominance, we elevate your book at every milestone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Service Blocks (Card Grid) */}
      <section className="py-24 px-6 relative z-20 -mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 group border border-black/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-bl-full transform origin-top-right group-hover:scale-150 transition-transform duration-700"></div>
              <div className="w-14 h-14 bg-brand-beige rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-accent transition-colors duration-500">
                <PenTool className="w-6 h-6 text-brand-navy group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-brand-navy mb-4">Book Formatting</h3>
              <p className="text-brand-text/70 font-light leading-relaxed mb-8">
                Meticulous interior design for print and digital formats, ensuring a beautiful, distraction-free reading experience that meets all major retailer standards.
              </p>
              <Link to="/submit-manuscript" className="inline-flex items-center text-brand-accent font-bold text-sm tracking-widest uppercase hover:text-brand-navy transition-colors">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 group border border-black/5 relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-bl-full transform origin-top-right group-hover:scale-150 transition-transform duration-700"></div>
              <div className="w-14 h-14 bg-brand-beige rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-accent transition-colors duration-500">
                <BookHeart className="w-6 h-6 text-brand-navy group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-brand-navy mb-4">Cover Design</h3>
              <p className="text-brand-text/70 font-light leading-relaxed mb-8">
                Award-winning artists construct bespoke covers tailored to your genre, optimizing for thumbnail visibility and physical bookshelf authority.
              </p>
              <Link to="/submit-manuscript" className="inline-flex items-center text-brand-accent font-bold text-sm tracking-widest uppercase hover:text-brand-navy transition-colors">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 group border border-black/5 relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-bl-full transform origin-top-right group-hover:scale-150 transition-transform duration-700"></div>
              <div className="w-14 h-14 bg-brand-beige rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-accent transition-colors duration-500">
                <Barcode className="w-6 h-6 text-brand-navy group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-brand-navy mb-4">ISBN & Barcodes</h3>
              <p className="text-brand-text/70 font-light leading-relaxed mb-8">
                Establish professional identity. We handle all technical metadata, copyright pages, and barcodes to make your book fully retail-ready.
              </p>
              <Link to="/submit-manuscript" className="inline-flex items-center text-brand-accent font-bold text-sm tracking-widest uppercase hover:text-brand-navy transition-colors">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

            {/* Card 4 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 group border border-black/5 relative overflow-hidden lg:ml-[16.666%] lg:col-span-1"
            >
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-bl-full transform origin-top-right group-hover:scale-150 transition-transform duration-700"></div>
              <div className="w-14 h-14 bg-brand-beige rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-accent transition-colors duration-500">
                <Rocket className="w-6 h-6 text-brand-navy group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-brand-navy mb-4">Marketing Promotion</h3>
              <p className="text-brand-text/70 font-light leading-relaxed mb-8">
                Strategic release campaigns, targeted social media advertising, and PR outreach to place your title directly in front of avid readers.
              </p>
              <Link to="/submit-manuscript" className="inline-flex items-center text-brand-accent font-bold text-sm tracking-widest uppercase hover:text-brand-navy transition-colors">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

            {/* Card 5 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 group border border-black/5 relative overflow-hidden lg:mr-[16.666%] lg:col-span-1"
            >
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-bl-full transform origin-top-right group-hover:scale-150 transition-transform duration-700"></div>
              <div className="w-14 h-14 bg-brand-beige rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-accent transition-colors duration-500">
                <Globe className="w-6 h-6 text-brand-navy group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-brand-navy mb-4">Global Distribution</h3>
              <p className="text-brand-text/70 font-light leading-relaxed mb-8">
                Expanded reach. We distribute your physical and digital copies to thousands of major libraries, bookstores, and online retailers worldwide.
              </p>
              <Link to="/submit-manuscript" className="inline-flex items-center text-brand-accent font-bold text-sm tracking-widest uppercase hover:text-brand-navy transition-colors">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. Premium Features Highlight */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row bg-white relative">
          {/* Subtle background shape inside the section */}
          <div className="absolute -top-64 -right-64 w-[500px] h-[500px] bg-brand-beige rounded-full opacity-50 blur-[80px]"></div>
          
          <div className="w-full md:w-5/12 bg-brand-navy p-12 md:p-16 text-white relative z-10 flex flex-col justify-center">
            <TrendingUp className="w-12 h-12 text-brand-accent mb-8" />
            <h2 className="text-4xl font-serif mb-6 leading-tight">Amazon SEO <br/> Optimization</h2>
            <p className="text-white/80 font-light leading-relaxed mb-8">
              Dominate the world's largest bookstore. We engineer your book's metadata, keywords, and category indexing to ensure maximum organic discovery.
            </p>
            <Link to="/submit-manuscript" className="inline-block bg-brand-accent text-brand-navy px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors shadow-lg w-fit">
              Optimize My Book
            </Link>
          </div>
          
          <div className="w-full md:w-7/12 p-12 md:p-16 relative z-10">
            <h3 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-8 border-b border-black/5 pb-4">The Optimization Checklist</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
              {[
                "Targeted Keyword Research",
                "Competitor Sales Analysis",
                "Category & Niche Indexing",
                "A+ Content Design",
                "Title & Subtitle Structuring",
                "Backend Search Terms",
                "Product Description Styling",
                "Conversion Rate Tracking"
              ].map((feature, i) => (
                <div key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent mr-3 shrink-0 mt-0.5" />
                  <span className="text-brand-navy font-medium text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Journey Section  */}
      <Journey />

      {/* 5. Why Choose PS Publishing */}
      <section className="py-24 px-6 bg-[#F8F6F2] relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-brand-navy mb-6"
            >
              Why Choose <span className="font-script text-brand-accent font-normal text-5xl md:text-6xl">PS Publishing</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Professional Formatting",
                desc: "Flawless interior layouts for print and digital formats, ensuring a premium reading experience.",
                icon: "✨"
              },
              {
                title: "Global Distribution",
                desc: "Reach readers worldwide through Amazon, independent bookstores, and digital retailers.",
                icon: "🌍"
              },
              {
                title: "ISBN & Barcodes",
                desc: "Official registration and technical metadata handling required for global retail shelves.",
                icon: "🏷️"
              },
              {
                title: "100% Royalties",
                desc: "You retain all creative rights and keep 100% of the net royalties you earn.",
                icon: "💰"
              },
              {
                title: "Dedicated Manager",
                desc: "A personal publishing expert guiding you from manuscript submission to launch day.",
                icon: "🤝"
              },
              {
                title: "Amazon SEO Experts",
                desc: "Strategic keyword and category optimization to dominate the world's largest bookstore.",
                icon: "📈"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-brand-navy rounded-2xl p-8 border border-white/10 shadow-lg hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(212,162,76,0.3)] hover:border-brand-accent/50 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-[40px] group-hover:bg-brand-accent/20 transition-all duration-500"></div>
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">{feature.icon}</div>
                <h3 className="text-xl font-serif text-white mb-3">{feature.title}</h3>
                <p className="text-brand-text/50 text-sm leading-relaxed font-light line-clamp-2">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <FAQ />

      {/* 7. CTA Section */}
      <section className="py-32 px-6 bg-[#0B1221] text-center relative overflow-hidden">
         {/* Animated premium background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-accent/10 via-brand-navy/50 to-[#0B1221]"></div>
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-brand-accent rounded-full animate-ping opacity-50"></div>
        <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-brand-accent rounded-full animate-ping opacity-50" style={{ animationDelay: '1s' }}></div>
        
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
              Ready to Share Your <br/><span className="text-brand-accent italic">Story?</span>
            </h2>
            <p className="text-white/70 text-lg md:text-xl font-light mb-12 max-w-xl mx-auto">
              Join hundreds of successful authors who trust PS Publishing to handle the heavy lifting.
            </p>
            <div className="flex justify-center">
              <Link
                to="/submit-manuscript"
                className="group relative inline-flex items-center justify-center bg-brand-accent text-brand-navy px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(212,162,76,0.3)] hover:shadow-[0_0_50px_rgba(212,162,76,0.5)] transition-all duration-500 overflow-hidden hover:-translate-y-1"
              >
                <div className="absolute inset-0 w-0 bg-white transition-all duration-500 ease-out group-hover:w-full"></div>
                <span className="relative z-10 flex items-center">
                  Submit Your Manuscript
                  <Rocket className="w-4 h-4 ml-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-500" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

