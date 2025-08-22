"use client"

import React from "react";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-white to-slate-100 dark:from-slate-950 dark:to-slate-900 font-sans flex flex-col items-center justify-center px-4">
      {/* Hero Section */}
      <section className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center py-24">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-900 to-blue-400 dark:from-blue-400 dark:via-white dark:to-blue-700 text-center mb-6 drop-shadow-lg">
          TrueAuth
        </h1>
        <p className="text-lg md:text-2xl text-slate-700 dark:text-slate-200 text-center mb-10 max-w-2xl font-light leading-relaxed">
          <span className="font-semibold text-blue-700 dark:text-blue-400">Minimal. Secure. Effortless.</span> <br />
          Modern authentication, reimagined for developers and teams who value simplicity, security, and creative freedom.
        </p>
        <div className="flex gap-4 mb-12">
          <a href="/auth/login" className="px-8 py-3 rounded-full bg-blue-700 text-white font-semibold text-lg shadow-lg hover:bg-blue-800 transition-all">Get Started</a>
          <a href="/docs" className="px-8 py-3 rounded-full border-2 border-blue-700 text-blue-700 dark:text-blue-400 dark:border-blue-400 font-semibold text-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">Documentation</a>
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-2">
          <span>Open Source</span>
          <span>•</span>
          <span>TypeScript & Next.js</span>
          <span>•</span>
          <span>Postgres & Redis</span>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
        {[
          {
            title: "Passwordless by Design",
            desc: "Email OTP and 2FA, no passwords to forget or steal."
          },
          {
            title: "Creative UI Freedom",
            desc: "Bring your own UI or use our beautiful, accessible components."
          },
          {
            title: "Enterprise Security",
            desc: "SOC 2, GDPR, and modern encryption. Security-first, always."
          },
          {
            title: "API-First & Headless",
            desc: "Integrate anywhere. RESTful, documented, and developer-friendly."
          },
        ].map((f, i) => (
          <div key={i} className="rounded-2xl bg-white/80 dark:bg-slate-900/80 shadow-md p-6 flex flex-col gap-2 border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 tracking-tight">{f.title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-base font-light">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Minimal Pricing & CTA */}
      <section className="w-full max-w-2xl mx-auto flex flex-col items-center py-16">
        <div className="mb-8 text-center">
          <span className="inline-block px-4 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-2 tracking-widest uppercase">One-time License</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">Simple Pricing</h2>
          <p className="text-slate-600 dark:text-slate-300 text-base font-light">No subscriptions. No hidden fees. Perpetual license, instant access.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-6 w-full justify-center">
          <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-8 border border-slate-100 dark:border-slate-800 flex flex-col items-center">
            <span className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-2">$499</span>
            <span className="text-slate-700 dark:text-slate-300 mb-4">Developer License</span>
            <ul className="text-slate-500 dark:text-slate-400 text-sm mb-6 space-y-1 text-center">
              <li>All features included</li>
              <li>12 months support</li>
              <li>Free updates</li>
            </ul>
            <a href="#" className="w-full py-3 rounded-full bg-blue-700 text-white font-semibold text-lg text-center hover:bg-blue-800 transition-all">Buy Now</a>
          </div>
          <div className="flex-1 bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/30 dark:to-slate-900/30 rounded-2xl shadow-lg p-8 border border-blue-200 dark:border-blue-700 flex flex-col items-center">
            <span className="text-2xl font-bold text-blue-900 dark:text-blue-200 mb-2">$1,499</span>
            <span className="text-slate-900 dark:text-white mb-4">Commercial License</span>
            <ul className="text-slate-500 dark:text-slate-400 text-sm mb-6 space-y-1 text-center">
              <li>White-label & resale rights</li>
              <li>Priority support</li>
              <li>Lifetime updates</li>
            </ul>
            <a href="#" className="w-full py-3 rounded-full bg-blue-900 text-white font-semibold text-lg text-center hover:bg-blue-950 transition-all">Buy Commercial</a>
          </div>
        </div>
        <div className="mt-8 text-xs text-slate-400 dark:text-slate-600 text-center">30-day money-back guarantee. Instant download.</div>
      </section>

      {/* Minimal FAQ */}
      <section className="w-full max-w-2xl mx-auto py-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          {[{
            q: "Is TrueAuth secure?",
            a: "Yes. Built with modern encryption, 2FA, and compliance in mind."
          }, {
            q: "Can I use my own UI?",
            a: "Absolutely. TrueAuth is headless and UI-agnostic."
          }, {
            q: "What tech stack?",
            a: "TypeScript, Next.js, PostgreSQL, Redis."
          }, {
            q: "Is there support?",
            a: "12 months included. Priority support for commercial license."
          }].map((item, i) => (
            <div key={i} className="rounded-lg bg-white/70 dark:bg-slate-900/70 p-4 shadow flex flex-col">
              <span className="font-semibold text-slate-800 dark:text-white mb-1">{item.q}</span>
              <span className="text-slate-600 dark:text-slate-300 text-sm">{item.a}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
