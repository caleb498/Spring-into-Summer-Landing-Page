
import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle, 
  Calendar, 
  Layers,
  Info,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';
import { ElementorBlueprint } from './components/ElementorBlueprint';
import { SEODeliverables } from './components/SEODeliverables';

const App: React.FC = () => {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [showBlueprint, setShowBlueprint] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const scrollToForm = () => {
    const element = document.getElementById('pricing-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Designer Overlay Trigger */}
      <button 
        onClick={() => setShowBlueprint(!showBlueprint)}
        className="fixed bottom-4 left-4 z-50 bg-black text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl hover:bg-gray-800 transition-all text-sm font-bold"
      >
        <Info size={16} />
        {showBlueprint ? 'Close Blueprint' : 'Elementor Build Plan'}
      </button>

      {showBlueprint && (
        <div className="fixed inset-0 z-[60] bg-white overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8 sticky top-0 bg-white py-4 border-b">
              <h2 className="text-2xl font-bold text-pool-navy">Elementor Implementation Plan</h2>
              <button onClick={() => setShowBlueprint(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={24} />
              </button>
            </div>
            <ElementorBlueprint />
            <div className="mt-12 pt-8 border-t">
              <SEODeliverables />
            </div>
            <button 
              onClick={() => setShowBlueprint(false)} 
              className="mt-8 mb-12 w-full bg-pool-navy text-white py-4 rounded-md font-bold"
            >
              Back to Preview
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <nav className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-pool-navy text-white p-2 font-black text-xl italic leading-none rounded">POOL</div>
            <div className="text-pool-navy font-bold text-xl uppercase tracking-tighter">-ology</div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="tel:512-555-0123" className="flex items-center gap-2 text-pool-navy font-bold hover:text-pool-cyan transition-colors">
              <Phone size={18} />
              (512) 555-0123
            </a>
            <button 
              onClick={scrollToForm}
              className="bg-pool-cyan text-white px-6 py-3 rounded-md font-bold hover-bg-pool-cyan transition-all shadow-md uppercase text-sm tracking-wider"
            >
              Get Pricing
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
            <a href="tel:512-555-0123" className="flex items-center gap-2 text-pool-navy font-bold p-2">
              <Phone size={18} /> Call Us Now
            </a>
            <button 
              onClick={() => { scrollToForm(); setIsMobileMenuOpen(false); }}
              className="bg-pool-cyan text-white w-full py-4 rounded-md font-bold"
            >
              GET PRICING + AVAILABILITY
            </button>
          </div>
        )}
      </nav>

      {/* SECTION 1 — HERO */}
      <section className="relative min-h-[600px] flex items-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop" 
            alt="Central Texas Fiberglass Pool"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-pool-navy via-pool-navy/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20">
          <div className="max-w-2xl text-white">
            <span className="block text-pool-cyan font-bold tracking-[0.2em] uppercase mb-4 text-sm md:text-base">
              SPRING INTO SUMMER IN CENTRAL TEXAS
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Spring Into Summer Sale: Fiberglass Pools Starting at $49,900
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light">
              If you’ve been waiting for the right time to start your pool project — this is it. Shop select fiberglass pool models with clear starting prices and limited availability — start now to stay on track for summer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToForm}
                className="bg-pool-cyan text-white px-8 py-4 rounded-md font-bold hover-bg-pool-cyan transition-all shadow-xl text-lg uppercase tracking-wide"
              >
                Get Pricing + Availability
              </button>
              <button 
                className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-4 rounded-md font-bold hover:bg-white/20 transition-all text-lg uppercase tracking-wide"
              >
                Book a Showroom Visit
              </button>
            </div>
            <p className="mt-8 text-xs text-gray-300 italic">
              Starting prices shown for select models. Final pricing depends on site conditions, access, and project scope.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 — VALUE STRIP */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Starting at $49,900", text: "Select fiberglass models priced to move.", icon: <CheckCircle className="text-pool-cyan" /> },
              { title: "In-Stock Shells Available", text: "Limited inventory on the yard.", icon: <Layers className="text-pool-cyan" /> },
              { title: "Fiberglass = Faster Path", text: "A streamlined build process compared to traditional builds.", icon: <Clock className="text-pool-cyan" /> },
              { title: "Summer Timeline Focused", text: "Start early to keep your project on schedule.", icon: <Calendar className="text-pool-cyan" /> }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col gap-3">
                <div className="mb-2">{item.icon}</div>
                <h3 className="font-bold text-pool-navy text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — FEATURED MODELS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-pool-navy mb-4">Featured Models for the Spring Into Summer Sale</h2>
          <div className="w-24 h-1 bg-pool-cyan mx-auto mb-16"></div>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 inline-block px-4 py-2 bg-pool-cyan/10 rounded">Starting at $49,900 (Select Models)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ModelCard 
                name="Jamaica 12" 
                desc="A classic kidney-bean shape with a comfortable footprint for families and entertaining." 
                img="https://picsum.photos/seed/jamaica12/800/500"
              />
              <ModelCard 
                name="Delray" 
                desc="A clean rectangle layout with a simple, modern look." 
                img="https://picsum.photos/seed/delray/800/500"
              />
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 inline-block px-4 py-2 bg-pool-cyan/10 rounded">Popular Upgrades (Most Common Next Step)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ModelCard 
                name="Jamaica 14" 
                price="$53,900" 
                desc="More swim space, more hangout space — and one of the easiest upgrades once you see it in person." 
                img="https://picsum.photos/seed/jamaica14/800/500"
              />
              <ModelCard 
                name="Tuscan 14-27" 
                price="$58,900" 
                desc="Bigger + deeper, and often the best value when comparing sizes." 
                img="https://picsum.photos/seed/tuscan/800/500"
              />
            </div>
          </div>

          <button 
            onClick={scrollToForm}
            className="mt-12 bg-pool-navy text-white px-10 py-5 rounded-md font-bold hover:bg-gray-800 transition-all text-lg shadow-lg"
          >
            Check Availability on These Models
          </button>
          <p className="mt-4 text-sm text-gray-500 italic">Model availability can change quickly based on inventory.</p>
        </div>
      </section>

      {/* SECTION 4 — PRICING LADDER */}
      <section className="bg-pool-navy text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Pick Your Starting Point (Simple Pricing Ladder)</h2>
          <p className="text-lg text-gray-300 mb-12">
            Most people start at the $49,900 entry options, then decide if they want more length, depth, or a different shell style. Here’s the quick comparison:
          </p>
          
          <div className="space-y-6 text-left max-w-2xl mx-auto">
            <div className="flex items-start gap-4 bg-white/5 p-6 rounded-lg border border-white/10">
              <div className="bg-pool-cyan p-2 rounded-full"><CheckCircle size={20} /></div>
              <div>
                <p className="font-bold text-xl mb-1">Jamaica 12 → Jamaica 14</p>
                <p className="text-gray-400">More room without a massive jump in price or footprint.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-white/5 p-6 rounded-lg border border-white/10">
              <div className="bg-pool-cyan p-2 rounded-full"><CheckCircle size={20} /></div>
              <div>
                <p className="font-bold text-xl mb-1">Delray → Tuscan 14–27</p>
                <p className="text-gray-400">Bigger + deeper, premium look for serious swimming and longevity.</p>
              </div>
            </div>
          </div>

          <p className="mt-12 text-xl font-medium">We’ll walk you through the differences in a way that’s actually easy to understand.</p>
          <button 
            onClick={scrollToForm}
            className="mt-8 bg-pool-cyan text-white px-10 py-5 rounded-md font-bold hover-bg-pool-cyan transition-all text-lg shadow-lg"
          >
            Compare Sizes + Get a Ballpark Quote
          </button>
        </div>
      </section>

      {/* SECTION 5 — AVAILABILITY / TIMELINE */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-pool-cyan/5 -z-10 rounded-l-full hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-extrabold text-pool-navy mb-6 leading-tight">Availability Matters If You Want to Swim This Summer</h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>Inventory on fiberglass shells changes. Scheduling fills up. Permitting and access can take time.</p>
              <p>Starting now gives you the best shot at staying on track for a summer-ready backyard.</p>
            </div>
            <button 
              onClick={scrollToForm}
              className="mt-10 bg-pool-navy text-white px-8 py-4 rounded-md font-bold hover:bg-gray-800 transition-all text-lg"
            >
              See What’s Available Right Now
            </button>
          </div>
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=2072&auto=format&fit=crop" 
                alt="Construction yard inventory" 
                className="rounded-2xl shadow-2xl z-10 relative"
              />
              <div className="absolute -bottom-6 -left-6 bg-pool-cyan text-white p-8 rounded-xl shadow-xl hidden md:block">
                <p className="text-3xl font-black italic">Hurry!</p>
                <p className="font-bold">Slots filling fast for Q2 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — HOW IT WORKS */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-pool-navy mb-4">How to Get Started</h2>
            <div className="w-24 h-1 bg-pool-cyan mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: 1, title: "Tell us what you want", text: "Fill out the form with your budget, preferred pool shape, and desired timeline." },
              { step: 2, title: "Confirm Availability", text: "We confirm our current inventory and match you to the right models in stock." },
              { step: 3, title: "Map Out Next Steps", text: "We walk you through exactly what the install process looks like for your specific site." }
            ].map((item, idx) => (
              <div key={idx} className="relative text-center">
                <div className="w-16 h-16 bg-pool-navy text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-pool-navy mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-8 left-[65%] w-[70%] border-t-2 border-dashed border-gray-300 -z-0"></div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <button 
              onClick={scrollToForm}
              className="bg-pool-cyan text-white px-10 py-5 rounded-md font-bold hover-bg-pool-cyan transition-all text-lg uppercase tracking-wide shadow-lg"
            >
              Get My Options
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 7 — LEAD FORM */}
      <section id="pricing-form" className="bg-pool-navy py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            <div className="md:w-1/3 bg-gray-100 p-8 md:p-12">
              <h2 className="text-3xl font-extrabold text-pool-navy mb-6">Get Pricing + Availability</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form and our team will reach out within 24 hours to confirm availability and help you choose the best fit.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-pool-navy font-bold">
                  <CheckCircle className="text-pool-cyan" />
                  <span>Free Initial Consult</span>
                </div>
                <div className="flex items-center gap-4 text-pool-navy font-bold">
                  <CheckCircle className="text-pool-cyan" />
                  <span>Real-time Inventory Access</span>
                </div>
                <div className="flex items-center gap-4 text-pool-navy font-bold">
                  <CheckCircle className="text-pool-cyan" />
                  <span>Straightforward Answers</span>
                </div>
              </div>
            </div>
            <div className="md:w-2/3 p-8 md:p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase">Full Name</label>
                    <input type="text" placeholder="Your Name" className="w-full p-4 border rounded-md focus:ring-2 focus:ring-pool-cyan outline-none" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase">Email Address</label>
                    <input type="email" placeholder="email@address.com" className="w-full p-4 border rounded-md focus:ring-2 focus:ring-pool-cyan outline-none" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase">Phone Number</label>
                    <input type="tel" placeholder="(512) 555-0123" className="w-full p-4 border rounded-md focus:ring-2 focus:ring-pool-cyan outline-none" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase">City</label>
                    <input type="text" placeholder="Round Rock, Austin, etc." className="w-full p-4 border rounded-md focus:ring-2 focus:ring-pool-cyan outline-none" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase">Timeline</label>
                    <select className="w-full p-4 border rounded-md focus:ring-2 focus:ring-pool-cyan outline-none bg-white">
                      <option>ASAP</option>
                      <option>1-3 Months</option>
                      <option>3-6 Months</option>
                      <option>Just Researching</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase">Preferred Shape</label>
                    <select className="w-full p-4 border rounded-md focus:ring-2 focus:ring-pool-cyan outline-none bg-white">
                      <option>Rectangle</option>
                      <option>Curved / Kidney</option>
                      <option>Not Sure Yet</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase">Additional Notes</label>
                  <textarea placeholder="Anything else we should know?" rows={3} className="w-full p-4 border rounded-md focus:ring-2 focus:ring-pool-cyan outline-none"></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-pool-cyan text-white py-5 rounded-md font-bold text-xl uppercase tracking-widest hover-bg-pool-cyan transition-all shadow-lg"
                >
                  Show Me What’s Available
                </button>
                <p className="text-center text-sm text-gray-500">No spam. Just clear answers. Your privacy is protected.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — FAQ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-pool-navy mb-4">Frequently Asked Questions</h2>
            <div className="w-24 h-1 bg-pool-cyan mx-auto"></div>
          </div>

          <div className="space-y-4">
            {[
              { q: "Are pools really starting at $49,900?", a: "Yes — select fiberglass models start at $49,900. We’ll confirm availability and walk through what’s included for your site." },
              { q: "What affects final pricing?", a: "Access to the yard, excavation conditions, electrical, decking/finish-out choices, and any upgrades." },
              { q: "How quickly can fiberglass pools be installed?", a: "Timelines vary by permitting, schedule, and site conditions — but fiberglass is typically a faster path than many traditional builds." },
              { q: "Do I have to pick the exact model today?", a: "No. The first step is confirming availability and narrowing down size/shape." }
            ].map((faq, idx) => (
              <div key={idx} className="border rounded-lg overflow-hidden">
                <button 
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex justify-between items-center p-6 text-left font-bold text-lg text-pool-navy hover:bg-gray-50 transition-colors"
                >
                  {faq.q}
                  {activeFAQ === idx ? <ChevronUp /> : <ChevronDown />}
                </button>
                {activeFAQ === idx && (
                  <div className="p-6 bg-gray-50 text-gray-700 border-t animate-in fade-in slide-in-from-top-2 duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — FINAL CTA */}
      <section className="bg-pool-navy text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-pool-cyan/10 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Ready to Spring Into Summer?</h2>
          <p className="text-xl text-gray-300 mb-12">
            Start with availability. We’ll confirm what’s in stock and help you choose the smartest option for your yard and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={scrollToForm}
              className="bg-pool-cyan text-white px-10 py-5 rounded-md font-bold text-lg uppercase tracking-wide hover-bg-pool-cyan transition-all shadow-xl"
            >
              Get Pricing + Availability
            </button>
            <button 
              className="bg-white text-pool-navy px-10 py-5 rounded-md font-bold text-lg uppercase tracking-wide hover:bg-gray-100 transition-all shadow-xl"
            >
              Book a Showroom Visit
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 py-12 text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8 flex justify-center items-center gap-2 opacity-30 grayscale">
            <div className="bg-white text-gray-900 p-1 font-black leading-none rounded">POOL</div>
            <div className="text-white font-bold uppercase tracking-tighter">-ology</div>
          </div>
          <div className="space-y-2 mb-8">
            <p>Select models only. Limited inventory.</p>
            <p>Final pricing varies by site conditions, access, and project scope.</p>
            <p>&copy; {new Date().getFullYear()} POOL-ology. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const ModelCard: React.FC<{ name: string; desc: string; img: string; price?: string }> = ({ name, desc, img, price }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-md border group hover:shadow-xl transition-all">
    <div className="relative overflow-hidden aspect-video">
      <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      {price && (
        <div className="absolute top-4 right-4 bg-pool-cyan text-white px-4 py-2 font-bold rounded-full shadow-lg">
          Starting at {price}
        </div>
      )}
    </div>
    <div className="p-8 text-left">
      <h4 className="text-2xl font-bold text-pool-navy mb-4">{name}</h4>
      <p className="text-gray-600 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default App;
