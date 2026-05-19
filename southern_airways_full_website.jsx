export default function SouthernAirwaysWebsite() {
  const fleet = [
    { aircraft: 'Boeing 737-700', registrations: 'G‑SWYA, G‑SWYB', role: 'Regional Operations' },
    { aircraft: 'Boeing 737-800', registrations: 'G‑SWYC, G‑SWYD, G‑SWYE, G‑SWYF', role: 'Mainline & Leisure Operations' },
  ];

  const routes = [
    'London Gatwick → Malaga',
    'London Gatwick → Faro',
    'London Gatwick → Amsterdam',
    'Bournemouth → Tenerife',
    'Bristol → Palma de Mallorca',
    'Southampton → Edinburgh',
  ];

  const requirements = [
    '100+ hours on VATSIM',
    'Strong Boeing 737 NG knowledge',
    'Ability to follow realistic SOPs',
    'Professional ATC communication',
    'Working microphone for VATSIM operations',
  ];

  return (
    <div className="min-h-screen bg-[#f4f3ee] text-[#1f1f1f] font-sans">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#304033] border-b border-[#4f644f] shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-[0.25em] text-[#d6b35f]">
              SOUTHERN AIRWAYS
            </h1>
            <p className="text-sm text-[#d8d8d8] tracking-wide">
              Realistic UK Boeing 737 Virtual Airline
            </p>
          </div>

          <nav className="hidden md:flex gap-6 text-sm font-medium text-white">
            <a href="#home" className="hover:text-[#d6b35f] transition">Home</a>
            <a href="#fleet" className="hover:text-[#d6b35f] transition">Fleet</a>
            <a href="#operations" className="hover:text-[#d6b35f] transition">Operations</a>
            <a href="#requirements" className="hover:text-[#d6b35f] transition">Requirements</a>
            <a href="#rules" className="hover:text-[#d6b35f] transition">Rules</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative h-[85vh] flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"
          alt="Boeing 737"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-[0.15em] mb-6">
            FLY THE SOUTH
          </h2>

          <p className="text-lg md:text-xl text-[#e5e5e5] leading-relaxed mb-8">
            Southern Airways is a realism-focused virtual airline operating Boeing 737-700 and 737-800 aircraft across the United Kingdom and Europe using Microsoft Flight Simulator, VATSIM, and Newsky.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://discord.gg/UuHVzKnH4"
              target="_blank"
              className="px-8 py-4 rounded-2xl bg-[#d6b35f] text-black font-semibold shadow-lg hover:scale-105 transition"
            >
              Join Our Discord
            </a>

            <a
              href="#fleet"
              className="px-8 py-4 rounded-2xl border border-white text-white font-semibold hover:bg-white hover:text-black transition"
            >
              View Fleet
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-4xl font-bold mb-6 text-[#304033]">
              Realistic Virtual Airline Operations
            </h3>

            <p className="text-lg leading-relaxed text-[#444] mb-6">
              Southern Airways was built to mirror real-world UK short-haul airline operations. Pilots follow structured procedures, realistic dispatch planning, and professional VATSIM standards.
            </p>

            <p className="text-lg leading-relaxed text-[#444]">
              Our operations focus on immersion, professionalism, and consistency using a dedicated Boeing 737 Next Generation fleet.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#e5e5e5]">
            <h4 className="text-2xl font-bold mb-6 text-[#304033]">
              Operations Overview
            </h4>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#f6f6f1] border border-[#ece8dd]">
                🇬🇧 UK Domestic Routes
              </div>
              <div className="p-4 rounded-2xl bg-[#f6f6f1] border border-[#ece8dd]">
                🇪🇺 European Short-Haul Network
              </div>
              <div className="p-4 rounded-2xl bg-[#f6f6f1] border border-[#ece8dd]">
                ☀️ Mediterranean Leisure Operations
              </div>
              <div className="p-4 rounded-2xl bg-[#f6f6f1] border border-[#ece8dd]">
                🛫 VATSIM & Newsky Integration
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLEET */}
      <section id="fleet" className="bg-[#304033] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center tracking-wide">
            Fleet
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {fleet.map((item, index) => (
              <div
                key={index}
                className="bg-[#3e5041] rounded-3xl p-8 border border-[#566858] shadow-xl"
              >
                <h4 className="text-2xl font-bold text-[#d6b35f] mb-4">
                  {item.aircraft}
                </h4>

                <p className="mb-3 text-[#e8e8e8]">
                  <span className="font-semibold">Registrations:</span> {item.registrations}
                </p>

                <p className="text-[#e8e8e8]">
                  <span className="font-semibold">Role:</span> {item.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROUTES */}
      <section id="operations" className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-4xl font-bold text-center mb-14 text-[#304033]">
          Network Operations
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes.map((route, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-[#e5e5e5] shadow-sm hover:shadow-lg transition"
            >
              <p className="font-semibold text-lg">{route}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REQUIREMENTS */}
      <section id="requirements" className="bg-[#ede8dc] py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-10 text-[#304033]">
            Pilot Requirements
          </h3>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            {requirements.map((req, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#ddd]"
              >
                ✓ {req}
              </div>
            ))}
          </div>

          <a
            href="https://discord.gg/UuHVzKnH4"
            target="_blank"
            className="inline-block mt-10 px-8 py-4 rounded-2xl bg-[#304033] text-white font-semibold hover:scale-105 transition"
          >
            Apply via Discord
          </a>
        </div>
      </section>

      {/* RULES */}
      <section id="rules" className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-4xl font-bold text-center mb-14 text-[#304033]">
          Operational Standards
        </h3>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-8 border border-[#e5e5e5] shadow-sm">
            <h4 className="text-2xl font-bold mb-4 text-[#304033]">
              Professionalism
            </h4>
            <p className="leading-relaxed text-[#444]">
              Southern Airways pilots are expected to maintain professional conduct on VATSIM, Discord, and all airline platforms.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-[#e5e5e5] shadow-sm">
            <h4 className="text-2xl font-bold mb-4 text-[#304033]">
              Realistic Procedures
            </h4>
            <p className="leading-relaxed text-[#444]">
              Flights must follow realistic Boeing 737 SOPs, SimBrief dispatch planning, and standard IFR procedures.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-[#e5e5e5] shadow-sm">
            <h4 className="text-2xl font-bold mb-4 text-[#304033]">
              VATSIM Standards
            </h4>
            <p className="leading-relaxed text-[#444]">
              Proper phraseology, chart usage, and compliance with ATC instructions are mandatory for all operations.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#304033] text-white py-10 px-6 mt-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-6 items-center">
          <div>
            <h4 className="text-xl font-bold tracking-[0.2em] text-[#d6b35f]">
              SOUTHERN AIRWAYS
            </h4>
            <p className="text-sm text-[#d9d9d9] mt-2">
              Connecting the South
            </p>
          </div>

          <div className="text-sm text-[#d9d9d9] text-center md:text-right">
            <p>Microsoft Flight Simulator • VATSIM • Newsky</p>
            <p className="mt-1">© 2026 Southern Airways Virtual Airline</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
