import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, MessageCircle, Clock, Shield, Zap, Users, CheckCircle, AlertCircle, MapPin } from "lucide-react";

export default function Home() {

  const faqItems = [
    {
      question: "How much does plumbing repair cost?",
      answer: "Costs depend on the type of issue, parts required, and time of service. We provide a transparent quote after inspection — no hidden fees. Emergency call-outs may incur a surcharge outside regular hours."
    },
    {
      question: "Do you offer emergency plumbing services?",
      answer: "Yes! Our emergency plumbers are available 24 hours a day, 7 days a week, including weekends and public holidays. Call us anytime for urgent plumbing issues."
    },
    {
      question: "How quickly can a plumber arrive?",
      answer: "For emergency cases, we aim to arrive within 60 minutes depending on your location and current availability. For scheduled appointments, we offer flexible time slots to suit your schedule."
    },
    {
      question: "Do you provide warranty for repairs?",
      answer: "Yes. Selected plumbing repairs and installations include a workmanship warranty. The duration varies by service type. Our plumber will advise you on the applicable warranty at the time of repair."
    },
    {
      question: "Are your plumbers licensed?",
      answer: "Absolutely. All our plumbers are PUB-registered and hold the required licences to perform plumbing work in Singapore. We comply fully with all local regulations and standards."
    },
    {
      question: "Do you serve both residential and commercial properties?",
      answer: "Yes. We serve HDB flats, condominiums, landed properties, offices, restaurants, retail shops, and commercial buildings across Singapore."
    }
  ];

  const services = [
    { icon: "💧", title: "Pipe Leak Repair", desc: "Fast detection and repair of burst or leaking pipes to prevent water damage." },
    { icon: "🚽", title: "Toilet Choke Repair", desc: "Unblock and repair choked toilets quickly with minimal disruption." },
    { icon: "♨️", title: "Water Heater Repair", desc: "Installation, servicing, and repair of all water heater brands." },
    { icon: "🔧", title: "Drain Unclogging", desc: "Clear blocked sinks, floor traps, and drains using professional equipment." },
    { icon: "🚰", title: "Tap & Faucet Repair", desc: "Fix dripping taps and replace faucets for kitchens and bathrooms." },
    { icon: "📐", title: "Water Pipe Installation", desc: "New pipe laying, re-routing, and full plumbing installations." }
  ];

  const testimonials = [
    { name: "James Tan", role: "HDB Homeowner, Tampines", text: "Quick response and very professional plumber. Fixed my leaking pipe within an hour. Highly recommended!", rating: 5 },
    { name: "Sarah Lim", role: "Condo Resident, Orchard", text: "Called at 11pm for a burst pipe emergency. The plumber arrived in 45 minutes. Excellent service!", rating: 5 },
    { name: "Raj Kumar", role: "Restaurant Owner, Jurong", text: "Very transparent with pricing — no surprises. Fixed our toilet choke and replaced a faulty tap.", rating: 5 }
  ];

  const areas = ["Orchard", "Tampines", "Jurong", "Woodlands", "Bedok", "Yishun", "Bishan", "Punggol", "Ang Mo Kio", "Clementi", "Toa Payoh", "Bukit Timah"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">🔧</div>
            <div>
              <h1 className="font-bold text-lg text-slate-900">ProFlow Plumbing</h1>
              <p className="text-xs text-slate-500">Licensed & Trusted</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="tel:+6591776178" className="text-slate-700 font-semibold text-sm hidden sm:block">+65 9776 1786</a>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2" onClick={() => window.location.href = "tel:+6591776178"}>
              <Phone size={16} /> Call Now
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-full mb-6">
                ⚡ Available 24/7 — Emergency Response
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Reliable <span className="text-yellow-300">24/7 Plumbing</span> Services in Singapore
              </h1>
              <p className="text-lg text-blue-100 mb-8">
                Fast response for pipe leaks, toilet choke, water heater repair and emergency plumbing. Licensed plumbers, same-day service available.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 px-6 py-6 text-base" onClick={() => window.location.href = "tel:+6591776178"}>
                  <Phone size={18} /> Call Now
                </Button>
                <Button className="bg-green-500 hover:bg-green-600 text-white gap-2 px-6 py-6 text-base" onClick={() => window.open("https://wa.me/6591776178", "_blank")}>
                  <MessageCircle size={18} /> WhatsApp Us
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-blue-500 px-6 py-6 text-base">
                  Get Free Quote
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663413329791/X5NeVuBmmdfsgE7S87DB9V/plumber-hero-kRifH2rqdaE6FuhedFogLH.webp" 
                alt="Professional plumber at work"
                className="rounded-2xl h-80 w-full object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white border-b border-slate-200 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { icon: "✓", title: "Licensed Plumbers", desc: "PUB Registered" },
              { icon: "⚡", title: "Same Day Service", desc: "Fast Arrival" },
              { icon: "$", title: "Transparent Pricing", desc: "No Hidden Fees" },
              { icon: "🕐", title: "24/7 Available", desc: "Public Holidays" },
              { icon: "⭐", title: "4.9★ Rated", desc: "312+ Reviews" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl mb-2">{item.icon}</div>
                <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-blue-600 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <p className="text-blue-100">Years Experience</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1,000+</div>
              <p className="text-blue-100">Repairs Completed</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p className="text-blue-100">Emergency Service</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9★</div>
              <p className="text-blue-100">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">Our Services</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Complete Plumbing Services</h2>
            <p className="text-slate-600 text-lg">From emergency repairs to full installations — we handle it all.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Card key={i} className="p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{service.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">Why Us</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose ProFlow Plumbing?</h2>
            <p className="text-slate-600 text-lg">Thousands of Singapore homeowners and businesses trust us every year.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Fast Response Time", desc: "We aim to arrive within 60 minutes for emergency calls across Singapore." },
              { title: "Experienced Technicians", desc: "All plumbers are PUB-registered with 15+ years of hands-on experience." },
              { title: "Transparent Pricing", desc: "Upfront quotes with no hidden fees. You approve before we start any work." },
              { title: "Quality Workmanship", desc: "We use quality parts and follow best practices for lasting, reliable repairs." },
              { title: "Clean & Professional", desc: "We respect your home — our team cleans up completely after every job." },
              { title: "24/7 Availability", desc: "Available round the clock, including weekends and public holidays." }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-blue-600" size={32} />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-red-600 text-white py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-block bg-red-500 text-white text-xs font-bold px-4 py-2 rounded-full mb-6">
            🚨 Emergency Service
          </div>
          <h2 className="text-4xl font-bold mb-4">Emergency Plumbing Services 24/7</h2>
          <p className="text-lg text-red-100 mb-8">
            Pipe burst? Toilet overflowing? Water heater not working? Don't wait — call our emergency plumber now.
          </p>
          <Button className="bg-white text-red-600 hover:bg-red-50 font-bold text-lg px-8 py-6 gap-2" onClick={() => window.location.href = "tel:+6591776178"}>
            <AlertCircle size={20} /> Call Emergency Plumber Now
          </Button>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">How It Works</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Simple 4-Step Process</h2>
            <p className="text-slate-600 text-lg">Getting your plumbing fixed is quick and hassle-free.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: 1, title: "Contact Us", desc: "Call or WhatsApp us with your plumbing issue. We're available 24/7." },
              { num: 2, title: "Inspection & Quote", desc: "Our plumber assesses the issue and provides a clear, upfront quote." },
              { num: 3, title: "Repair & Fix", desc: "We complete repairs quickly and professionally using quality tools." },
              { num: 4, title: "Testing & Clean Up", desc: "We test everything and clean up completely before leaving." }
            ].map((step, i) => (
              <div key={i} className="relative">
                <Card className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {step.num}
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm">{step.desc}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">Testimonials</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
            <p className="text-slate-600 text-lg">Real reviews from homeowners and businesses across Singapore.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <Card key={i} className="p-6 border-t-4 border-blue-600">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-slate-700 italic mb-6">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">Coverage</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">We Serve All Areas in Singapore</h2>
            <p className="text-slate-600 text-lg">Our plumbers are strategically located for fast response island-wide.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((area, i) => (
              <span key={i} className="bg-blue-100 text-blue-700 font-semibold px-4 py-2 rounded-full text-sm">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">FAQ</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600 text-lg">Everything you need to know before booking a plumber.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-lg overflow-hidden">
                <div className="px-6 py-4 bg-slate-50 font-semibold text-slate-900">
                  {item.question}
                </div>
                <div className="px-6 py-4 bg-white border-t border-slate-200 text-slate-700">
                  {item.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-4">Need a Reliable Plumber Today?</h2>
          <p className="text-lg text-blue-100 mb-8">
            Get fast, professional plumbing service for your home or business. Available 24/7 across Singapore.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 px-6 py-6 text-base" onClick={() => window.location.href = "tel:+6591776178"}>
              <Phone size={18} /> Call Now
            </Button>
            <Button className="bg-green-500 hover:bg-green-600 text-white gap-2 px-6 py-6 text-base" onClick={() => window.open("https://wa.me/6591776178", "_blank")}>
              <MessageCircle size={18} /> WhatsApp Now
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-blue-500 px-6 py-6 text-base">
              Request Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">🔧</div>
                <div>
                  <h3 className="font-bold text-white">ProFlow Plumbing</h3>
                  <p className="text-xs text-slate-500">Licensed & Trusted</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 mb-4">Singapore's trusted 24/7 plumbing service. Licensed, experienced, and committed to quality workmanship.</p>
              <div className="space-y-2 text-sm">
                <p><a href="tel:+6591776178" className="hover:text-white">📞 +65 9776 1786</a></p>
                <p><a href="https://wa.me/6591776178" target="_blank" rel="noopener noreferrer" className="hover:text-white">💬 WhatsApp Us</a></p>
                <p><a href="mailto:hello@proflowplumbing.sg" className="hover:text-white">📧 hello@proflowplumbing.sg</a></p>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Pipe Leak Repair</a></li>
                <li><a href="#" className="hover:text-white">Toilet Choke Repair</a></li>
                <li><a href="#" className="hover:text-white">Water Heater Repair</a></li>
                <li><a href="#" className="hover:text-white">Drain Unclogging</a></li>
                <li><a href="#" className="hover:text-white">Tap & Faucet Repair</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Service Areas</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Orchard</a></li>
                <li><a href="#" className="hover:text-white">Tampines</a></li>
                <li><a href="#" className="hover:text-white">Jurong</a></li>
                <li><a href="#" className="hover:text-white">Woodlands</a></li>
                <li><a href="#" className="hover:text-white">Bedok</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Business Hours</h4>
              <p className="text-sm mb-4">🟢 Open 24 Hours, 7 Days a Week</p>
              <p className="text-xs text-slate-400">Including weekends and public holidays. Emergency plumbing available at all times.</p>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-sm text-slate-500">
            <p>&copy; 2025 ProFlow Plumbing Services Pte. Ltd. All rights reserved.</p>
            <p>Plumber Singapore | 24/7 Emergency Plumbing | Licensed & Insured</p>
          </div>
        </div>
      </footer>

      {/* Sticky Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <button
          onClick={() => window.open("https://wa.me/6591776178", "_blank")}
          className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
          title="WhatsApp"
        >
          <MessageCircle size={24} />
        </button>
        <button
          onClick={() => window.location.href = "tel:+6591776178"}
          className="w-14 h-14 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
          title="Call Now"
        >
          <Phone size={24} />
        </button>
      </div>
    </div>
  );
}
