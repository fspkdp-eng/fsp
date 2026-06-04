import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = Array.from({ length: 32 }).map((_, i) => ({
  id: i,
  name:
    [
      "Sarah Mitchell",
      "David Chen",
      "Elena Rodriguez",
      "James Arthur",
      "Maya Patel",
      "Oliver Hughes",
      "Rachel Kim",
      "Samuel Barnes",
      "Sophia Rossi",
      "Thomas Wright",
      "Victoria Vance",
      "William Blake",
      "Zoe Turner",
      "Alexander Cole",
      "Benjamin Hayes",
      "Charlotte Lee",
      "Daniel Reed",
      "Emily Frost",
      "Fiona Gallagher",
      "Gabriel Stone",
      "Hannah Price",
      "Isaac Ward",
      "Jessica Lane",
      "Kevin Knox",
      "Lily Evans",
      "Matthew Brooks",
      "Natalie Fisher",
      "Owen Wells",
      "Penelope Gray",
      "Quinn Foster",
      "Ryan Cooper",
      "Samantha Fox",
    ][i] || `Author ${i}`,
  book:
    [
      "The Silent Path",
      "Echoes of Tomorrow",
      "Culinary Whispers",
      "The Executive Mind",
      "Starlight Dreams",
      "Shadows of London",
      "Beyond the Horizon",
      "The Last Empire",
      "Whispers in the Wind",
      "The Quantum Paradox",
      "A Dance with Destiny",
      "The Alchemist's Secret",
      "The Forgotten Kings",
      "The Midnight Hour",
      "The Lost City",
      "The Golden Compass",
      "The Iron Throne",
      "The Crystal Kingdom",
      "The Sacred Grove",
      "The Hidden World",
      "The Ancient Scroll",
      "The Magic Realm",
      "The Mystic Forest",
      "The Enchanted Castle",
      "The Dragon's Breath",
      "The Phoenix Fire",
      "The Unicorn's Horn",
      "The Mermaid's Song",
      "The Griffin's Flight",
      "The Pegasus' Wings",
      "The Centaur's Hoof",
      "The Chimera's Fire",
    ][i] || `Book Series ${i}`,
  photo: `https://i.pravatar.cc/150?img=${i + 1}`,
  review: [
    "PS Publishing transformed my manuscript into a professionally published book. The formatting, cover design, and publishing support exceeded every expectation.",
    "Their cover design team is phenomenal. They captured the exact mood of my sci-fi novel. It's truly a luxury publishing experience from start to finish.",
    "I was overwhelmed by the ISBN and distribution process. The team handled everything flawlessly, placing my cookbook in global markets effortlessly.",
    "Professional formatting makes all the difference. My business book looks identical to titles produced by traditional 'Big Five' publishers.",
    "The marketing strategy and Amazon KDP optimization they provided pushed my book to the top 100 in my category within the first week.",
    "Every detail was handled with precision and care. They respected my creative vision while providing industry-leading design and layout expertise.",
    "I've published five books, but working with PS Publishing was by far my best experience. The global distribution setup was seamless.",
    "An absolute joy to work with. The formatting team ensured my complex non-fiction book, complete with charts and tables, looked perfect on all devices.",
    "The 3D book mockups they provided for my marketing campaign were stunning. Highly recommend the Professional package for serious authors.",
    "If you want your book to stand out in a crowded market, their Elite package is the key. The PR and Amazon SEO services are unmatched.",
    "I am absolutely thrilled with the interior layout. The custom drop caps and chapter headers make my fantasy novel feel like a premium edition.",
    "They took care of the IngramSpark setup and made sure my title was available for library and bookstore ordering. A true full-service agency.",
    "The team was responsive, professional, and endlessly patient. My cover design went through three revisions, and they nailed it perfectly.",
    "Finally, a publishing partner that delivers on their promises. You keep your royalties and they deliver a masterpiece. Incredible value.",
    "Their worldwide distribution optimization means I am now selling copies in countries I never imagined reaching. Simply outstanding.",
    "The Elite Package's dedicated project manager, Emma, was a lifesaver. She guided me through every technical hurdle with KDP and ACX.",
    "I was nervous about the self-publishing stigma, but PS Publishing provided a product so exceptional that readers assume I'm traditionally published.",
    "From ISBN registration to barcode creation, they removed all the headaches. I was able to focus entirely on writing my next book.",
    "The typography selection for my historical fiction novel is breathtaking. They truly understand genre aesthetics and market expectations.",
    "A flawless experience. The hardcover case laminate design is a work of art. I literally cried when I held the first proof copy.",
    "Their marketing consultation shifted my entire perspective. I learned how to build an author brand, not just launch a single book.",
    "The reflowable EPUB file was perfectly optimized. It looks beautiful on Kindle, Apple Books, and even smaller e-reader devices.",
    "If you are on the fence, just do it. The investment pays off tenfold when you launch with a product that looks this luxurious.",
    "PS Publishing helped me launch a series. Their consistent branding across all three covers created a beautiful shelf presence.",
    "They understood exactly what I needed. The communication is clear, the deadlines are met, and the quality is simply unparalleled.",
    "I appreciate their transparency. No hidden fees, no royalty cuts. Just premium, high-end publishing services for authors who care.",
    "My manuscript had a lot of footnotes and difficult formatting requirements. They tackled it without breaking a sweat and it looks beautiful.",
    "The luxury fairy-tale vibe they gave my YA novel's cover has attracted so many readers. I owe my successful launch to their design team.",
    "The press release creation included in the Elite package got me featured on two major book blogs. Worth every penny for the exposure.",
    "They are masters of Amazon SEO. My keyword rankings skyrocketed after their team optimized my metadata and category selection.",
    "I loved the collaborative process. They listen to your ideas and elevate them into a commercial, market-ready final product.",
    "Best investment I've made in my writing career. I now refer all my fellow authors to PS Publishing. They are the gold standard.",
  ][i % 32],
}));

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const total = testimonials.length;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 2000);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handleDragEnd = (e: any, { offset }: any) => {
    const swipe = offset.x;
    if (swipe < -30) {
      setCurrentIndex((prev) => (prev + 1) % total);
    } else if (swipe > 30) {
      setCurrentIndex((prev) => (prev - 1 + total) % total);
    }
  };

  const getStyle = (diff: number) => {
    if (isMobile) {
      if (diff === 0) return { opacity: 1, scale: 1, x: "0%", zIndex: 10, filter: "blur(0px)" };
      if (diff === 1) return { opacity: 0.5, scale: 0.85, x: "105%", zIndex: 5, filter: "blur(2px)" };
      if (diff === -1) return { opacity: 0.5, scale: 0.85, x: "-105%", zIndex: 5, filter: "blur(2px)" };
      return { opacity: 0, scale: 0.7, x: diff > 0 ? "200%" : "-200%", zIndex: 1, filter: "blur(4px)" };
    }

    const abs = Math.abs(diff);

    if (abs === 0) {
      return { opacity: 1, scale: 1.05, x: "0%", zIndex: 10, filter: "blur(0px)" };
    }

    if (abs <= 4) {
      const direction = diff > 0 ? 1 : -1;
      const xOffsets = [0, 110, 210, 305, 390];
      const scales = [1, 0.85, 0.7, 0.55, 0.4];
      const opacities = [1, 0.7, 0.4, 0.15, 0.05];
      
      return {
        opacity: opacities[abs],
        scale: scales[abs],
        x: `${xOffsets[abs] * direction}%`,
        zIndex: 10 - abs,
        filter: `blur(${abs * 1.5}px)`,
      };
    }

    return {
      opacity: 0,
      scale: 0.3,
      x: diff > 0 ? "450%" : "-450%",
      zIndex: 0,
      filter: "blur(8px)",
    };
  };

  return (
    <section className="py-24 md:py-32 bg-[#F8F6F2] text-brand-text overflow-hidden select-none">
      <div className="w-full flex-col items-center justify-center relative">
        <div className="text-center mb-16">
           <h2 className="text-4xl md:text-5xl font-serif text-brand-navy">
             Author <span className="font-script text-brand-accent font-normal text-5xl md:text-6xl">Stories</span>
           </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative h-[360px] md:h-[350px] w-full flex items-center justify-center max-w-[100vw] mx-auto overflow-hidden">
          {testimonials.map((testimonial, index) => {
            let diff = (index - currentIndex + total) % total;
            if (diff > total / 2) diff -= total;

            // Re-render optimization
            if (Math.abs(diff) > (isMobile ? 2 : 5)) return null;

            const isCenter = diff === 0;

            return (
              <motion.div
                key={testimonial.id}
                initial={false}
                animate={getStyle(diff)}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={handleDragEnd}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="absolute top-1/2 -translate-y-1/2 h-full py-4 text-center w-[300px] md:w-[320px] cursor-grab active:cursor-grabbing"
                style={{ pointerEvents: isCenter ? "auto" : "none" }}
              >
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-black/5 shadow-[0_15px_40px_rgba(0,0,0,0.06)] h-full w-full flex flex-col justify-between hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-shadow duration-500">
                  <div>
                    <div className="flex justify-center gap-1 mb-4">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 md:w-5 md:h-5 text-[#D4A24C] fill-[#D4A24C]"
                        />
                      ))}
                    </div>
                    <p className="font-serif text-[14px] md:text-[15px] text-brand-navy leading-relaxed mb-4 font-medium line-clamp-4">
                      "{testimonial.review}"
                    </p>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden mb-3 shadow-sm border border-black/5">
                      <img
                        src={testimonial.photo}
                        alt={testimonial.name}
                        onDragStart={(e) => e.preventDefault()}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    </div>
                    <h4 className="font-bold tracking-widest uppercase text-[10px] md:text-xs text-brand-navy mb-1">
                      {testimonial.name}
                    </h4>
                    <p className="text-brand-text/60 italic text-[11px] md:text-xs">
                      Author of{" "}
                      <span className="font-serif text-brand-accent">
                        "{testimonial.book}"
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
