import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold heading-font text-center mb-4">Get In Touch</h1>
        <p className="text-center text-xl text-slate-400 mb-16">24×7 Instant Booking Available</p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Contact Details</h3>
              
              <div className="space-y-8">
                <a href="tel:+919876543210" className="flex items-center gap-5 hover:text-accent transition-colors">
                  <div className="w-14 h-14 bg-green-600/20 rounded-2xl flex items-center justify-center">
                    <Phone size={28} className="text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Call / WhatsApp</p>
                    <p className="text-3xl font-semibold">+91 98765XX210</p>
                  </div>
                </a>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center">
                    <Mail size={28} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Email Us</p>
                    <p className="text-2xl font-medium">info@ritumahajan.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-rose-600/20 rounded-2xl flex items-center justify-center">
                    <MapPin size={28} className="text-rose-500" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Service Area</p>
                    <p className="text-2xl font-medium">Jaipur, Rajasthan</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h4 className="font-semibold mb-4 flex items-center gap-3">
                <Clock /> Working Hours
              </h4>
              <p className="text-slate-300">Open 24 Hours • 7 Days a Week</p>
              <p className="text-sm text-slate-400 mt-2">Instant Response on Call & WhatsApp</p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="glass p-10 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-8">Quick Booking Request</h3>
            
            <form className="space-y-6">
              <input type="text" placeholder="Your Name" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4" />
              <input type="tel" placeholder="Your Phone Number" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4" />
              
              <select className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4">
                <option>Choose Girl / Package</option>
                <option>Priya Mahajan - ₹2999</option>
                <option>Alia - ₹4500</option>
                <option>Parmila Jha - ₹3000</option>
                <option>Custom Package</option>
              </select>

              <textarea placeholder="Message (Optional)" rows={4} className="w-full bg-slate-900 border border-white/10 rounded-3xl px-6 py-4"></textarea>

              <button type="button" className="btn-primary w-full py-6 text-xl rounded-2xl">
                Send Booking Request
              </button>
            </form>
            
            <p className="text-center text-xs text-slate-500 mt-6">
              We respect your privacy • Reply within 2 minutes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}