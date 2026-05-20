'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const galleryGirls = [
  { name: "Aarohi Patel", age: 23, category: "Fashion Model", image: "/images/girls/aarohi-call-girl.jpg"},
  { name: "Disha Kapoor", age: 24, category: "Air Hostess", image: "/images/girls/disha-call-girl.jpg"},
  { name: "Kiara Malhotra", age: 22, category: "College Beauty", image: "/images/girls/kiara-call-girl.jpg"},
  { name: "Saanvi Sharma", age: 25, category: "Punjabi Princess", image: "/images/girls/saanvi-call-girl.jpg"},
  { name: "Myra Singh", age: 26, category: "Curvy Diva", image: "/images/girls/myra-call-girl.jpg"},
  { name: "Zoya Khan", age: 21, category: "Muslim Beauty", image: "/images/girls/zoya-call-girl.jpg"},
  { name: "Anika Verma", age: 27, category: "Mature & Hot", image: "/images/girls/anika-call-girl.jpg"},
  { name: "Lavina Reddy", age: 24, category: "South Indian", image: "/images/girls/lavina-call-girl.jpg"},
  { name: "Ishita Gupta", age: 23, category: "Petite Beauty", image: "/images/girls/ishita-call-girl.jpg"},
  { name: "Rhea Jain", age: 28, category: "VIP Escort", image: "/images/girls/rhea-call-girl.jpg"},
  { name: "Pari Malhotra", age: 22, category: "Cute & Naughty", image: "/images/girls/pari-call-girl.jpg"},
  { name: "Suhana Kaur", age: 25, category: "Sikh Beauty", image: "/images/girls/suhana-call-girl.jpg"},
  { name: "Nandini Sharma", age: 24, category: "Housewife", image: "/images/girls/nandini-call-girl.jpg"},
  { name: "Avni Kapoor", age: 26, category: "Luxury Companion", image: "/images/girls/avni-call-girl.jpg"},
  { name: "Tara Mehra", age: 23, category: "Wild & Passionate", image: "/images/girls/tara-call-girl.jpg"},
  { name: "Mira Soni", age: 27, category: "Experienced", image: "/images/girls/mira-call-girl.jpg"},
  { name: "Sakshi Rajput", age: 21, category: "Young & Fresh", image: "/images/girls/sakshi-call-girl.jpg"},
  { name: "Riddhi Bansal", age: 24, category: "Bold & Beautiful", image: "/images/girls/riddhi-call-girl.jpg"},
  { name: "Prisha Arora", age: 25, category: "Sensual Goddess", image: "/images/girls/prisha-call-girl.jpg"},
  { name: "Alia Khan", age: 23, category: "Hot & Curvy", image: "/images/girls/alia-call-girl.jpg"},
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Hydration Error Fix
  if (!isMounted) {
    return <div className="h-[600px] bg-black" />;
  }

  const visibleSlides = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (galleryGirls.length - visibleSlides + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + (galleryGirls.length - visibleSlides + 1)) % (galleryGirls.length - visibleSlides + 1));
  };

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">
            Browse Charming Jaipur Call Girls – Select from Our Exclusive Profiles
          </h2>
          <p className="text-slate-400 text-lg">Meet Premium & Beautiful Girls of Jaipur</p>
        </div>

        <div className="relative">
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/70 hover:bg-black p-4 rounded-full text-white transition-all"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/70 hover:bg-black p-4 rounded-full text-white transition-all"
          >
            <ChevronRight size={28} />
          </button>

          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleSlides)}%)` }}
            >
              {galleryGirls.map((girl, index) => (
                <div key={index} className="min-w-full md:min-w-1/3 px-3">
                  <div className="relative group rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                      src={girl.image}
                      alt={`${girl.name} - Jaipur Escort`}
                      width={600}
                      height={800}
                      className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-6">
                      <h3 className="text-2xl font-bold text-white">{girl.name}</h3>
                      <p className="text-accent text-lg">
                        {girl.age} Years • {girl.category}
                      </p>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all bg-black/60">
                      <a
                        href="/girls"
                        className="btn-primary px-8 py-3 rounded-full text-sm font-semibold"
                      >
                        View Full Profile
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {Array.from({ length: galleryGirls.length - visibleSlides + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-3 h-3 rounded-full transition-all ${currentIndex === i ? 'bg-accent scale-125' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}