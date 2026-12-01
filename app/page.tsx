
const phone = "+32487531102";
const email = "info@vakloods.be";

const services = [
  {
    number: "01",
    title: "Lekdetectie",
    description:
      "Vermoedt u een waterlek? Wij helpen bij het opsporen en aanpakken van lekproblemen.",
    icon: "💧",
  },
  {
    number: "02",
    title: "Ontstopping",
    description:
      "Hulp bij verstopte afvoeren, leidingen en sanitaire aansluitingen.",
    icon: "🔧",
  },
  {
    number: "03",
    title: "Sanitaire installaties",
    description:
      "Installatie en vernieuwing van sanitaire voorzieningen en aansluitingen.",
    icon: "🚿",
  },
  {
    number: "04",
    title: "Verwarming",
    description:
      "Oplossingen voor verwarmingsinstallaties en bijhorende werkzaamheden.",
    icon: "♨️",
  },
  {
    number: "05",
    title: "Badkamerrenovatie",
    description:
      "Van sanitaire vernieuwing tot de installatie van uw nieuwe badkamer.",
    icon: "🏠",
  },
  {
    number: "06",
    title: "Herstellingen",
    description:
      "Hulp bij problemen met leidingen, kranen en sanitaire installaties.",
    icon: "🛠️",
  },
];

