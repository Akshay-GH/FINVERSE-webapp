import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Wallet, Banknote } from "lucide-react";
import { TopNav } from "../Components/TopNav";
import { AuroraBackground } from "../Components/ui/aurora-background";
import { HoverEffect } from "../Components/ui/card-hover-effect";
import { motion } from "framer-motion";

export function Home() {
  return (
    <div className="min-h-screen bg-[var(--brand-surface)]">
      <TopNav showCta />

      <main className="relative overflow-hidden">
        <AuroraBackground className="pt-24 pb-20 md:pt-32 md:pb-32">
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center relative z-10"
          >
            <div className="flex-1 space-y-6">
              <span className="section-chip inline-flex items-center gap-2 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                Pay smart with Finverse
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-[var(--brand-deep)] md:text-5xl">
                Instant transfers, clean tracking, and a modern wallet you can
                trust.
              </h1>
              <p className="max-w-xl text-lg text-[var(--text-muted)]">
                Send money in seconds, keep balances up to date, and get a clean
                overview of your spending—all in one Paytm-inspired experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/signup" className="btn-primary px-6 py-3 text-sm">
                  Create free account
                </Link>
                <Link
                  to="/signin"
                  className="btn-secondary flex items-center gap-2 px-6 py-3 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  Sign in
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-wrap gap-6 text-sm font-semibold text-slate-600 pt-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[var(--brand-primary)]" />
                  Bank-grade security
                </div>
                <div className="flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-[var(--brand-primary)]" />
                  Smart balance tracking
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="surface-card relative overflow-hidden p-6 md:p-8 backdrop-blur-sm bg-white/70">
                <div className="absolute right-6 top-6 h-12 w-12 rounded-full bg-[var(--brand-primary)]/20 animate-pulse"></div>
                <p className="text-sm font-semibold text-slate-500">
                  Available balance
                </p>
                <p className="mt-2 text-3xl font-semibold text-[var(--brand-deep)]">
                  Rs 8,240.50
                </p>
                <div className="mt-8 grid gap-4">
                  {[
                    {
                      title: "Transfer to Raj",
                      amount: "- Rs 1,250",
                      label: "UPI transfer",
                    },
                    {
                      title: "Wallet top-up",
                      amount: "+ Rs 3,500",
                      label: "Auto reload",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm px-4 py-3 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500">{item.label}</p>
                      </div>
                      <p className="text-sm font-semibold text-slate-800">
                        {item.amount}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex items-center justify-between rounded-xl bg-[var(--brand-soft)]/80 backdrop-blur-sm px-4 py-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary-ink)]">
                      Smart insights
                    </p>
                    <p className="text-sm font-semibold text-slate-700">
                      You saved Rs 1,320 this month
                    </p>
                  </div>
                  <Banknote className="h-6 w-6 text-[var(--brand-primary)]" />
                </div>
              </div>
            </div>
          </motion.section>
        </AuroraBackground>

        <section className="mx-auto w-full max-w-6xl px-6 pb-8 pt-16">
          <div className="text-center mb-4">
            <h2 className="text-3xl font-semibold text-[var(--brand-deep)]">
              Everything you need
            </h2>
            <p className="text-[var(--text-muted)] mt-2">
              Powerful features to handle your daily transactions with ease.
            </p>
          </div>
          <HoverEffect
            items={[
              {
                title: "Instant payouts",
                description:
                  "Transfer to friends, vendors, and teams in seconds with zero confusion.",
              },
              {
                title: "Unified dashboard",
                description:
                  "Keep tabs on your balance, recipients, and transfers from one view.",
              },
              {
                title: "Security-first",
                description:
                  "Token-based authentication and proactive checks keep every move protected.",
              },
            ]}
          />
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="surface-card flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between bg-gradient-to-r from-white to-[var(--brand-soft)]">
            <div>
              <p className="text-sm font-semibold text-[var(--brand-primary-ink)]">
                Ready to move faster?
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[var(--brand-deep)]">
                Open your Finverse wallet in under two minutes.
              </h2>
            </div>
            <Link to="/signup" className="btn-primary px-6 py-3 text-sm">
              Get started
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
