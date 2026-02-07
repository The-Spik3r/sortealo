import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  PartyPopper,
  Shield,
  Trophy,
  Unlock,
  UserPlus,
  Users,
  Zap,
  FilePenLine,
} from "lucide-react";

export default function Home() {
  return (
    <div className="text-[#111518] dark:text-white antialiased">
      <main className="mx-auto max-w-[1280px]">
        <section className="px-6 py-12 lg:px-10 md:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                <BadgeCheck className="size-4" aria-hidden="true" />
                No Account Required
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-[#111518] dark:text-white md:text-6xl">
                  Create your online raffle{" "}
                  <span className="text-primary">in seconds</span>
                </h1>
                <p className="max-w-[540px] text-lg leading-relaxed text-gray-600 dark:text-gray-400 md:text-xl">
                  The simplest and most transparent way to pick winners for your social media giveaways. Trusted by 50,000+ creators.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  className="flex h-14 items-center justify-center gap-2 rounded-xl bg-primary px-8 text-lg font-bold text-white shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  href="/create"
                >
                  <span>Create a raffle</span>
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
                <button className="flex h-14 items-center justify-center rounded-xl border border-gray-200 bg-white px-8 text-lg font-bold transition-all hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                  See demo
                </button>
              </div>
            </div>
            <div className="relative">
              <div
                className="aspect-[4/3] w-full rounded-2xl bg-cover bg-center bg-no-repeat shadow-2xl"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD2k5-xY81Fq67NhX1oJl3cj6FndalWzWbocwanIuZUEcpv8VPthF5t8QKoAoQw_l98fLFXybEEFxvJpe10LXqqg8C425iCbs5yM16vOBuOGZXklf_4N3v5lJ32GJsjaaKpyz_d3tXlr130o-eaW-bZ7G8uiCfNt5Dfa14CHKypHOjOyWEVV-3lXor2QNWnIh3YYEQ3VcbCfOH64pVbPSXbb9as-Bp5Ur9rCFH_UpVhk_1vPMFPVvqkb0qdvBR_wQLjDU_0E16MTg')",
                }}
              />
              <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800 sm:block">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Unlock className="size-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Trust Factor</p>
                    <p className="text-lg font-bold">100% Registration Free</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-10 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <Shield className="size-8 text-primary" aria-hidden="true" />
              <div>
                <h4 className="font-bold">Fair &amp; Verified</h4>
                <p className="text-sm text-gray-500">Public certificates for every draw</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <Zap className="size-8 text-primary" aria-hidden="true" />
              <div>
                <h4 className="font-bold">Instant Setup</h4>
                <p className="text-sm text-gray-500">No forms or credit cards required</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <Users className="size-8 text-primary" aria-hidden="true" />
              <div>
                <h4 className="font-bold">Social Ready</h4>
                <p className="text-sm text-gray-500">Works with Instagram, TikTok &amp; more</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-10" id="how-it-works">
          <div className="mb-16 flex flex-col items-center gap-4 text-center">
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              Start your giveaway in 3 simple steps
            </h2>
            <p className="max-w-[600px] text-lg text-gray-600 dark:text-gray-400">
              Sortealo makes it easy for influencers and businesses to run fair draws without the technical headache.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="group relative">
              <div className="flex flex-col gap-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-xl shadow-gray-200/50 transition-all duration-300 hover:border-primary/50 dark:border-gray-700 dark:bg-gray-800 dark:shadow-none">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <FilePenLine className="size-7" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-sm font-bold uppercase tracking-widest text-primary">Step 01</span>
                  <h3 className="mt-1 text-2xl font-extrabold">Create</h3>
                  <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
                    Define your prize, date of the draw, and basic rules in our simple, intuitive editor.
                  </p>
                </div>
              </div>
            </div>
            <div className="group relative">
              <div className="flex flex-col gap-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-xl shadow-gray-200/50 transition-all duration-300 hover:border-primary/50 dark:border-gray-700 dark:bg-gray-800 dark:shadow-none">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <UserPlus className="size-7" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-sm font-bold uppercase tracking-widest text-primary">Step 02</span>
                  <h3 className="mt-1 text-2xl font-extrabold">Add</h3>
                  <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
                    Paste your participant lists or import directly from your Instagram, TikTok, or YouTube posts.
                  </p>
                </div>
              </div>
            </div>
            <div className="group relative">
              <div className="flex flex-col gap-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-xl shadow-gray-200/50 transition-all duration-300 hover:border-primary/50 dark:border-gray-700 dark:bg-gray-800 dark:shadow-none">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Trophy className="size-7" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-sm font-bold uppercase tracking-widest text-primary">Step 03</span>
                  <h3 className="mt-1 text-2xl font-extrabold">Draw</h3>
                  <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
                    Click a button and generate a public, shareable certificate for your winner to prove transparency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 lg:px-10">
          <div className="relative flex w-full flex-col items-center gap-8 overflow-hidden rounded-[2rem] bg-primary p-8 text-center text-white md:p-16">
            <div className="absolute right-0 top-0 p-8 opacity-10">
              <PartyPopper className="size-40" aria-hidden="true" />
            </div>
            <h2 className="relative z-10 max-w-[700px] text-3xl font-black md:text-5xl">
              Ready to run your most transparent raffle yet?
            </h2>
            <p className="relative z-10 max-w-[500px] text-lg text-white/80 md:text-xl">
              Join thousands of creators who trust Sortealo for their giveaways. No strings attached.
            </p>
            <Link
              className="relative z-10 rounded-xl bg-white px-12 py-4 text-xl font-extrabold text-primary shadow-xl transition-all hover:bg-gray-100"
              href="/create"
            >
              Get Started Now
            </Link>
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-gray-100 bg-white px-6 py-12 dark:border-gray-800 dark:bg-background-dark lg:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-primary">
              <span className="font-extrabold">Sortealo</span>
            </div>
            <p className="max-w-[300px] text-sm text-gray-500">
              The world&apos;s simplest raffle tool for creators and brands. Transparent, fast, and free to start.
            </p>
          </div>
          <div className="flex flex-wrap gap-8 md:gap-16">
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-bold uppercase tracking-widest">Platform</h4>
              <a className="text-sm text-gray-500 hover:text-primary" href="#">
                How it works
              </a>
              <a className="text-sm text-gray-500 hover:text-primary" href="#">
                Social Import
              </a>
              <a className="text-sm text-gray-500 hover:text-primary" href="#">
                Public Draws
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-bold uppercase tracking-widest">Legal</h4>
              <a className="text-sm text-gray-500 hover:text-primary" href="#">
                Privacy Policy
              </a>
              <a className="text-sm text-gray-500 hover:text-primary" href="#">
                Terms of Service
              </a>
              <a className="text-sm text-gray-500 hover:text-primary" href="#">
                Disclaimer
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[1280px] border-t border-gray-100 pt-8 text-center text-xs text-gray-400 md:text-left dark:border-gray-800">
          © 2024 Sortealo Inc. All rights reserved. Sortealo is not affiliated with Instagram, Facebook, or TikTok. Please check local regulations regarding raffles and contests in your jurisdiction.
        </div>
      </footer>
    </div>
  );
}
