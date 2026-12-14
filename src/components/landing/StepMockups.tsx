import Image, { type StaticImageData } from "next/image";
import watercolorStepCook from "../../../public/images/watercolor-step-cook.jpg";
import watercolorStepOrder from "../../../public/images/watercolor-step-order.jpg";
import watercolorStepScan from "../../../public/images/watercolor-step-scan.jpg";
import watercolorStepServe from "../../../public/images/watercolor-step-serve.jpg";

export type StepId = "scan" | "order" | "cook" | "serve";

interface StepVisual {
  src: StaticImageData;
  alt: string;
}

const STEP_VISUALS: Record<StepId, StepVisual> = {
  scan: {
    src: watercolorStepScan,
    alt: "Minimalist coastal watercolor illustration of a guest scanning a tabletop QR stand with a smartphone beside a glass of mint water",
  },
  order: {
    src: watercolorStepOrder,
    alt: "Minimalist coastal watercolor illustration of a smartphone displaying a digital bistro menu beside ceramic tasting bowls and a citrus spritz",
  },
  cook: {
    src: watercolorStepCook,
    alt: "Minimalist coastal watercolor illustration of a modern kitchen pass with coastal teal and navy order tickets on a rail and a steaming skillet",
  },
  serve: {
    src: watercolorStepServe,
    alt: "Minimalist coastal watercolor illustration of a server placing two freshly plated bistro dishes onto a sunlit dining table",
  },
};

const STEP_ORDER: StepId[] = ["scan", "order", "cook", "serve"];

export function StepStage({ step }: { step: StepId }) {
  return (
    <div className="relative w-full">
      {/* Seamless watercolor stage — stacked for instant, flicker-free crossfades */}
      <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:radial-gradient(closest-side_at_50%_50%,#000_60%,transparent_98%)]">
        {STEP_ORDER.map((id) => {
          const item = STEP_VISUALS[id];
          const isActive = id === step;
          return (
            <div
              key={id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-500 ease-out ${
                isActive
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-[0.985] opacity-0"
              }`}
            >
              <Image
                src={item.src}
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
