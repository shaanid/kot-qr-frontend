import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/landing/Icons";
import { QookLandingSections } from "@/components/landing/QookLandingSections";
import watercolorHero from "../../public/images/watercolor-hero.jpg";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f7faf9] text-[#0f293a]">
      {/* Floating Paper-Glass Navbar */}
      <header className="sticky top-4 z-40 mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="paper-glass flex h-14 items-center justify-between rounded-full px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0f766e] text-xs font-bold text-white">
              Q
            </span>
            <span className="text-base font-bold tracking-tight text-[#0f766e]">
              QOOK
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-xs font-medium text-slate-600 sm:gap-8"
          >
            <a href="#live-flow" className="transition hover:text-[#0f766e]">
              How it works
            </a>
            <a href="#story" className="transition hover:text-[#0f766e]">
              Experience
            </a>
            <a href="#workspaces" className="transition hover:text-[#0f766e]">
              Workspaces
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        {/* Standard Full-Height Clean Grid Hero (zero overlap) */}
        <section className="mx-auto flex max-w-7xl items-center px-6 py-14 sm:px-10 sm:py-16 lg:min-h-[calc(100vh-5.5rem)] lg:px-12 lg:py-20">
          <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-6">
              <h1 className="text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0f293a] sm:text-5xl lg:text-[3.75rem]">
                Where dining rooms{" "}
                <span className="text-[#0f766e]">flow effortlessly.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-slate-600 sm:text-lg">
                QOOK unites guest table QR ordering, real-time kitchen tickets,
                and floor staff coordination inside one calm, modern
                hospitality platform.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#workspaces"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0f766e] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(15,118,110,0.45)] transition hover:bg-[#115e59]"
                >
                  Choose Workspace
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="#live-flow"
                  className="rounded-full border border-slate-200/90 bg-white/95 px-7 py-3.5 text-sm font-semibold text-[#0f293a] transition hover:bg-white"
                >
                  See how it works
                </a>
              </div>
            </div>

            {/* Right Watercolor — shifted slightly to the side for extra breathing room */}
            <div className="lg:col-span-6 lg:translate-x-6 xl:translate-x-10">
              <div className="relative mx-auto aspect-square w-full max-w-md lg:mr-0 lg:max-w-[540px]">
                <Image
                  src={watercolorHero}
                  alt="Minimalist coastal teal and navy watercolor illustration of a modern café counter and kitchen pass"
                  fill
                  sizes="(max-width: 1024px) 28rem, 540px"
                  className="object-cover object-[87%_50%] mix-blend-multiply"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <QookLandingSections />
      </main>
    </div>
  );
}
