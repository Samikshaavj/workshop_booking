import React from 'react'
import WorkshopCard from './components/WorkshopCard.jsx'

export default function App() {
  return (
    <div className="min-h-dvh bg-[#F6F1EC] text-[#0F2440]">
      <header className="sticky top-0 z-20 border-b border-black/10 bg-[#F6F1EC]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <nav className="hidden items-center gap-6 text-[11px] font-bold uppercase tracking-[0.22em] text-black/60 md:flex">
            <a className="hover:text-black/90" href="#workshops">
              Workshops
            </a>
            <a className="hover:text-black/90" href="#tracks">
              Tracks
            </a>
            <a className="hover:text-black/90" href="#schedule">
              Schedule
            </a>
          </nav>

          <a
            href="/app/"
            className="text-sm font-extrabold uppercase tracking-[0.3em] text-[#0F2440] outline-none"
            aria-label="Modern Workshop Booking home"
          >
            MWB
          </a>

          <div className="flex items-center gap-3">
            <a className="hidden text-[11px] font-bold uppercase tracking-[0.22em] text-black/60 hover:text-black/90 md:block" href="#signin">
              Sign in
            </a>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg border border-black/10 bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0F2440] shadow-sm transition hover:bg-black/5 md:hidden"
              aria-label="Open menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
          <div className="pt-2">
            <h1 className="text-[44px] font-light leading-[1.05] tracking-tight text-[#0F2440] sm:text-[64px]">
              <span className="font-extrabold text-[#1E4B7A]">Excellence</span> is
              <br />
              Good Taste,
              <br />
              Plus a Dash of
              <br />
              <span className="font-extrabold text-[#1E4B7A]">Daring.</span>
            </h1>

            <p className="mt-5 max-w-prose text-sm leading-relaxed text-black/65 sm:text-base">
              A modern, mobile-first workshop booking experience designed for students—quick to browse,
              easy to book, beautiful to use.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#workshops"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#1E4B7A] px-6 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white shadow-[0_14px_28px_rgba(30,75,122,0.22)] transition hover:bg-[#0F2440] sm:w-auto sm:px-7"
              >
                Explore now <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#schedule"
                className="inline-flex w-full items-center justify-center border border-black/15 bg-white px-6 py-4 text-sm font-bold uppercase tracking-[0.22em] text-[#0F2440] shadow-sm transition hover:bg-black/5 sm:w-auto sm:px-7"
              >
                View schedule
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[28px] border border-black/10 bg-[#E7D5C8] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.12)] sm:p-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#f3e7dd,#e7d5c8)]">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1400"
                  alt="Students learning together"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="absolute -right-2 bottom-6 bg-[#1E4B7A] px-6 py-5 text-white shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
              <p className="text-[28px] font-extrabold leading-none">25%</p>
              <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.22em]">OFF</p>
            </div>
          </div>
        </section>

        <div className="mt-10 overflow-hidden bg-[#0F2440] py-3 text-white">
          <div className="flex min-w-max items-center gap-8 px-4 text-[11px] font-bold uppercase tracking-[0.28em] opacity-95 sm:px-6">
            <span>✦ Python</span>
            <span>✦ SciPy</span>
            <span>✦ Visualization</span>
            <span>✦ Numerical Methods</span>
            <span>✦ Research Ready</span>
            <span>✦ Industry Skills</span>
          </div>
        </div>

        <section id="workshops" className="mt-10">
          <header className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold text-black/80 sm:text-2xl">Best Seller</h2>
            <a
              href="#"
              className="text-[11px] font-bold uppercase tracking-[0.22em] text-black/45 hover:text-black/80"
            >
              View all <span aria-hidden="true">↗</span>
            </a>
          </header>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <WorkshopCard
              title="SciPy for Beginners"
              description="Start strong with scientific Python, arrays, plotting, and real exercises."
              dateLabel="Apr 22, 2026"
              dateTime="2026-04-22"
              location="Campus Auditorium"
              duration="2 days"
              level="Beginner"
              price="₹199"
              badge="Free kit"
              imageUrl="https://images.unsplash.com/photo-1517520287167-4bbf64a00d66?auto=format&fit=crop&q=80&w=1200"
              onBook={() => alert('Book Now clicked')}
            />
            <WorkshopCard
              title="Data Visualization"
              description="Tell stories with data. Clean charts, dashboards, and best practices."
              dateLabel="May 05, 2026"
              dateTime="2026-05-05"
              location="Lab 3 • Building B"
              duration="1 day"
              level="Intermediate"
              price="₹249"
              badge="20% off"
              imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
              onBook={() => alert('Book Now clicked')}
            />
            <WorkshopCard
              title="Numerical Methods"
              description="From roots to ODEs—understand the methods and implement them well."
              dateLabel="May 18, 2026"
              dateTime="2026-05-18"
              location="Online Session"
              duration="3 days"
              level="Advanced"
              price="₹159"
              badge="Popular"
              imageUrl="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=1200"
              onBook={() => alert('Book Now clicked')}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-[#F6F1EC]">
        <div className="mx-auto max-w-6xl px-4 py-10 text-[11px] font-bold uppercase tracking-[0.22em] text-black/45 sm:px-6">
          © 2026 Modern Workshop Booking
        </div>
      </footer>
    </div>
  )
}