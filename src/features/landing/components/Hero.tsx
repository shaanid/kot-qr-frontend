import Image from "next/image";
import { ArrowRight } from "lucide-react";
import heroArt from "../../../../public/images/hero.jpg";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-7xl items-center px-6 py-14 sm:px-10 sm:py-16 lg:min-h-[calc(100vh-5.5rem)] lg:px-12 lg:py-20">
      <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6">
          <h1 className="animate-hero-reveal text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0f293a] sm:text-5xl lg:text-[3.75rem]">
            Where dining rooms{" "}
            <span className="text-[#0f766e]">flow effortlessly.</span>
          </h1>

          <p
            style={{ animationDelay: "110ms" }}
            className="animate-hero-reveal mt-6 max-w-md text-base leading-7 text-slate-600 sm:text-lg"
          >
            BRINE unites guest table QR ordering, real-time kitchen tickets, and
            floor staff coordination inside one calm, modern hospitality
            platform.
          </p>

          <div
            style={{ animationDelay: "210ms" }}
            className="animate-hero-reveal mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#workspaces"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(15,118,110,0.38)] ring-1 ring-[#0f766e] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#115e59] active:scale-[0.98]"
            >
              Choose Workspace
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#live-flow"
              className="rounded-lg border border-slate-200 bg-white/95 px-5 py-2.5 text-sm font-semibold text-[#0f293a] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white active:scale-[0.98]"
            >
              See how it works
            </a>
          </div>
        </div>

        {/* Right Watercolor — shifted slightly to the side for extra breathing room */}
        <div className="lg:col-span-6 lg:translate-x-6 xl:translate-x-10">
          <div
            style={{ animationDelay: "140ms" }}
            className="animate-art-reveal relative mx-auto aspect-square w-full max-w-md lg:mr-0 lg:max-w-[540px]"
          >
            <Image
              src={heroArt}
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
  );
}
