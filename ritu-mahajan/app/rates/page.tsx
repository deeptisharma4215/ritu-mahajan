import { Phone } from 'lucide-react';

export default function RatesPage() {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-5xl font-bold heading-font text-center mb-4">Our Rates & Packages</h1>
        <p className="text-center text-xl text-slate-400 mb-16">Premium Service • Best Price in Jaipur</p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Short Time */}
          <div className="glass rounded-3xl p-8 text-center card-hover">
            <h3 className="text-2xl font-semibold mb-2">Short Session</h3>
            <p className="text-6xl font-bold text-accent mb-1">₹2,999</p>
            <p className="text-slate-400">1 Hour</p>
            <ul className="my-8 space-y-3 text-left">
              <li>✅ In-Call / Out-Call</li>
              <li>✅ Full Service</li>
              <li>✅ Kiss & Cuddle</li>
            </ul>
            <a href="tel:+919876543210" className="btn-primary block py-4 rounded-2xl">Book Now</a>
          </div>

          {/* Regular */}
          <div className="glass rounded-3xl p-8 text-center card-hover border-2 border-accent relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-6 py-1 rounded-full text-sm font-bold">MOST POPULAR</div>
            <h3 className="text-2xl font-semibold mb-2">Regular Session</h3>
            <p className="text-6xl font-bold text-accent mb-1">₹4,500</p>
            <p className="text-slate-400">2 Hours</p>
            <ul className="my-8 space-y-3 text-left">
              <li>✅ Full Body Massage</li>
              <li>✅ Girlfriend Experience</li>
              <li>✅ Unlimited Shots</li>
              <li>✅ Shower Together</li>
            </ul>
            <a href="tel:+919876543210" className="btn-primary block py-4 rounded-2xl">Book Now</a>
          </div>

          {/* Overnight */}
          <div className="glass rounded-3xl p-8 text-center card-hover">
            <h3 className="text-2xl font-semibold mb-2">Overnight</h3>
            <p className="text-6xl font-bold text-accent mb-1">₹12,000</p>
            <p className="text-slate-400">Whole Night</p>
            <ul className="my-8 space-y-3 text-left">
              <li>✅ Dinner Date</li>
              <li>✅ Full Night Fun</li>
              <li>✅ Morning Service</li>
              <li>✅ No Rush</li>
            </ul>
            <a href="tel:+919876543210" className="btn-primary block py-4 rounded-2xl">Book Now</a>
          </div>
        </div>

        <div className="text-center mt-12 text-slate-400">
          <p className="text-lg">Cash Payment Accepted • 100% Safe & Confidential</p>
          <a href="tel:+919876543210" className="inline-flex items-center gap-3 mt-8 text-2xl font-semibold text-accent">
            <Phone /> Call for Custom Packages
          </a>
        </div>
      </div>
    </div>
  );
}