import { girls } from '@/data/girls';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, ArrowLeft } from 'lucide-react';
import Script from 'next/script';

interface Props {
  params: Promise<{ slug: string }>;   // ← Updated
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;       // ← Await kiya
  const girl = girls.find(g => g.slug === slug);
  
  if (!girl) return {};

  return {
    title: `${girl.name} - Premium Jaipur Escort | Ritu Mahajan`,
    description: `${girl.description} Book ${girl.name} in Jaipur. ${girl.age} years, ${girl.height}, Starting @ ₹${girl.price}`,
    openGraph: {
      images: [{ url: girl.image }],
    },
  };
}

export default async function GirlProfile({ params }: Props) {   // ← async function
  const { slug } = await params;       // ← Important: Await kiya
  const girl = girls.find(g => g.slug === slug);

  if (!girl) {
    notFound();
  }

  // JSON-LD Schema
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": girl.name,
    "image": girl.image,
    "description": girl.description,
    "gender": "Female",
    "age": girl.age,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Jaipur",
      "addressRegion": "Rajasthan"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": girl.price,
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <>
      <Script
        id="schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="pt-20 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <Link href="/girls" className="inline-flex items-center gap-2 text-slate-400 hover:text-accent mb-8">
            <ArrowLeft size={20} /> Back to All Girls
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Side */}
            <div className="relative">
              <div className="sticky top-24">
                <Image
                  src={girl.image}
                  alt={girl.name}
                  width={700}
                  height={900}
                  className="w-full rounded-3xl object-cover shadow-2xl"
                  priority
                />
                <div className="absolute top-6 right-6 bg-black/80 px-5 py-2 rounded-full text-gold font-semibold">
                  ₹{girl.price} / Shot
                </div>
              </div>
            </div>

            {/* Details Side */}
            <div className="space-y-8">
              <div>
                <h1 className="text-6xl font-bold heading-font">{girl.name}</h1>
                <p className="text-2xl text-accent mt-2">
                  {girl.age} • {girl.height} • {girl.category}
                </p>
              </div>

              <div className="glass p-8 rounded-3xl">
                <h3 className="text-xl font-semibold mb-4">About Me</h3>
                <p className="text-slate-300 leading-relaxed text-lg">
                  {girl.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="glass p-6 rounded-2xl">
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="text-2xl font-medium">{girl.location}</p>
                </div>
                <div className="glass p-6 rounded-2xl">
                  <p className="text-sm text-slate-400">Service</p>
                  <p className="text-2xl font-medium">Outcall / Incall</p>
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="tel:+919876543210"
                  className="btn-primary w-full py-6 text-2xl flex items-center justify-center gap-4 rounded-2xl"
                >
                  <Phone size={32} /> Call / WhatsApp Now
                </a>
                <p className="text-center text-xs text-slate-500 mt-4">
                  100% Confidential • Instant Response
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}