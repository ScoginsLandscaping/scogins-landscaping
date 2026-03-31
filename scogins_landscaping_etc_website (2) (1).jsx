import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

export default function LandscapingWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1596374361858-2c58e9a1208b')] bg-cover bg-center">
        <div className="bg-black/50">
          <div className="p-16 text-center text-white">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 tracking-wide drop-shadow-lg">
              Scogin's Landscaping & Etc.
            </h1>
            <p className="text-xl md:text-2xl mb-6 drop-shadow-md">
              Family-Owned. Detail-Driven. Elevating Every Property We Touch.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Button className="bg-gold-600 hover:bg-gold-700 text-white font-semibold px-6 py-3 rounded-2xl shadow-lg transition">
                Get a Free Same-Day Quote
              </Button>
              <Button className="bg-white hover:bg-gray-100 text-black font-semibold px-6 py-3 rounded-2xl shadow-lg transition">
                Email Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Basic Services Section */}
      <section className="p-16 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-800">Basic Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {name: "Routine Mowing (Weekly / Bi-Weekly)", icon: "🌿"},
            {name: "Edging & Trimming", icon: "✂️"},
            {name: "Driveway & Walkway Blowing", icon: "💨"},
            {name: "Full Yard Cleanups", icon: "🧹"}
          ].map((service, index) => (
            <Card key={index} className="rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
              <CardContent className="p-8 text-center text-lg font-medium">
                <div className="text-3xl mb-4">{service.icon}</div>
                {service.name}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Premium Services Section */}
      <section className="p-16 bg-gray-100">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-800">Premium / High-Value Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {name: "Brush Cutting & Light Land Clearing", icon: "🌲"},
            {name: "Trash Pickup", icon: "🗑️"},
            {name: "House Pressure Washing", icon: "💦"},
            {name: "Scrap & Junk Removal", icon: "♻️"},
            {name: "Custom Jobs & More (Ask Us)", icon: "⭐"}
          ].map((service, index) => (
            <Card key={index} className="rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 border-2 border-gold-600">
              <CardContent className="p-8 text-center text-lg font-medium">
                <div className="text-3xl mb-4">{service.icon}</div>
                {service.name}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="p-16 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">A Local Name You Can Trust</h2>
        <p className="text-lg md:text-xl leading-relaxed text-gray-700">
          Based in Comer, Georgia, Scogin's Landscaping & Etc. is a family-owned
          business built on discipline, consistency, and pride. Growing up, my brother and I learned the value of hard work and what it takes to get the job done right. We don’t rush jobs or cut corners — we focus on delivering clean, high-quality results every time. When we show up, we handle business.
        </p>
        <div className="mt-8">
          <img src="https://images.unsplash.com/photo-1591994840907-8b70a6b7b70d" alt="Scogin Brothers" className="mx-auto rounded-xl shadow-lg max-w-md" />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="p-16 bg-black text-white grid md:grid-cols-4 gap-8 text-center">
        {[
          {title: "Family-Owned", desc: "We treat every property like it's our own."},
          {title: "Consistent", desc: "Same level of quality every single visit."},
          {title: "No Shortcuts", desc: "We take pride in the details others miss."},
          {title: "Trusted Locally", desc: "Known in the community for excellence."}
        ].map((item, index) => (
          <div key={index} className="transition hover:scale-105 duration-300">
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Service Area + Hours */}
      <section className="p-16 bg-gray-100 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Where & When We Work</h2>
        <div className="flex flex-col items-center gap-4 text-lg md:text-xl">
          <div className="flex items-center gap-2">
            <MapPin /> Based in Comer, GA — Serving within a 30-mile radius
          </div>
          <div className="flex items-center gap-2">
            <Clock /> Monday - Friday | 2:30 PM – 7:30 PM
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="p-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Get Your Yard Right</h2>
        <p className="mb-6 text-lg md:text-xl">Call, text, or email us for a fast response.</p>
        <div className="flex flex-col items-center gap-4 text-lg md:text-xl">
          <div className="flex items-center gap-2">
            <Phone /> 762-315-8944
          </div>
          <div className="flex items-center gap-2">
            <Mail /> scoginslandscaping@gmail.com
          </div>
        </div>
        <Button className="mt-8 bg-gold-600 hover:bg-gold-700 text-white px-6 py-3 rounded-2xl shadow-lg transition">
          Call Now
        </Button>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center p-6 text-sm">
        © {new Date().getFullYear()} Scogin's Landscaping & Etc. All rights reserved.
      </footer>
    </div>
  );
}
