"use client";

import { useState, useCallback } from "react";
import ScoreBar from "./ScoreBar";
import ViralMeter from "./ViralMeter";
import { analyzePost, type AnalysisResult } from "../lib/analyzer";

export default function Analyzer() {
  const [postContent, setPostContent] = useState("");
  const [hasMedia, setHasMedia] = useState(false);
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = useCallback(() => {
    if (!postContent.trim()) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzePost(postContent, hasMedia, mediaType);
      setAnalysis(result);
      setIsAnalyzing(false);
    }, 800);
  }, [postContent, hasMedia, mediaType]);

  const charCount = postContent.length;
  const isOverLimit = charCount > 280;

  return (
    <div id="analyze" className="space-y-6 animate-slide-up">
      {/* Input Card */}
      <div className="card p-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-white/80 mb-2 font-geist">
            Your Post
          </label>
          <textarea
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder="Write your post here... Start with a strong hook!"
            className="input-field min-h-[150px]"
            maxLength={500}
          />
          <div className="flex justify-between items-center mt-2">
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasMedia}
                  onChange={(e) => setHasMedia(e.target.checked)}
                  className="w-4 h-4 rounded border-white/10 bg-white/5 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
                />
                <span className="text-sm text-white/70 font-geist">Has media</span>
              </label>
              {hasMedia && (
                <select
                  value={mediaType}
                  onChange={(e) => setMediaType(e.target.value as "image" | "video")}
                  className="text-sm bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-white/80 font-geist"
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              )}
            </div>
            <span
              className={`text-sm font-mono ${
                isOverLimit ? "text-red-500" : charCount > 240 ? "text-yellow-500" : "text-white/50"
              }`}
            >
              {charCount}/280
            </span>
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!postContent.trim() || isAnalyzing}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed font-geist"
        >
          {isAnalyzing ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Analyzing...
            </span>
          ) : (
            "Analyze Viral Score"
          )}
        </button>
      </div>

      {/* Results */}
      {analysis && (
        <div className="space-y-6 animate-slide-up">
          {/* Score Card */}
          <div className="card p-6">
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <div className="flex flex-col items-center gap-3">
                <ViralMeter score={analysis.overallScore} />
                {analysis.archetype && (
                  <div className="px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                    <span className="text-sm font-medium text-emerald-400 font-geist">
                      {analysis.archetype === "Reply Magnet" && "💬 "}
                      {analysis.archetype === "Share Trigger" && "🔄 "}
                      {analysis.archetype === "Dwell Maximizer" && "👁️ "}
                      {analysis.archetype}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex-1 space-y-4">
                <h3 className="text-lg font-semibold text-white/90 font-geist">Score Breakdown</h3>
                {analysis.breakdown.map((item) => (
                  <div key={item.category} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70 font-geist">{item.category}</span>
                      <span className="text-white/90 font-mono">
                        {item.score}/{item.maxScore}
                      </span>
                    </div>
                    <ScoreBar
                      score={item.score}
                      maxScore={item.maxScore}
                      color={
                        item.score / item.maxScore >= 0.7
                          ? "#22c55e"
                          : item.score / item.maxScore >= 0.4
                          ? "#3b82f6"
                          : "#ef4444"
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strengths & Improvements */}
          <div className="grid sm:grid-cols-2 gap-6">
            {analysis.strengths.length > 0 && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-white/90 mb-4 flex items-center gap-2 font-geist">
                  <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  Strengths
                </h3>
                <ul className="space-y-3">
                  {analysis.strengths.map((strength, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/70 font-geist">
                      <span className="text-green-500 mt-0.5">•</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {analysis.improvements.length > 0 && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-white/90 mb-4 flex items-center gap-2 font-geist">
                  <span className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </span>
                  Improvements
                </h3>
                <ul className="space-y-3">
                  {analysis.improvements.map((improvement, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/70 font-geist">
                      <span className="text-yellow-500 mt-0.5">→</span>
                      {improvement}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
