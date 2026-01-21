"use client";

import { HiLightningBolt } from "react-icons/hi";

export default function ViralMeter({ score }: { score: number }) {
  const getColor = () => {
    if (score >= 80) return "#22c55e";
    if (score >= 60) return "#3b82f6";
    if (score >= 40) return "#eab308";
    return "#ef4444";
  };

  const getLabel = () => {
    if (score >= 80) return (
      <span className="inline-flex items-center gap-1">
        EXPLOSIVE <HiLightningBolt className="w-4 h-4" />
      </span>
    );
    if (score >= 60) return "HIGH POTENTIAL";
    if (score >= 40) return "MODERATE";
    return "NEEDS WORK";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="12"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke={getColor()}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(score / 100) * 440} 440`}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 10px ${getColor()}80)`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-4xl font-bold font-geist"
            style={{ color: getColor() }}
          >
            {score}
          </span>
          <span className="text-xs text-white/50 uppercase tracking-wider font-geist">
            /100
          </span>
        </div>
      </div>
      <span
        className="text-sm font-semibold tracking-wide font-geist"
        style={{ color: getColor() }}
      >
        {getLabel()}
      </span>
    </div>
  );
}
