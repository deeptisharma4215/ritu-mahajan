import { Crown, Star, Sparkles } from 'lucide-react';

const categories = [
  {
    category: "Premium Models",
    tag: "Most Popular",
    price: "₹3,500",
    duration: "2 Hours",
    features: ["Real Fashion Models", "Perfect Figure", "GFE + Kissing", "Luxury Experience"],
    icon: Crown,
    color: "from-yellow-400 to-amber-500"
  },
  {
    category: "VIP Escorts",
    tag: "Luxury",
    price: "₹4,500",
    duration: "2 Hours",
    features: ["High-Class Girls", "Educated & Sophisticated", "Unlimited Shots", "Outcall/Hotel Service"],
    icon: Star,
    color: "from-accent to-pink-500"
  },
  {
    category: "College Girls",
    tag: "Young & Fresh",
    price: "₹2,999",
    duration: "1.5 Hours",
    features: ["Young & Energetic", "Playful Nature", "Shower Together", "Best for Short Fun"],
    icon: Sparkles,
    color: "from-purple-400 to-violet-500"
  },
  {
    category: "Housewives",
    tag: "Experienced",
    price: "₹3,000",
    duration: "2 Hours",
    features: ["Curvy & Mature", "Very Cooperative", "Deep Satisfaction", "Complete Relaxation"],
    icon: Crown,
    color: "from-rose-400 to-pink-600"
  }
];

export default function PricingTable() {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">
            Our Premium Categories
          </h2>
          <p className="text-slate-400 text-xl">Choose according to your desire & budget</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((item, index) => (
            <div
              key={index}
              className="glass rounded-3xl p-8 hover:scale-105 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Popular Badge */}
              {item.tag === "Most Popular" && (
                <div className="absolute -top-3 right-6 bg-gradient-to-r from-gold to-yellow-400 text-black text-xs font-bold px-6 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${item.color} mb-6`}>
                <item.icon className="text-white" size={32} />
              </div>

              <h3 className="text-2xl font-bold mb-1">{item.category}</h3>
              <p className="text-accent text-5xl font-bold mb-1">{item.price}</p>
              <p className="text-slate-400 mb-8">{item.duration}</p>

              <ul className="space-y-4 mb-10">
                {item.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <span className="text-green-400 mt-1">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="tel:+919876543210"
                className="btn-primary w-full py-4 text-center rounded-2xl font-semibold text-lg block group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-pink-500 transition-all"
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 text-sm text-slate-400">
          ✅ Cash Payment Available • ✅ All Categories Available 24×7 • ✅ Custom Packages Also Available
        </div>
      </div>
    </section>
  );
}