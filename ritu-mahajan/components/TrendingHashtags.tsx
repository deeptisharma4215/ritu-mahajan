'use client';
import { Hash } from 'lucide-react';

const trendingHashtags = [
  "#JaipurEscort", "#JaipurCallGirls", "#CallGirlsInJaipur", "#RituMahajan",
  "#PremiumEscortJaipur", "#VIPCallGirls", "#IndependentEscort", "#HotGirlsJaipur",
  "#JaipurEscortsService", "#LuxuryEscorts", "#HighClassGirls", "#JaipurNightLife",
  "#ModelEscortsJaipur", "#CollegeCallGirls", "#HousewifeEscorts", "#DiscreetService",
  "#JaipurGirls", "#EscortServiceJaipur", "#BestEscortJaipur", "#SafeEscorts"
];

export default function TrendingHashtags() {
  return (
    <section className="py-16 bg-slate-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 text-accent mb-3">
            <Hash size={28} />
            <h2 className="text-3xl font-bold heading-font">Ritu Mahajan is Trending on social Platform & Google Search Engine</h2>
          </div>
          <p className="text-slate-400">Most searched & popular keywords in Jaipur</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {trendingHashtags.map((tag, index) => (
            <a
              key={index}
              href={`#`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-slate-900 hover:bg-gradient-to-r hover:from-primary hover:to-accent border border-white/10 hover:border-accent px-5 py-3 rounded-2xl text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <Hash className="text-gold group-hover:text-white transition-colors" size={18} />
              <span className="text-slate-300 group-hover:text-white">{tag}</span>
            </a>
          ))}
        </div>

        <p className="text-center text-xs text-slate-500 mt-10">
          These are the most trending searches related to Jaipur Escort Services
        </p>
      </div>
    </section>
  );
}