import Link from 'next/link';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-2xl">
                RM
              </div>
              <h2 className="text-3xl font-bold heading-font">Ritu Mahajan</h2>
            </div>
            <p className="text-slate-400 text-sm">
              Premium & Verified Escort Service in Jaipur
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <div className="flex flex-col gap-3 text-slate-400">
              <Link href="/girls" className="hover:text-accent transition-colors">Our Girls</Link>
              
              <Link href="/rates" className="hover:text-accent transition-colors">Rates & Packages</Link>
              <Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Contact Us</h3>
            <div className="space-y-3 text-slate-400">
              <a href="tel:+919876543210" className="flex items-center gap-3 hover:text-accent transition-colors">
                <Phone size={18} /> +91 987XXX3210
              </a>
              <a href="mailto:info@ritumahajan.com" className="flex items-center gap-3 hover:text-accent transition-colors">
                <Mail size={18} /> info@ritumahajan.com
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={18} />123 Street,
                        Jaipur, Rajasthan, India
              </div>
            </div>
          </div>

          {/* Social & Note */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">18+ DISCLAIMER</h3>
            <div className="space-y-3 text-slate-400">
                    <p><a href="https://www.ritumahajan.com/">Ritumahajan.com</a> is the fabulous escort call girls service provider agency well known for Independent call Girls in Jaipur. The services are only available for adults. So if you are minor then please don’t call us.</p>
            </div>
            <p className="text-xs text-slate-500 mt-8 leading-relaxed">
              18+ Only • Discreet & Safe Service<br />
              All models are 18+ and verified
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-slate-500">
          © 2026 Ritu Mahajan • Designed by Rosy • All Rights Reserved • Privacy Policy
        </div>
      </div>
    </footer>
  );
}