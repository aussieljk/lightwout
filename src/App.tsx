function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50">
      {/* Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950">
        <span className="text-lg font-semibold tracking-tight">wout</span>
        <div className="flex items-center gap-6 text-sm text-neutral-400">
          <a href="#features" className="hover:text-neutral-50 transition-colors">Features</a>
          <a href="#about" className="hover:text-neutral-50 transition-colors">About</a>
          <a href="#contact" className="hover:text-neutral-50 transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Build something great.
        </h1>
        <p className="mt-4 max-w-lg text-lg text-neutral-400">
          A simple, fast foundation for your next project. No bloat, no nonsense.
        </p>
        <div className="mt-8 flex gap-4">
          <a
            href="#features"
            className="rounded-lg bg-neutral-50 text-neutral-950 px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Get Started
          </a>
          <a
            href="#about"
            className="rounded-lg border border-neutral-800 px-5 py-2.5 text-sm font-medium hover:bg-neutral-800 transition-colors"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24 border-t border-neutral-800">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tight text-center">Features</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              { title: "Fast", desc: "Built with Vite and React for instant feedback." },
              { title: "Minimal", desc: "No unnecessary dependencies or abstractions." },
              { title: "Beautiful", desc: "Dark-first design with clean typography." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-neutral-800 p-6">
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24 border-t border-neutral-800">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">About</h2>
          <p className="mt-4 text-neutral-400">
            This is a lightweight landing page built with React, Vite, and Tailwind CSS.
            It's designed to be a clean starting point you can customize for anything.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 border-t border-neutral-800">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
          <p className="mt-4 text-neutral-400">
            Reach out at <a href="mailto:hello@example.com" className="underline hover:text-neutral-50">hello@example.com</a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800 px-6 py-8 text-center text-sm text-neutral-400">
        &copy; {new Date().getFullYear()} wout. All rights reserved.
      </footer>
    </div>
  )
}

export default App