export default function VakLoodsWebsite() {
  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 bg-slate-950 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <a href="#home" className="text-2xl font-extrabold tracking-tight">
            Vak<span className="text-cyan-400">Loods.</span>
          </a>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-200">
            <a href="#diensten" className="hover:text-cyan-400 transition">Diensten</a>
            <a href="#over" className="hover:text-cyan-400 transition">Over Vakloods</a>
            <a href="#werkgebied" className="hover:text-cyan-400 transition">Werkgebied</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </nav>

          <a href={`tel:${phone}`} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-5 py-3 rounded-xl font-bold transition">
            Bel ons
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">

          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm text-cyan-300 mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              LOODGIETERIJ & SANITAIR
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-7">
              Vakmanschap waarop u kunt
              <span className="text-cyan-400"> vertrouwen.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-9">
              Uw partner voor loodgieterij, sanitair, herstellingen en installaties.
              Vakloods staat klaar voor klanten in heel Vlaanderen.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href={`tel:${phone}`} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-7 py-4 rounded-xl font-bold text-center transition">
                Bel ons rechtstreeks →
              </a>

              <a href="#contact" className="border border-white/40 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold text-center transition">
                Vraag een offerte aan
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-300">
              <span>✓ Heel Vlaanderen</span>
              <span>✓ Persoonlijk contact</span>
              <span>✓ Offerte aanvragen</span>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
              alt="Professionele vakman aan het werk"
              className="rounded-3xl shadow-2xl w-full h-[420px] object-cover"
            />

            <div className="absolute -bottom-6 -left-5 bg-white text-slate-900 p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="text-sm text-slate-500">Uw partner voor</p>
              <p className="text-xl font-bold">Loodgieterij & Sanitair</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="diensten" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-cyan-600 font-bold uppercase tracking-widest text-sm mb-3">
              Wat wij doen
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-5">
              Onze diensten
            </h2>
            <p className="text-slate-500 text-lg">
              Van sanitaire installaties tot herstellingen:
              ontdek waarmee Vakloods u kan helpen.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <div key={service.number} className="group border border-slate-200 rounded-3xl p-8 hover:border-cyan-400 hover:shadow-xl transition duration-300">
                <div className="flex justify-between items-center mb-7">
                  <span className="text-4xl">{service.icon}</span>
                  <span className="text-slate-300 font-bold">{service.number}</span>
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-600 transition">
                  {service.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>

                <a href="#contact" className="inline-block mt-7 text-cyan-600 font-bold hover:text-blue-900">
                  Meer informatie →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="over" className="bg-slate-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div>
            <p className="text-cyan-600 font-bold uppercase tracking-widest text-sm mb-3">
              Waarom Vakloods?
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-7">
              Een vakman voor uw project.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Bij Vakloods staat een persoonlijke aanpak centraal.
              We luisteren naar uw vraag en bekijken samen welke oplossing
              het beste aansluit bij uw situatie.
            </p>
            <a href="#contact" className="inline-block bg-slate-950 hover:bg-blue-900 text-white px-7 py-4 rounded-xl font-bold transition">
              Bespreek uw project →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[
              ["01", "Persoonlijke aanpak"],
              ["02", "Duidelijke communicatie"],
              ["03", "Werkzaam in Vlaanderen"],
              ["04", "Oplossingen op maat"],
            ].map(([number, title]) => (
              <div key={number} className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                <p className="text-cyan-500 font-extrabold text-2xl mb-5">{number}</p>
                <h3 className="font-bold text-lg">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING AREA */}
      <section id="werkgebied" className="bg-blue-950 text-white py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-cyan-400 font-bold uppercase tracking-widest text-sm mb-4">
            Ons werkgebied
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-7">
            Actief in heel Vlaanderen
          </h2>

          <p className="text-slate-300 text-lg mb-10">
            Vakloods is actief in heel Vlaanderen. Neem contact op
            om uw locatie en de mogelijkheden te bespreken.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {["Antwerpen", "Gent", "Brugge", "Brussel", "Leuven", "Mechelen", "Aalst"].map((city) => (
              <span key={city} className="border border-white/20 rounded-full px-6 py-3">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-cyan-600 font-bold uppercase tracking-widest text-sm mb-3">
              Neem contact op
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-5">
              Hoe kunnen we u helpen?
            </h2>
            <p className="text-slate-500 text-lg">
              Heeft u een vraag of wenst u een offerte?
              Neem vrijblijvend contact op met Vakloods.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-10">

            <div className="md:col-span-2 bg-slate-950 text-white rounded-3xl p-9">
              <h3 className="text-2xl font-bold mb-8">Contactgegevens</h3>

              <div className="space-y-8">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Telefoon</p>
                  <a href={`tel:${phone}`} className="text-lg font-semibold hover:text-cyan-400">
                    +32 487 53 11 02
                  </a>
                </div>

                <div>
                  <p className="text-slate-400 text-sm mb-2">E-mail</p>
                  <a href={`mailto:${email}`} className="text-lg font-semibold break-all hover:text-cyan-400">
                    {email}
                  </a>
                </div>

                <div>
                  <p className="text-slate-400 text-sm mb-2">Werkgebied</p>
                  <p className="text-lg font-semibold">Heel Vlaanderen</p>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/20">
                <p className="text-slate-300 text-sm mb-4">
                  Liever rechtstreeks bellen?
                </p>
                <a href={`tel:${phone}`} className="block text-center bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-4 rounded-xl transition">
                  Bel Vakloods
                </a>
              </div>
            </div>

            <div className="md:col-span-3 bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-xl">

              <form
                action="https://formsubmit.co/info@vakloods.be"
                method="POST"
                className="space-y-5"
              >
                <input type="hidden" name="_subject" value="Nieuwe offerteaanvraag - Vakloods" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="true" />

                <div>
                  <label htmlFor="naam" className="block font-semibold mb-2">Naam *</label>
                  <input
                    id="naam"
                    name="Naam"
                    type="text"
                    required
                    placeholder="Uw volledige naam"
                    className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="telefoon" className="block font-semibold mb-2">Telefoon *</label>
                    <input
                      id="telefoon"
                      name="Telefoon"
                      type="tel"
                      required
                      placeholder="+32 ..."
                      className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="email-klant" className="block font-semibold mb-2">E-mail *</label>
                    <input
                      id="email-klant"
                      name="E-mail klant"
                      type="email"
                      required
                      placeholder="uw@email.be"
                      className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="dienst" className="block font-semibold mb-2">
                    Waarmee kunnen we helpen? *
                  </label>
                  <select
                    id="dienst"
                    name="Dienst"
                    required
                    className="w-full p-4 border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="">Selecteer een dienst</option>
                    {services.map((service) => (
                      <option key={service.number} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Andere vraag">Andere vraag</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bericht" className="block font-semibold mb-2">Uw bericht *</label>
                  <textarea
                    id="bericht"
                    name="Bericht"
                    required
                    rows={5}
                    placeholder="Beschrijf kort waarmee u hulp nodig heeft..."
                    className="w-full p-4 border border-slate-300 rounded-xl resize-y focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 py-4 rounded-xl font-bold text-lg transition"
                >
                  Verstuur offerteaanvraag →
                </button>

                <p className="text-xs text-slate-500">
                  Uw aanvraag wordt via onze contactformulierdienst doorgestuurd.
                  Uw gegevens worden gebruikt om uw aanvraag te behandelen.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <h2 className="text-2xl font-extrabold mb-4">
                Vak<span className="text-cyan-400">Loods.</span>
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Uw partner voor loodgieterij, sanitair en installaties
                in heel Vlaanderen.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Navigatie</h3>
              <div className="flex flex-col gap-3 text-slate-400">
                <a href="#diensten" className="hover:text-cyan-400">Diensten</a>
                <a href="#over" className="hover:text-cyan-400">Over Vakloods</a>
                <a href="#werkgebied" className="hover:text-cyan-400">Werkgebied</a>
                <a href="#contact" className="hover:text-cyan-400">Contact</a>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">Contact</h3>
              <div className="flex flex-col gap-3 text-slate-400">
                <a href={`tel:${phone}`} className="hover:text-cyan-400">
                  +32 487 53 11 02
                </a>
                <a href={`mailto:${email}`} className="hover:text-cyan-400">
                  {email}
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} VakLoods. Alle rechten voorbehouden.
          </div>
        </div>
      </footer>

      {/* FLOATING CALL BUTTON */}
      <a
        href={`tel:${phone}`}
        aria-label="Bel Vakloods"
        className="fixed bottom-6 right-6 z-50 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-4 rounded-full shadow-2xl font-bold transition"
      >
        ☎ Bel direct
      </a>

    </main>
  );
}
