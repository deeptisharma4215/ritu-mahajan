'use client';
import Link from 'next/link';
import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-xl">
            RM
          </div>
          <div>
            <h1 className="text-2xl font-bold heading-font">Ritu Mahajan</h1>
            <p className="text-xs text-pink-300 -mt-1">Premium Escort Jaipur</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-accent transition-colors">Home</Link>
          <Link href="/girls" className="hover:text-accent transition-colors">Our Girls</Link>
          
          <Link href="/rates" className="hover:text-accent transition-colors">Rates</Link>
          <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <a href="tel:+919876543210" className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-5 py-2.5 rounded-full text-sm font-medium transition-all">
            <Phone size={18} /> Call Now
          </a>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-white/10 py-6">
          <div className="flex flex-col gap-6 px-8 text-lg">
            <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/girls" onClick={() => setIsOpen(false)}>Our Girls</Link>
            
            <Link href="/rates" onClick={() => setIsOpen(false)}>Rates</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}