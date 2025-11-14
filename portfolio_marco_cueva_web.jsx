import React from "react";

// Portfolio single-file React component
// TailwindCSS classes assumed available in the hosting project
// Replace placeholder links, images, and contact email where indicated.

export default function MarcoPortfolio() {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans">
      {/* Container */}
      <header className="max-w-6xl mx-auto px-6 py-12">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl font-bold">
              MC
            </div>
            <div>
              <h1 className="text-2xl font-extrabold">Marco Cueva</h1>
              <p className="text-sm text-neutral-400">Filmmaker • Coberturas • Contenido para redes</p>
            </div>
          </div>

          <div className="hidden md:flex gap-6 items-center text-sm text-neutral-300">
            <a href="#work" className="hover:text-white">Portafolio</a>
            <a href="#services" className="hover:text-white">Servicios</a>
            <a href="#contact" className="hover:text-white">Contacto</a>
            <a href="/Marco_Cueva_Portfolio.pdf" className="px-4 py-2 rounded-lg bg-white/6 hover:bg-white/10">Descargar PDF</a>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-10 items-center py-12">
          <div>
            <p className="text-sm text-amber-400 font-semibold">Coberturas & Contenido</p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mt-4">Transformo eventos en piezas que "pegan" en redes.</h2>
            <p className="mt-6 text-neutral-300 max-w-xl">Highlights, teasers y fotos editadas con estética premium — optimizadas para Instagram Reels, TikTok y YouTube. Entregas rápidas y sin drama.</p>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="px-5 py-3 rounded-2xl bg-amber-400 text-neutral-900 font-semibold">Contratar cobertura</a>
              <a href="#work" className="px-5 py-3 rounded-2xl border border-neutral-700 text-neutral-300">Ver portafolio</a>
            </div>

            <div className="mt-6 text-sm text-neutral-500">Instagram: <a href="https://instagram.com/marcocueva.ec" className="text-neutral-200 underline">@marcocueva.ec</a></div>
          </div>

          <div className="rounded-xl overflow-hidden bg-black/30 p-2">
            {/* Placeholder visual — replace with hero video or image */}
            <div className="aspect-video bg-gradient-to-tr from-neutral-800 via-neutral-700 to-neutral-900 flex items-center justify-center">
              <div className="text-neutral-500">Video / Reel preview (reemplaza por tu mp4)</div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-12">
          <h3 className="text-2xl font-bold">Servicios</h3>
          <p className="text-neutral-400 mt-2 max-w-2xl">Cobertura pensada para centros comerciales, restaurantes y marcas que quieren contenido nítido, con ritmo y listo para publicar.</p>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="p-6 bg-white/3 rounded-2xl">
              <h4 className="font-semibold text-lg">Cobertura Básica</h4>
              <p className="text-sm text-neutral-400 mt-2">Highlight 60s + 10 fotos editadas + entrega en 48h</p>
              <div className="mt-4 font-bold">Desde $120</div>
            </div>
            <div className="p-6 bg-white/3 rounded-2xl">
              <h4 className="font-semibold text-lg">Cobertura Estándar</h4>
              <p className="text-sm text-neutral-400 mt-2">Highlight 60s + Teaser 15s + 15 fotos + color grading</p>
              <div className="mt-4 font-bold">Desde $180</div>
            </div>
            <div className="p-6 bg-white/3 rounded-2xl">
              <h4 className="font-semibold text-lg">Premium</h4>
              <p className="text-sm text-neutral-400 mt-2">2 cámaras + entrega 24h + versiones para IG/TikTok</p>
              <div className="mt-4 font-bold">Desde $250</div>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="work" className="py-12">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">Portafolio</h3>
            <p className="text-sm text-neutral-400">Algunos trabajos recientes</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {/* Replace these cards with real thumbnails and links to your videos */}
            {Array.from({ length: 6 }).map((_, i) => (
              <a
                key={i}
                href="#"
                className="group block rounded-2xl overflow-hidden bg-white/4 hover:scale-[1.01] transition-transform"
              >
                <div className="aspect-video bg-neutral-800 flex items-end p-4">
                  <div>
                    <div className="text-sm text-neutral-300">Proyecto {i + 1}</div>
                    <div className="text-xs text-neutral-500">Tipo: Cobertura / Reel</div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-6 text-center">
            <a href="#contact" className="px-6 py-3 rounded-xl bg-amber-400 text-neutral-900 font-semibold">Solicitar cotización</a>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold">Contacto</h3>
              <p className="text-neutral-400 mt-2">¿Listos para que cubra su evento? Escríbeme y cuadramos detalles.</p>

              <div className="mt-6 space-y-3 text-sm text-neutral-300">
                <div><strong>Email:</strong> <a href="mailto:info@marcocueva.ec" className="underline">info@marcocueva.ec</a></div>
                <div><strong>Teléfono / WhatsApp:</strong> +593 9XX XXX XXX</div>
                <div><strong>Instagram:</strong> <a href="https://instagram.com/marcocueva.ec" className="underline">@marcocueva.ec</a></div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const name = data.get("name") || "";
                const email = data.get("email") || "";
                const message = data.get("message") || "";
                // Simple mailto fallback (replace with your backend or form service)
                const subject = encodeURIComponent(`Solicitud de cobertura - ${name}`);
                const body = encodeURIComponent(`Nombre: ${name}%0AEmail: ${email}%0A%0A${message}`);
                window.location.href = `mailto:info@marcocueva.ec?subject=${subject}&body=${body}`;
              }}
              className="p-6 bg-white/3 rounded-2xl"
            >
              <div className="grid gap-3">
                <input name="name" placeholder="Tu nombre" className="p-3 rounded-lg bg-transparent border border-neutral-700" />
                <input name="email" placeholder="tu@correo.com" className="p-3 rounded-lg bg-transparent border border-neutral-700" />
                <textarea name="message" rows={5} placeholder="Cuéntame los detalles del evento" className="p-3 rounded-lg bg-transparent border border-neutral-700" />
                <button className="mt-2 px-4 py-3 rounded-2xl bg-amber-400 text-neutral-900 font-semibold">Enviar</button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="mt-12 py-8 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-neutral-500">© {new Date().getFullYear()} Marco Cueva — Filmmaker. Diseño minimal y entrega premium.</div>
      </footer>

      {/* Small helper: floating contact */}
      <a href="mailto:info@marcocueva.ec" className="fixed right-6 bottom-6 bg-amber-400 text-neutral-900 px-4 py-3 rounded-2xl font-semibold shadow-lg">Contacto</a>
    </div>
  );
}
