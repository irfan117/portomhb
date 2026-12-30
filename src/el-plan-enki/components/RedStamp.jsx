import React from "react";

export function RedStamp({
  text = "CLASSIFIED",
  subtext = "",
  rotation = -4,
  variant = "danger",
  className = "",
}) {
  const getVariantStyles = () => {
    switch (variant) {
      case "verified":
        return "border-3 border-double border-[#A71920] text-[#A71920] bg-[#A71920]/10";
      case "cream":
        return "border-2 border-dashed border-[#A71920] text-[#A71920] bg-transparent";
      case "dark":
        return "border-2 border-solid border-[#ff3b45] text-[#ff3b45] bg-[#101010]/80";
      default:
        return "border-2 border-dashed border-[#A71920] text-[#A71920] bg-[#A71920]/5";
    }
  };

  return (
    <div
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`inline-flex flex-col items-center justify-center px-3 py-1 font-mono tracking-widest uppercase select-none transition-transform hover:scale-105 duration-200 shadow-sm ${getVariantStyles()} ${className}`}
    >
      <span className="font-bold text-sm sm:text-base tracking-[0.2em]">{text}</span>
      {subtext && (
        <span className="text-[9px] tracking-[0.25em] opacity-80 mt-0.5">
          {subtext}
        </span>
      )}
    </div>
  );
}
