"use client";

export default function ScoreBar({ score, maxScore, color }: { score: number; maxScore: number; color: string }) {
  const percentage = (score / maxScore) * 100;
  return (
    <div className="score-bar">
      <div
        className="score-bar-fill animate-score-fill"
        style={{
          width: `${percentage}%`,
          background: color,
        }}
      />
    </div>
  );
}
