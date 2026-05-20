'use client';
import Link from 'next/link';
import Image from 'next/image';
import { girls } from '@/data/girls';
import { Phone } from 'lucide-react';

export default function GirlsPage() {
  return (
    <>
      <div className="pt-20 pb-12 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold heading-font text-center mb-4">Our Premium Girls</h1>
          <p className="text-center text-xl text-slate-400 max-w-2xl mx-auto">
            Handpicked & Verified High-Class Escorts in Jaipur
          </p>
        </div>
      </div>

      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {girls.map((girl) => (
              <div key={girl.id} className="bg-slate-900 rounded-3xl overflow-hidden card-hover group">
                <div className="relative">
                  <Image 
                    src={girl.image} 
                    alt={girl.name}
                    width={600}
                    height={700}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-black/70 px-3 py-1 rounded-full text-gold text-sm">
                    ₹{girl.price}/shot
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-3xl font-semibold">{girl.name}</h3>
                      <p className="text-slate-400">{girl.age} • {girl.height} • {girl.category}</p>
                    </div>
                  </div>

                  <p className="text-slate-300 line-clamp-3 mb-6">{girl.description}</p>

                  <div className="flex gap-3">
                    <Link 
                      href={`/girls/${girl.slug}`}
                      className="flex-1 btn-primary text-center py-4 rounded-2xl font-semibold"
                    >
                      View Profile
                    </Link>
                    <a 
                      href="tel:+919876543210"
                      className="flex-1 border border-white/30 hover:border-accent text-center py-4 rounded-2xl font-semibold transition-all"
                    >
                      <Phone className="inline mr-2" size={20} /> Call Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}