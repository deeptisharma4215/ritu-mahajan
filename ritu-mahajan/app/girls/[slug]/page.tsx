import { girls } from '@/data/girls';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, ArrowLeft } from 'lucide-react';

// Generate static paths for all girls
export async function generateStaticParams() {
  return girls.map((girl) => ({
    slug: girl.slug,
  }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function GirlProfile({ params }: Props) {
  const { slug } = await params;
  const girl = girls.find(g => g.slug === slug);

  if (!girl) {
    notFound();
  }

  return (
    <div className="pt-20 bg-slate-950 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link href="/girls" className="inline-flex items-center gap-2 text-slate-400 hover:text-accent mb-8">
          <ArrowLeft size={20} /> Back to All Girls
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="relative">
            <Image
              src={girl.image}
              alt={girl.name}
              width={700}
              height={900}
              className="w-full rounded-3xl object-cover shadow-2xl"
              priority
            />
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-6xl font-bold heading-font">{girl.name}</h1>
              <p className="text-2xl text-accent mt-2">
                {girl.age} Years • {girl.height} • {girl.category}
              </p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h3 className="text-xl font-semibold mb-4">About Me</h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                {girl.description}
              </p>
            </div>

            <a
              href="tel:+919876543210"
              className="btn-primary w-full py-6 text-2xl flex items-center justify-center gap-4 rounded-2xl"
            >
              <Phone size={32} /> Call / WhatsApp Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}