"use client";

import { HiLink } from "react-icons/hi";

const BANGER_IDEAS = [
  {
    template: "I spent [TIME] studying [TOPIC]. Here's what 99% of people get wrong:",
    category: "Educational Thread",
    viralScore: 92,
  },
  {
    template: "Unpopular opinion: [CONTROVERSIAL TAKE]\n\nBut here's why it matters:",
    category: "Hot Take",
    viralScore: 88,
  },
  {
    template: "[NUMBER] [TOPIC] lessons that took me [YEARS] years to learn:\n\n",
    category: "Listicle Thread",
    viralScore: 85,
    isThread: true,
  },
  {
    template: "The difference between [THING A] and [THING B]:\n\n[THING A]: [Description]\n[THING B]: [Description]\n\nMost people choose wrong.",
    category: "Comparison",
    viralScore: 82,
  },
  {
    template: "I made $[AMOUNT] in [TIME] doing [THING].\n\nHere's the exact playbook (save this):",
    category: "Success Story",
    viralScore: 90,
  },
  {
    template: "Stop [COMMON MISTAKE].\n\nStart [BETTER ALTERNATIVE].\n\nHere's why:",
    category: "Advice",
    viralScore: 84,
  },
  {
    template: "[FAMOUS PERSON] said something in [YEAR] that changed how I think about [TOPIC]:\n\n\"[QUOTE]\"",
    category: "Quote Analysis",
    viralScore: 79,
  },
  {
    template: "Everyone's talking about [TRENDING TOPIC].\n\nBut nobody's talking about [RELATED INSIGHT].\n\nHere's what you're missing:",
    category: "Trend Analysis",
    viralScore: 87,
  },
  {
    template: "I asked [NUMBER] [EXPERTS/PEOPLE] one question:\n\n\"[QUESTION]\"\n\nTheir answers surprised me:",
    category: "Research Thread",
    viralScore: 86,
  },
  {
    template: "The [TOPIC] playbook that [COMPANY/PERSON] used to [ACHIEVEMENT]:\n\n(Thread)",
    category: "Case Study",
    viralScore: 83,
  },
];

export default function Ideas() {
  return (
    <div id="ideas" className="space-y-4 animate-slide-up">
      <p className="text-center text-white/70 mb-6 font-geist">
        Copy these templates and customize for your niche. Higher score = higher viral potential.
      </p>
      {BANGER_IDEAS.map((idea, i) => (
        <div
          key={i}
          className="card p-5 group cursor-pointer hover:border-white/20 transition-colors"
          onClick={() => {
            navigator.clipboard.writeText(idea.template);
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="tag font-geist">{idea.category}</span>
                <span
                  className={`tag font-geist ${
                    idea.viralScore >= 85
                      ? "tag-success"
                      : idea.viralScore >= 80
                      ? "tag-warning"
                      : ""
                  }`}
                >
                  {idea.viralScore}% viral
                </span>
              </div>
              <p className="text-white/90 font-mono text-sm whitespace-pre-wrap font-geist">
                {idea.template}
                {(idea as any).isThread && (
                  <span className="inline-flex items-center gap-1 ml-1">
                    <HiLink className="w-4 h-4" />
                  </span>
                )}
              </p>
            </div>
            <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white/10 rounded-lg">
              <svg className="w-5 h-5 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>
          <p className="text-xs text-white/50 mt-3 opacity-0 group-hover:opacity-100 transition-opacity font-geist">
            Click to copy template
          </p>
        </div>
      ))}
    </div>
  );
}
