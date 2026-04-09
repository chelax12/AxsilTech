/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, Facebook, Mail, MapPin, 
  ChevronRight, MessageCircle, ArrowUp, Send,
  CheckCircle2, Star, HelpCircle, Zap
} from 'lucide-react';
import { 
  businessInfo, 
  services, 
  newOfferings, 
  whyChooseMe, 
  faqs, 
  gallery 
} from './data';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Simple Header */}
      <header className={`fixed w-full z-50 transition-all ${isScrolled ? 'bg-white shadow-sm py-2' : 'bg-white/90 backdrop-blur-sm py-4'}`}>
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">A</div>
            <span className="font-bold text-lg text-primary tracking-tight">{businessInfo.name}</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {['Services', 'About', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-slate-600 font-medium hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
            <a 
              href={`tel:${businessInfo.phone}`}
              className="bg-primary text-white px-5 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Phone size={16} /> Call Now
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="p-4 flex flex-col gap-4">
                {['Services', 'About', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-left py-2 text-slate-700 font-medium"
                  >
                    {item}
                  </button>
                ))}
                <a 
                  href={`tel:${businessInfo.phone}`}
                  className="bg-primary text-white p-3 rounded-xl font-bold text-center flex items-center justify-center gap-2"
                >
                  <Phone size={18} /> Call Us: {businessInfo.phone}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Friendly Hero */}
        <section id="home" className="pt-32 pb-16 px-4 bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
                Need help with your <span className="text-primary">Tech?</span> I'm here for you!
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                {businessInfo.tagline}. Fast, friendly, and affordable service right in your neighborhood.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-primary text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform"
                >
                  Get a Free Quote
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="bg-white text-primary border-2 border-primary px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-colors"
                >
                  See What I Do
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works - New Section for Understandability */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-2">How it Works</h2>
              <p className="text-slate-500">Getting your tech fixed is as easy as 1-2-3</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "1", title: "Tell me the problem", desc: "Send me a message or call me about what you need help with.", icon: MessageCircle },
                { step: "2", title: "Get a fair price", desc: "I'll give you an honest estimate of the cost and time needed.", icon: Zap },
                { step: "3", title: "Relax while I fix it", desc: "I'll handle the repair or installation quickly and professionally.", icon: CheckCircle2 },
              ].map((item, i) => (
                <div key={i} className="bg-slate-50 p-8 rounded-3xl relative">
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                    {item.step}
                  </div>
                  <div className="text-primary mb-4">
                    <item.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Simple Services Grid */}
        <section id="services" className="py-16 px-4 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">What I Can Help You With</h2>
              <p className="text-slate-600">No job is too small. I'm happy to help with any of these:</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <div key={service.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-4">
                    <service.icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className="text-slate-500 text-sm mb-4 leading-relaxed">{service.description}</p>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Ask about this <ChevronRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Simple About Me */}
        <section id="about" className="py-20 px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-3 py-1 bg-blue-100 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                Meet the Owner
              </div>
              <h2 className="text-3xl font-bold mb-6">Friendly Service You Can Trust</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {businessInfo.aboutMe}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="text-green-500" size={20} /> Local Business
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="text-green-500" size={20} /> Honest Pricing
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="text-green-500" size={20} /> Fast Repairs
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="text-green-500" size={20} /> Friendly Support
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" 
                alt="Working" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center font-bold text-xl">
                    5★
                  </div>
                  <div>
                    <p className="font-bold">Highly Rated</p>
                    <p className="text-xs text-slate-500">By local customers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Easy Contact Section */}
        <section id="contact" className="py-20 px-4 bg-slate-900 text-white rounded-t-[3rem]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
              <p className="text-slate-400">Choose the best way to reach me. I usually reply within an hour!</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              {/* Contact Cards */}
              <a href={`tel:${businessInfo.phone}`} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors text-center group">
                <div className="w-14 h-14 bg-primary/20 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Phone size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">Call or Text</h3>
                <p className="text-slate-400 mb-4">Fastest way to get help</p>
                <p className="text-2xl font-bold text-primary">{businessInfo.phone}</p>
              </a>

              <a href={`https://${businessInfo.facebook}`} target="_blank" rel="noreferrer" className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors text-center group">
                <div className="w-14 h-14 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Facebook size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">Facebook Message</h3>
                <p className="text-slate-400 mb-4">Send me a DM anytime</p>
                <p className="text-lg font-bold">@axsiltech</p>
              </a>

              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
                <div className="w-14 h-14 bg-green-500/20 text-green-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MapPin size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">Our Location</h3>
                <p className="text-slate-400 mb-4">Where to find us</p>
                <p className="text-sm font-medium">{businessInfo.address}</p>
              </div>
            </div>

            {/* Simple Form */}
            <div className="max-w-2xl mx-auto bg-white rounded-[2rem] p-8 md:p-10 text-slate-900">
              <h3 className="text-2xl font-bold mb-6 text-center">Send a Quick Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Your Name" className="w-full p-4 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20" />
                <input type="tel" placeholder="Your Phone Number" className="w-full p-4 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20" />
                <textarea rows={3} placeholder="What do you need help with?" className="w-full p-4 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 resize-none"></textarea>
                <button className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="bg-slate-900 text-white py-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="font-bold text-lg mb-2">{businessInfo.name}</p>
          <p className="text-slate-500 text-sm mb-6">{businessInfo.tagline}</p>
          <div className="flex justify-center gap-4 mb-8">
            <Facebook size={20} className="text-slate-400 hover:text-white cursor-pointer" />
            <Mail size={20} className="text-slate-400 hover:text-white cursor-pointer" />
            <Phone size={20} className="text-slate-400 hover:text-white cursor-pointer" />
          </div>
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} AXSIL Tech. Local & Proud.</p>
        </div>
      </footer>

      {/* Floating Call Button for Mobile */}
      <a 
        href={`tel:${businessInfo.phone}`}
        className="md:hidden fixed bottom-6 right-6 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center z-50 animate-bounce"
      >
        <Phone size={28} />
      </a>
    </div>
  );
}
