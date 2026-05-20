'use client';   // ← Sabse upar rakha hai (Important)

import Link from 'next/link';
import { Phone, Award, Shield, Clock, Star, Users } from 'lucide-react';

import Image from 'next/image';           // ← Yeh line must hai
import { girls } from '@/data/girls';
import TrendingHashtags from '@/components/TrendingHashtags';

import FAQ from '@/components/FAQ';
import Gallery from '@/components/Gallery';
import PricingTable from '@/components/PricingTable';

export default function Home() {
  return (
    <>
      {/* ==================== HERO SECTION ==================== */}
      <section className="min-h-screen pt-20 bg-gradient-to-br from-slate-950 via-slate-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(at_center,#9F123920_0%,transparent_70%)]"></div>

        <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Content - Visible on all devices */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm">
                <span className="text-green-400">●</span> 100% Verified Models
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold heading-font leading-tight">
                Premium Jaipur <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-accent">Escort Service by Ritu Mahajan</span>
              </h1>

              <p className="text-xl text-slate-300 max-w-lg">
                100% Verified Escorts Profiles, Genuine Escort Service, and Transparent Affordable Call Girl Rate for Premium Incall & Outcall Sexual Experiences.
              </p>

              
            </div>

            {/* Right Side Image - Ab Mobile pe bhi dikhega */}
            <div className="relative mt-10 lg:mt-0">
              <div className="relative bg-slate-800 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="/images/girls/ritumahajan-jaipur-escort.jpg"
                  alt="Premium Jaipur Escort Ritu Mahajan"
                  className="w-full h-auto md:h-[520px] object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <p className="text-gold text-sm font-medium">Starting from ₹2,999 only</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================== SECTION 1 - H2 ==================== */}
      <section className="py-16 bg-gradient-to-br from-slate-950 to-black text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold heading-font leading-tight mb-6">
            No. 1 High-Profile Jaipur Call Girls Give Pleasure and <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-pink-400">
              Gratification
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-slate-300 max-w-5xl mx-auto leading-relaxed">
            We provide 100% safe and reliable High Profile Jaipur Call Girl at a very reasonable price. In our industry, you have different roles. In this section, you can select a lady to provide top-profile girls as they all do their job well. You can get a high level of sensual pleasure in the company of these lassies.
          </p>
          <p className="text-xl md:text-2xl text-slate-300 max-w-5xl mx-auto leading-relaxed">
            So, if you want to take advantage of our resources, use our website to book <a href="https://www.ritumahajan.com/">Jaipur call girls</a>. When choosing a call girl, choose the one that suits or matches your needs. We assure you that our ladies provide you with the most exciting and sexy Russian Girls. With their kindness, all your needs will be met.</p>
          <p className="text-xl md:text-2xl text-slate-300 max-w-5xl mx-auto leading-relaxed">
            When you book High Profile Jaipur Call Girls for the night, don't hesitate to ask her to add romance to your evening. Our young ladies are very passionate about their work and will give you a time full of Curvy Body experience. Then choose your dating partner via our Top-Class Call Girls in Jaipur.So,to fulfill this desire,book unique call girls online only through us.</p>
        </div>
      </section>
      {/* ==================== OUR GIRLS SECTION (All 20 Girls) ==================== */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold heading-font mb-4">Best Call Girls in Jaipur for Nightlife & Private Meetings</h2>
            <p className="text-slate-400 text-xl">Handpicked • Verified • High-Class Escorts in Jaipur</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {girls.map((girl) => (
              <div key={girl.id} className="bg-slate-900 rounded-3xl overflow-hidden card-hover group">
                <div className="relative">
                  < Image
                    src={girl.image}
                    alt={girl.name}
                    width={500}
                    height={600}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-black/80 px-4 py-1 rounded-full text-gold text-sm font-medium">
                    ₹{girl.price}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-1">{girl.name}</h3>
                  <p className="text-accent mb-3">
                    {girl.age} Years • {girl.height} • {girl.category}
                  </p>
                  <p className="text-slate-400 text-sm line-clamp-3 mb-6">
                    {girl.description}
                  </p>

                  <div className="flex gap-3">
                    <Link
                      href={`/girls/${girl.slug}`}
                      className="flex-1 btn-primary text-center py-3.5 rounded-2xl text-sm font-semibold"
                    >
                      View Profile
                    </Link>
                    <a
                      href="tel:+919876543210"
                      className="flex-1 border border-white/30 hover:border-accent text-center py-3.5 rounded-2xl text-sm font-semibold transition-all"
                    >
                      Call Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Trust Bar */}
      <div className="bg-gradient-to-r from-primary to-accent py-4 text-center text-sm font-medium">
        18+ Only • All Girls are Verified &amp; 100% Real Photos
      </div>
      {/* ==================== WHY CHOOSE US ==================== */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold heading-font text-center mb-12">Why Clients Choose Ritu Mahajan</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "100% Safe & Private", desc: "Complete discretion guaranteed" },
              { icon: Award, title: "Verified Profiles", desc: "Real photos & real girls" },
              { icon: Clock, title: "24×7 Availability", desc: "Anytime service in Jaipur" },
              { icon: Users, title: "Premium Experience", desc: "High-class & well-mannered" },
            ].map((item, i) => (
              <div key={i} className="glass p-8 rounded-2xl card-hover text-center">
                <item.icon className="mx-auto mb-4 text-accent" size={48} />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== H2, H3, H4 SECTION ==================== */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-5xl font-bold heading-font mb-4">Try Jaipur Call Girls WhatsApp Number for Dating, Girlfriend Fucking and Friendship</h2>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">We have data that contains the number and group of beautiful girls. This data is provided entirely free of charge on our website. With this data, you can talk to any girl on WhatsApp. So, if you are seeking for Jaipur Call Girls WhatsApp Number list for friendship in 2025, then you don't need to search anywhere.</p>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">
            Are you looking for a girl for a date? Then you can find your date on WhatsApp or the call girl number we provide and experience a date with him, too. You should not delay calling or talking. You can call or send a WhatsApp message anytime. You can discuss anything with these girls, even on physical contact topics. We understand how it is perceived when two guys are in one room, one chatting with his girlfriend and the other not speaking and listening to the conversation. </p>

          <h3 className="text-5xl font-semibold text-accent mb-8">What to do to Hire Call Girls Jaipur?</h3>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Our Call Girls Jaipur is a reputable company. With this agency, you will get a variety of premium mare. In our office, you will find Asians, Indians, and Call Girl Russians using our facility. You will always get real chicks; we are highly confident in this.
          </p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            So, you will get reliable new girls from us. If you need, you can make friends and chat with them. Here are how to contact us to get our Russian call girl number.</p>

          <ul>
            <li>Firstly, you need to explore about the Call Girl Jaipur through any search engine. Then come to our Ritumahajan.com site.</li>
            <li>When you get a list on our website, will you get our girls' phone numbers? Then you can directly reach them. Even their Whatsapp numbers are available.</li>
            <li>Please let us know which photo girl you have chosen. We will provide you with the same girl without any difficulty based on your selection.</li>
            <li>Once you select the girl via our Ritumahajan.com site, you will have to inform us of the place where you need our services.</li>
            <li>Then you have to pay for the sex worker once you get the Pink Tits girl.</li>
          </ul>

          <h4 className="text-5xl font-medium text-gold mb-6">How Jaipur Independent Call Girls Are Real in All Over the World?</h4>

          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            There are several ways to call famous Jaipur Independent Call Girls, but plenty of them are not reliable. After looking at many possibilities in this field, I found that our agency is the most popular. We provide Jaipur Independent Call Girl in different locations in India as per customer needs. Ensure that customers are satisfied at the end of Party Girls time. You can plan your appointment with our pretty gal. We are ready to serve you 24/7 across India.
          </p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Don't settle your exciting desires. Select a Divorce Woman for Sex who is reputed and a perfect model. We will remove your limited maid video timing and exchange it for relief time. You will have the amusement of spending time with our charming girl. These spicy ladies will do anything to persuade someone to have Private Girls with their clients. Our Independent Call Girl in Jaipur is a fantastic, intelligent, fun-loving, and hot figure. Their stunning personality is rare.</p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            You will enjoy an uplifting and highly satisfying date. The moment of lovemaking and the physical intimation fun are open to all. You can play music or dance with multiple partners. Independent Call Girls in Jaipur are elegant and graceful, so they are not difficult to approach. We can arrange your date, and you will understand how we are class apart from other agencies. Our pleasing and talented girls are skilled at giving our customers amazing blowjobs, hand jobs, and much more.</p>
        </div>
      </section>
      {/* Gallery */}
      <Gallery />
      {/* ==================== H5 H6 SECTION ==================== */}
      <section className="py-16 bg-black border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h5 className="text-xl font-semibold text-accent tracking-widest mb-3">Sensual Jaipur Call Girls: Where Fantasy Becomes Real</h5>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Jaipur, often called the city of dreams, is always full of life. Behind its busy streets and tall landmarks lies a more private world meant for those seeking personal moments. The call girl services in Jaipur are highly popular, offering exciting experiences for both locals and travelers. Whether you are a local defective a special evening or a tourist curious to look at something new, Jaipur call girls are known for their gorgeousness, professionalism, and skill to complete desires with concern.</p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            The Jaipur Call Girls is one of the generally trusted name for call girl services in Jaipur. This agency is known for providing stunning and professional companions while keeping everything private and secure. These escorts are not just companions but experts at creating passion and unforgettable moments tailored to your wishes.</p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Our agency gives you the freedom to choose from elegant and classy companions or vibrant and fun personalities. With a reputation built on trust, privacy, and client satisfaction, it is considered one of the best choices for escort services in Jaipur. Lying on this website, we search the globe of Jaipur call girls, the variety of services presented, and why our society place out as the top choice for those looking for amazing truly special.
          </p>
          <h6 className="text-lg text-slate-400 mb-10">Bhabhi Call Girls in Jaipur at 2.5k at your Doorstep No Delivery Charges</h6>
          <p className="text-slate-300 max-w-5xl mx-auto leading-relaxed">
            Jaipur is a highly developed city that is now one of the largest cities in India. So, if you want Bhabhi Call Girls in Jaipur, you require us. People also use dating sites to meet and chat with amazing, mature young women. So, if you are thinking of Jaipur Bhabhi Call Girl through traditional methods, these</p>
          <p className="text-slate-300 max-w-5xl mx-auto leading-relaxed">
            Bhabhi's are highly experienced in providing physical satisfaction. They are mature enough to give you better Threesome amusement. These female escorts can handle multiple clients in one night and are skillful in pleasing everyone.</p>
          <p className="text-slate-300 max-w-5xl mx-auto leading-relaxed">
            Here you will get the best and most beautiful youngster. To fulfill their blonde needs, most of the people are looking for cute and Big Tits Jaipur Bhabhi Call Girls Service. So we have women like this; you also have professional ladies. Our prostitutes offer comfort, warmth, and attentive women, so try our perfect Bhabhi Call Girls in Jaipur. Door to boor help is being provided by us 24/7.</p>
          <p className="text-slate-300 max-w-5xl mx-auto leading-relaxed">
            Only with us can you get a 75% discount on your first Night Club Girls order and an accessible home delivery facility for full payment availability. We have approximately 2000 Jaipur Bhabhi Call Girls mobile numbers. With this number, you can pay the call girl directly. So if you would like to meet a special friend, use the correct phone number. So explore the city with cheap, 100% authentic, intimate girls.</p>
        </div>
      </section>
      {/* Pricing Table */}

      <PricingTable />
      {/* ==================== H2, H3, H4 SECTION ==================== */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">Book Jaipur Call Girls– confirmed, Private & secure</h2>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">Jaipur,the Pink town of Rajasthan,is famous for its luxurious palaces,wealthy culture,and lively neighborhoods like C-Scheme,Malviya Nagar,Vaishali Nagar,Raja Park,and Mansarovar.Every day,people visit Jaipur for company,vacations,or cultural experience.In this active daily life, moments of calm and friendship become main. Many people look for someone who can bring comfort, joy, and connection to their busy lives.Our Jaipur call girls offer a secret and deferential experience where you can relax and think truthfully respected.</p>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">
            If you are looking for a reliable and secure escort service in Jaipur, our agency ensures complete privacy and a memorable time. We supply attractive, smart, and secure call girls in Jaipur who know how to create the perfect feeling for entertainment. Whether you want a passive evening, a dinner date, or friendly party, our Jaipur escort service offers full comfort. You can choose from college call girls, housewife escorts, and high-profile companions, all committed to dignity, respect, and confidentiality.</p>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">
            Book Ritu Mahajan Jaipur Call Girls Service now and enjoy at your locality anyplace in the city with easy online payment option. Our support team is available 24x7 — just call or message us on WhatsApp to plan your booking anytime.
          </p>

          <h3 className="text-5xl font-semibold text-accent mb-6">Why Our Call Girls are Different from another Call Girl in Jaipur?</h3>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Welcome to Ritu Mahajan Call Girls Service; if you are here, you might want to like Jaipur Call Girls and adult entertainment. Call girls in Jaipur are the most beautiful and popular girls for their attractive looks and style.
          </p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Are you seeking a Jaipur call girl to work with you for the night or to accompany you on your trip, and then you have come to the correct door? Our Call Girls in Jaipur have been working in this agency for the last five years regularly. Our Team members know what clients want and use this knowledge. Our adult companion service provider will provide you with many sexual facilities. Book the nearest hotel, and our agent will find it for you. The types of hookers we offer are erotic and seductive massages, without condom blow-jobs, anal on demand, and lap dances.</p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            You only need to take your mobile phone and ring us, and our agents will direct you to your desired high-profile call girl. If you have any questions about our company, you can inquire online; we always focus on client satisfaction. Our young ladies also give VIP customers an excellent companion experience.
          </p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Life does not go the same for the entire time; sometimes, we become so happy, and sometimes, sadness comes frequently. It's expected to be isolated whenever you travel alone, and someone to speak to in these situations can change your outlook on life. You can hire Jaipur Call Girl Service to chat via video calls and messages. </p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Our Call Girl in Jaipur knows the entire city inside and out, whether you wish to visit the park, the cinema, or other places. Most of the first-time clients prefer to go to dinner with our kinky girls; some love to go directly to the hotel, and some like to get an erotic massage from our hookers.</p>
          <h4 className="text-5xl font-medium text-gold mb-4">How to Become an Expert in Various Sex Positions with Jaipur Call Girls Services?</h4>

          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            There are many moves you can perform with these girls. So, if you want to become an expert in this field, you should book our <a href="https://www.ritumahajan.com/">Jaipur call girls service</a>. Below, you will find some of the poses that you can experience with our genuine girls' BDSM services.
          </p>
          <ol>
            <li>Missionary Sex position: This is the perfect look for a sexy female. So, if you desire to have different types of intercourse, you have to do your best to please yourself, and with this, you can have quality time.</li>
            <li>On-Table Sex position: The on-table sex pose is highly seductive and enjoyable. With this, you can get the thrill of hard intimation.</li>
            <li>Horseback Sex Position: Horseback Sex Position is very similar to cowgirl pose. You can easily reach the G-spot with the help of it.</li>
            <li>Frog Sex Position: with this spot, you can enjoy deep love. You will be delighted to stab into the girl who gives you immense contentment to you and your companion.</li>
            <li>The Jackknife Sex Position: This allows for deeper penetration into the penis or vagina, and the recipient can set himself so that the partner's condom or dildo is directly touching his G-spot or P-spot. This stance has the same disadvantages as the classic missionary scene - the depth of the prick can be overwhelming for the receiver. For a few bodies, it can cause abdominal discomfort.</li>
          </ol>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            So, if you want to do all the sex postures with a genuine partner and wish to learn them first, try all these moves with our Jaipur Call Girls Services.</p>
        </div>
      </section>
      {/* Testimonials */}
      {/* ==================== TESTIMONIALS SECTION ==================== */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold heading-font text-center mb-4">What Our Clients Say</h2>
          <p className="text-center text-slate-400 mb-12">Real Experiences • Real Satisfaction</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rahul Sharma",
                location: "Jaipur",
                text: "Priya was absolutely amazing. Very professional, beautiful and discreet. Best experience I had in Jaipur.",
                rating: 5
              },
              {
                name: "Arjun Mehta",
                location: "Delhi",
                text: "Booked Ananya for 2 hours. She is stunning and very friendly. Will definitely visit again.",
                rating: 5
              },
              {
                name: "Vikram Singh",
                location: "Jaipur",
                text: "Service was top class. Ritu ji maintains very good girls. Highly recommended.",
                rating: 5
              }
            ].map((testimonial, i) => (
              <div key={i} className="glass p-8 rounded-2xl">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="text-gold" size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-6">“{testimonial.text}”</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-slate-900">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">What Makes Us High from Other Jaipur Call Girls Agency?</h2>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">JConsidering the requirements of Jaipur customers, we are the top-rated Jaipur Call Girls Agency. Our top-class school girls fulfill the sensual aid on demand. We give priority to our valuable users. Plenty of other criteria make us the best Jaipur Call Girl Agency.</p>
          <ol>
            <li>We give secure and full of satisfaction Call Girls Services in Jaipur at the given time.</li>
            <li>We have the most capable partner for you for One Night Stand pride, with different moves and poses.</li>
            <li>Our Jaipur Call Girl provides exotic massage. Also, after getting an A Level, you will find yourself good enough and we will never demand extra money.</li>
            <li>If you differentiate our payment method from other assistance providers, you will feel that the charges we are taking are more reasonable.</li>
            <li>The hotels and rooms we provide ourselves are safe and secure.</li>
            <li>We never take a step back from our responsibilities concerning safety.</li>
            <li>Hiring our Call Girls Service in Jaipur is straightforward and genuine.</li>
            <li>We also provide an easy way to charge the money via cash on delivery.</li>
            <li>24/7, we are open for Thai Girls' services.</li>
            <li>We also keep the whores from the different countries.</li></ol>


          <h3 className="text-5xl font-semibold text-accent mb-6">Why Russian Call Girls in Jaipur are More in Demand?</h3>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Jaipur is not only a place but also in many other cities; people are looking for these carnal girls. So first, let me explain why people are looking for Russian Call Girl in Jaipur. As we all know, the cutest Russian girls are matchless. Generally, men give examples of their figures and hot bodies. So the only reason to hire Russian Call Girls in Jaipur is because they are beautiful. They are very meek in everyday conversation, but as far as Women Seeking Men is concerned, they become wilder.
          </p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Most of the people prefer this type of partner for sexual entertainment. Most of the guys like oral Sex, but this type of act is not so easy. But if you get our Jaipur Russian Call Girls, then you can get a beautiful girl who will give you proper Role Play as well as give you Paid Sex content up to a great extent. These are some reasons why people look for call girls in Russia.</p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Moreover, you see differently when you book Jaipur Russian Call Girl through our agency; you can book them at very affordable prices. If you want good-looking Russian women to provide you with the most erotic moments but your budget is not enough, then you should contact us. We provide you with a hot Russian girl for Sex so that you can know the true meaning of horny moments.
          </p>

          <h4 className="text-5xl font-medium text-gold mb-4">Jaipur की हॉट लड़कियों के साथ सेक्स करें</h4>

          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            यदि आप मौज-मस्ती करना चाहते हैं लेकिन बहुत ज्यादा नहीं, तो Jaipur कॉल गर्ल्स आपकी मदद कर सकती हैं। खूबसूरत नई लड़कियाँ आपकी माँग पर विभिन्न प्रकार की सेक्स सेवाएँ प्रदान करती हैं। यदि वे आपके लिए कड़ी मेहनत करते हैं और आपको जो कहना है उसे ध्यान से सुनते हैं, तो आप बहुत अच्छे रिश्ते की उम्मीद कर सकते हैं।
          </p>

          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            यदि आपको किसी महिला एस्कॉर्ट से मिलना है जिसके साथ आप खुशी और सच्चा प्यार पा सकें, तो आप Jaipur कॉल गर्ल्स सर्विस द्वारा प्रदान की जाने वाली सेवाओं का लाभ उठा सकते हैं। यदि आप वास्तविक आनंद और खुशी की तलाश में हैं तो ये सेक्सी और हॉट वेश्याएं आपकी मदद कर सकती हैं।</p>
        </div>
      </section>
      {/* FAQ */}
      <FAQ />
      <section className="py-16 bg-slate-900">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">Get Discount from the Jaipur Cheap Call Girls Service</h2>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">If you are on a tight budget and need a low-cost but High-Quality Escort Girl in Jaipur, then you need not worry. We provide top-class escorts at reasonable prices. We will give first-time customers the best treatment within your budget. Yes, gentlemen, here is a golden opportunity to hire Cheap Call Girls in Jaipur at a considerable discount. New clients can benefit from these discounts.</p>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">
            Even the Russian girl's one-night charge is also available for customers. These Russian sex prices are very economical, and they will never burden your pocket. With this most trendy female, you can quench your Desi Girls with slight tits thirst up to a great level. Our sex girl price is for those users who are not able to spend much amount and want to have an extreme level of physical satisfaction.</p>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">
            To build trust and a long-term friendship with you, we offer top-quality escort girls at a low budget, and our busty girls plan unforgettable, alluring lesbian moments with shocking discounts. You won't find these affordable hooker prices anywhere else. Why do you need to wait? Opportunity is knocking on your door, so get it. Next time you need Low-Rate Call Girl in Jaipur, and then remember us.</p>
          <p className="text-slate-400 text-lg max-w-5xl mx-auto mb-2">
            We provide our customers with the juicy whore's price with the latest facilities at modest and economical prices. For more information, please visit our Jaipur Cheap Call Girls page. Ask about the number of our girls. We have call girls for all age groups and profiles. Our entire young lady is fresh, young, and mature. </p>


          <h3 className="text-5xl font-semibold text-accent mb-6">What are The Different Things That Make Us Unique from Other Agents?</h3>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            We base on sensual pleasures and introduce the wonderful girl of lovemaking. Most of the men will be very impressed with the baby skin of our Jaipur Call Girls. They are also knowledgeable; you can chat with them about any topic. Women are known to handle their clients in various ways. After giving some exotic messages, you will feel so relaxed. Our beautiful girls are customer's friendly and funny. Their beauty and charm make anyone crazy to them. They are well-known Indian girls with outstanding looks and a sense of humor. These combinations are unique and unforgettable.
          </p>
          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            Generally, Men are busy making money. They get less time for sexual pleasure. At that time, they are still trying to achieve their goals. Our Carnal females will do wonders the first time they meet you. Men often want to replace them because they are exhausted from always sleeping with their friends at home. The freshness of dating is beneficial for men. Therefore, learning new poses and moves from our female escort is excellent.</p>

          <h4 className="text-5xl font-medium text-gold mb-4">We Assure Jaipur Rajasthani Call Girls Excite You</h4>

          <p className="text-slate-300 leading-relaxed text-lg max-w-5xl mx-auto">
            If you need to hire a fantastic call girl who will provide you with unlimited and uninterrupted sensual leisure, then our agency will fulfill your desires. We will introduce you to Jaipur Rajasthani Call Girls, who will give you with outstanding Big Ass Girls for Sex. Do you want to experience happy moments with relaxation? Then hire Rajasthani <a href="https://www.ritumahajan.com/"> call girls in Jaipur</a> for pool parties, sexual activities and sleepovers. So, if you are looking to overcome your depression, then give a chance to yourself to come to us. Rajasthani Call Girl prepares various types of methods for our customers, so all these offers are the following:
          </p>
          <ol>
            <li>Nude Video Call Services</li>
            <li>Enjoyment with party girls and celebrity</li>
            <li>Girls for anal Sex</li>
            <li>Tantra Massages and Erotic Massages</li>
            <li>A level entertaining Striptease show with Rajasthani Call Girls</li>
            <li>Paid Sex is also available</li>
            <li>Big Tits call girls are also available.</li>
          </ol>
        </div>
      </section>
      <TrendingHashtags />
      {/* FINAL CTA */}
      <section className="py-16 bg-gradient-to-br from-primary via-pink-800 to-accent text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold heading-font mb-6">Ready for an Unforgettable Experience?</h2>
          <p className="text-2xl mb-10 text-slate-100">Call or WhatsApp Now for Instant Booking</p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="tel:+919876543210" className="btn-primary text-2xl px-12 py-6 rounded-2xl inline-flex items-center justify-center gap-4 text-xl font-semibold">
              <Phone size={32} /> Call Now
            </a>
            <a href="https://wa.me/919876543210" target="_blank" className="bg-green-600 hover:bg-green-500 text-2xl px-12 py-6 rounded-2xl inline-flex items-center justify-center gap-4 text-xl font-semibold">
              💬 WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.485-.888-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.917-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 2C6.48 2 2 6.59 2 12.253c0 2.29.79 4.39 2.11 6.06L2 22l3.76-1.01c1.58.88 3.39 1.38 5.24 1.38 5.52 0 10-4.59 10-10.253C22 6.59 17.52 2 12 2zm0 18.13c-1.58 0-3.12-.44-4.45-1.2L6 20.25l1.2-3.52c-1.07-1.4-1.7-3.1-1.7-4.98 0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8z" />
        </svg>
      </a>
    </>
  );
}