import Image from "next/image";
import { STEPS, type StepId } from "../data";

export function StepPreview({ step }: { step: StepId }) {
  return (
    <div className="relative w-full">
      {/* Seamless watercolor stage — stacked for silky blur-dissolve crossfades */}
      <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:radial-gradient(closest-side_at_50%_50%,#000_60%,transparent_98%)]">
        {STEPS.map((item) => {
          const isActive = item.id === step;
          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive
                  ? "scale-100 opacity-100 blur-0"
                  : "pointer-events-none scale-[1.03] opacity-0 blur-[6px]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                loading="eager"
                className="object-contain mix-blend-multiply brightness-[1.04] contrast-[1.03]"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
