'use client';
import { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Is Ritu Mahajan a genuine and safe escort service in Jaipur?",
    answer: "Yes. We are a verified and trusted premium escort agency in Jaipur. All girls are personally screened, and we maintain complete confidentiality and safety for every client."
  },
  {
    question: "Do you provide real photos and genuine profiles?",
    answer: "Absolutely. All photographs are 100% real and recently updated. We never use fake or stolen images. What you see is exactly what you get."
  },
  {
    question: "What services are included in your packages?",
    answer: "Our packages include full girlfriend experience (GFE), kissing, cuddling, shower together, massage, and complete satisfaction. Specific services can be discussed at the time of booking."
  },
  {
    question: "Do you offer both In-call and Out-call services?",
    answer: "Yes. We provide both In-call (at our safe and luxurious location) and Out-call (hotel/home service) in Jaipur and nearby areas."
  },
  {
    question: "How can I book a girl? Is advance payment required?",
    answer: "You can book by calling or WhatsApp. No advance payment is required. Payment is done directly to the girl at the time of meeting after you are fully satisfied."
  },
  {
    question: "Are all girls above 18 years and verified?",
    answer: "Yes. All our escorts are above 18 years old, verified, and professionally trained. We strictly follow all legal guidelines."
  },
  {
    question: "Is complete privacy and discretion guaranteed?",
    answer: "100% Privacy is our top priority. We never share client details with anyone. All meetings are handled with complete professionalism and secrecy."
  },
  {
    question: "What is the cancellation policy?",
    answer: "You can cancel or reschedule anytime before the meeting. However, once the girl has arrived at the location, full charges apply."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="py-20 bg-slate-950" />;
  }

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-lg">Clear answers to all your questions</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass rounded-2xl overflow-hidden border border-white/10"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <h3 className="text-lg md:text-xl font-medium pr-6">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <Minus className="text-accent flex-shrink-0" size={24} />
                ) : (
                  <Plus className="text-accent flex-shrink-0" size={24} />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-8 text-slate-300 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}