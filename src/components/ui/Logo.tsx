import Image from "next/image";
import logoImg from "../../../public/images/logo.svg";

interface BrineLogoProps {
  size?: "sm" | "md";
  showWordmark?: boolean;
}

export function BrineLogo({
  size = "md",
  showWordmark = true,
}: BrineLogoProps) {
  const iconSize = size === "sm" ? "h-8 w-8" : "h-11 w-11";
  const textSize = size === "sm" ? "text-base" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`relative shrink-0 ${iconSize}`}>
        <Image
          src={logoImg}
          alt="BRINE logo"
          fill
          sizes="48px"
          className="object-contain"
          priority
        />
      </span>
      {showWordmark && (
        <span
          className={`font-bold tracking-[0.04em] text-black ${textSize}`}
        >
          BRINE
        </span>
      )}
    </span>
  );
}
