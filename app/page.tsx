export default function VakLoodsWebsite() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <header className="sticky top-0 z-50 bg-slate-950 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400">VakLoods</h1>
          <nav className="hidden md:flex gap-8">
            <a href="#diensten">Diensten</a>
            <a href="#over">Waarom Wij</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </nav>
          <button className="bg-cyan-500 px-5 py-2 rounded-xl font-semibold">Bel Nu</button>
        </div>
      </header>

      <section className="bg-gradient-to-br from-slate-950 to-blue-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6">Snelle en Betrouwbare Loodgieter in België</h2>
            <p className="text-xl text-slate-200 mb-8">24/7 spoedinterventies, professionele installaties en snelle herstellingen door ervaren vakmannen in heel Vlaanderen.</p>
            <div className="flex gap-4">
              <button className="bg-cyan-500 px-6 py-4 rounded-2xl font-bold">Bel Nu</button>
              <button className="border border-white px-6 py-4 rounded-2xl">Gratis Offerte</button>
            </div>
            <div className="flex gap-4 mt-8 text-sm">
              <span>24/7 Service</span>
              <span>Snelle Interventie</span>
              <span>Ervaren Vakmannen</span>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952" className="rounded-3xl shadow-2xl" />
        </div>
      </section>

      <section id="diensten" className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-14">Onze Diensten</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {['Lekdetectie','Ontstopping','Sanitair Installatie','Verwarming','Badkamer Renovatie','Spoedinterventie'].map(service => (
            <div key={service} className="bg-white rounded-3xl shadow-xl p-8 border hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-4">{service}</h4>
              <p className="text-slate-600">Professionele service met snelle interventie en transparante prijzen.</p>
            </div>
          ))}
        </div>
      </section>

      <section id="over" className="bg-slate-100 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">Waarom VakLoods?</h3>
          <div className="grid md:grid-cols-5 gap-6 text-center">
            {['Snelle Interventie','Transparante Prijzen','Lokale Expertise','Heel Vlaanderen','100% Klanttevredenheid'].map(item => (
              <div key={item} className="p-6 bg-white rounded-2xl shadow">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12">Wat Klanten Zeggen</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            'Zeer snelle service in Antwerpen!',
            'Professioneel en eerlijk geprijsd.',
            'Binnen 30 minuten geholpen.'
          ].map((review, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl">
              <p className="text-yellow-500 mb-3">★★★★★</p>
              <p>{review}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-blue-950 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-8">Werkzaam in Heel Vlaanderen</h3>
          <p>Brugge • Gent • Brussel • Leuven • Mechelen • Aalst</p>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 max-w-4xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-10">Contacteer Ons</h3>
        <div className="bg-white shadow-2xl rounded-3xl p-10">
          <input placeholder="Naam" className="w-full mb-4 p-4 border rounded-xl" />
          <input placeholder="Telefoon" className="w-full mb-4 p-4 border rounded-xl" />
          <textarea placeholder="Uw bericht" className="w-full mb-4 p-4 border rounded-xl h-32"></textarea>
          <button className="w-full bg-cyan-500 text-white py-4 rounded-xl font-bold">Verstuur Gratis Offerte</button>
        </div>
      </section>

      <footer className="bg-slate-950 text-white py-12 text-center">
        <p>© 2026 VakLoods — Professionele Loodgieters in België</p>
      </footer>

      <a href="tel:+32488901556" className="fixed bottom-6 right-6 bg-cyan-500 text-white px-6 py-4 rounded-full shadow-2xl">Bel Direct</a>
    </div>
  )
}
