import { About } from "../components/About";
import { GlobalDistributionNetwork } from "../components/GlobalDistributionNetwork";

export function AboutPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-bg">
      <About />
      <GlobalDistributionNetwork />

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="aspect-square rounded-sm overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop"
              alt="The Publishing House Library"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl font-serif mb-6 text-brand-navy">
              Our Mission
            </h2>
            <div className="prose prose-lg font-light text-brand-text/80 mb-12">
              <p>
                To discover remarkable stories and present them to the world in
                their most beautiful, enduring form.
              </p>
              <p>
                We believe that a book is more than words on a page; it is a
                physical artifact of human imagination. Our team of editors,
                designers, and marketers works tirelessly to ensure that every
                title we publish is a testament to quality, artistry, and
                literary significance.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-serif font-medium text-brand-accent mb-2">
                  2010
                </div>
                <div className="text-sm font-bold uppercase tracking-widest text-brand-navy">
                  Established
                </div>
              </div>
              <div>
                <div className="text-3xl font-serif font-medium text-brand-accent mb-2">
                  12+
                </div>
                <div className="text-sm font-bold uppercase tracking-widest text-brand-navy">
                  Global Awards
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
