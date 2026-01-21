// X Algorithm Insights - Based on 10+ hours studying the open-sourced code
// 
// The X For You feed is powered by a Grok-based transformer model (LLM for recommendations)
// It doesn't judge posts - it PREDICTS human behavior:
// - Will someone reply?
// - Will they dwell?
// - Will they save it?
// - Will they mute or block it?
//
// "X is no longer a stage. It is a room. The algorithm rewards presence, not performance."

// TRUE ENGAGEMENT HIERARCHY from the weighted scorer logic
export const ENGAGEMENT_HIERARCHY = [
  { action: "Reply + Your Response", weight: "HIGHEST", description: "Proves attention, dwell time, human interaction", icon: "reply" },
  { action: "Bookmark / Private Share", weight: "ELITE", description: "High-intent action - 'has future value'", icon: "bookmark" },
  { action: "Like", weight: "GOOD", description: "Appreciation signal", icon: "like" },
  { action: "Repost", weight: "GOOD", description: "Amplification", icon: "repost" },
  { action: "Scroll Past", weight: "NEUTRAL", description: "No engagement", icon: "scroll" },
  { action: "Mute", weight: "BRUTAL", description: "Suppresses reach for weeks", icon: "mute" },
  { action: "Block", weight: "BRUTAL", description: "Strongest negative signal", icon: "block" },
];

// Numeric weights for scoring
export const ENGAGEMENT_WEIGHTS = {
  replyWithResponse: 50,   // Reply + your response = dozens of likes
  bookmark: 25,            // High-intent "future value" signal
  dmShare: 25,             // "Socially valuable" signal
  like: 5,                 // Basic appreciation
  repost: 8,               // Amplification
  quote: 15,               // Engagement + amplification
  follow: 20,              // Strong conversion
  profileClick: 3,         // Interest signal
};

export const NEGATIVE_WEIGHTS = {
  scrollPast: -1,          // Immediate downgrade
  notInterested: -10,      // Clear negative signal
  mute: -30,               // Brutal - suppresses for weeks
  block: -50,              // Strongest negative
  report: -100,            // Account-level impact
};

// The algorithm remembers negative patterns
export const ALGORITHM_MEMORY = {
  mutes: "Can suppress reach for weeks",
  blocks: "Far more weight than unfollows",
  patterns: "One annoying pattern repeated = long-term suppression",
};

// Author Diversity Logic - posting frequency matters
export const AUTHOR_DIVERSITY = {
  rule: "Each new post slightly decays the next one",
  impact: "Posting many times in short window REDUCES visibility",
  optimal: "Quality beats quantity, but conversation beats both",
};

// Topic Clusters - stay in your lane
export const TOPIC_CLUSTERS = {
  rule: "System groups users into topic clusters",
  drift: "Drifting between topics = AI loses confidence in who to show posts to",
  result: "Distribution collapses when you confuse the AI",
};

// Feed Sources
export const FEED_SOURCES = {
  inNetwork: "Posts from people you follow - fast, fresh, familiar",
  outOfNetwork: "ML-discovered posts from global pool - how strangers go viral",
  truth: "Being followed doesn't guarantee reach. Engagement does.",
};

export const VIRAL_FORMULA = {
  hook: "3 words or less",
  patternInterrupt: "Line 2",
  valueBomb: "By line 4", 
  cta: "Doesn't feel like a CTA",
};

export const POST_ARCHETYPES = {
  replyMagnet: {
    name: "Reply Magnet",
    description: "Conversation starter - highest algorithm weight",
    traits: ["Unpopular opinion", "Hot take", "Question", "Controversial stance"],
  },
  dwellMaximizer: {
    name: "Dwell Maximizer", 
    description: "Stops the scroll - dwell time is KING",
    traits: ["Thread format", "Video", "Story", "Worth reading twice"],
  },
  saveWorthy: {
    name: "Save Worthy",
    description: "Elite signal - 'has future value'",
    traits: ["Actionable advice", "Reference material", "Lists", "Frameworks"],
  },
};

export interface ScoreBreakdown {
  category: string;
  score: number;
  maxScore: number;
  factors: { name: string; score: number; tip: string }[];
}

export interface AnalysisResult {
  overallScore: number;
  viralPotential: "low" | "medium" | "high" | "explosive";
  breakdown: ScoreBreakdown[];
  improvements: string[];
  strengths: string[];
  archetype: string | null;
}

// Viral content patterns
const VIRAL_PATTERNS = {
  shortHooks: [
    "unpopular opinion:",
    "hot take:",
    "truth bomb:",
    "stop doing",
    "nobody talks",
    "here's why",
    "the truth:",
    "real talk:",
    "harsh truth:",
    "let's discuss:",
    "i spent",
    "after studying",
  ],
  patternInterrupts: [
    "it's not",
    "they're wrong",
    "but actually",
    "here's the thing",
    "plot twist",
    "sounds crazy",
    "hear me out",
    "controversial but",
    "the real system",
    "the truth is",
  ],
  // Reply drivers - what makes people RESPOND
  replyDrivers: [
    "what's your",
    "agree?",
    "thoughts?",
    "who else",
    "change my mind",
    "prove me wrong",
    "am i wrong",
    "what would you",
    "how do you",
    "and i said what i said",
    "do you agree",
  ],
  // Save triggers - what makes content "worth saving"
  saveTriggers: [
    "save this",
    "bookmark this",
    "here is what",
    "here's what",
    "step by step",
    "the complete",
    "everything you need",
    "framework",
    "playbook",
    "guide to",
  ],
  // Dwell time boosters
  dwellBoosters: [
    "thread",
    "a thread",
    "let me explain",
    "here's how",
    "breakdown",
    "deep dive",
    "the full story",
  ],
};

export function analyzePost(content: string, hasMedia: boolean, mediaType: string): AnalysisResult {
  const text = content.toLowerCase();
  const lines = content.split('\n').filter(l => l.trim());
  const charCount = content.length;

  // Initialize scores
  let replyPotentialScore = 0;
  let dwellTimeScore = 0;
  let saveWorthyScore = 0;
  let hookScore = 0;
  let nicheScore = 15; // Base score - we assume user is in their niche
  let negativeScore = 0;

  const improvements: string[] = [];
  const strengths: string[] = [];
  let archetype: string | null = null;

  // === REPLY POTENTIAL (Reply + Response = HIGHEST value) ===
  const replyMatches = VIRAL_PATTERNS.replyDrivers.filter(d => text.includes(d));
  replyPotentialScore = Math.min(replyMatches.length * 8, 24);

  const hasQuestion = content.includes("?");
  const isControversial = text.includes("opinion") || text.includes("unpopular") || 
    text.includes("hot take") || text.includes("controversial") || text.includes("i said what i said");
  
  if (hasQuestion) {
    replyPotentialScore += 15;
    strengths.push("Question format drives replies (Reply + Response = HIGHEST weight)");
    archetype = "Reply Magnet";
  }
  
  if (isControversial) {
    replyPotentialScore += 12;
    strengths.push("Controversial angle sparks conversation");
    archetype = "Reply Magnet";
  }

  // Check for conversation-starting format
  const invitesResponse = text.includes("let me know") || text.includes("tell me") || 
    text.includes("share your") || text.includes("drop a");
  if (invitesResponse) {
    replyPotentialScore += 8;
  }

  if (replyPotentialScore < 15) {
    improvements.push("Add reply trigger - Reply + Your Response = HIGHEST algorithm weight");
  }

  // === DWELL TIME (King of signals - if they scroll past, nothing else matters) ===
  const dwellMatches = VIRAL_PATTERNS.dwellBoosters.filter(d => text.includes(d));
  dwellTimeScore = Math.min(dwellMatches.length * 6, 18);

  // Line breaks and formatting
  const hasLineBreaks = content.includes("\n");
  const lineCount = lines.length;
  
  if (hasLineBreaks && lineCount >= 4) {
    dwellTimeScore += 12;
    strengths.push("Good structure increases dwell time (scroll-stoppers win)");
  } else if (charCount > 100 && !hasLineBreaks) {
    improvements.push("Add line breaks - walls of text get scrolled past (instant downgrade)");
  }

  // Media boost for dwell
  if (hasMedia) {
    if (mediaType === "video") {
      dwellTimeScore += 18;
      strengths.push("Video stops the scroll - dwell time is KING");
      if (!archetype) archetype = "Dwell Maximizer";
    } else {
      dwellTimeScore += 10;
      strengths.push("Image increases stopping power");
    }
  }

  // Thread format
  const isThread = text.includes("thread") || text.includes("let me explain") || text.includes("breakdown");
  if (isThread) {
    dwellTimeScore += 10;
    strengths.push("Thread format = more dwell time = higher score");
    if (!archetype) archetype = "Dwell Maximizer";
  }

  // Length check
  if (charCount > 100 && charCount <= 280) {
    dwellTimeScore += 8;
  } else if (charCount > 280) {
    dwellTimeScore += 5;
  } else if (charCount < 50) {
    improvements.push("Too short - give people a reason to stop and read");
  }

  if (dwellTimeScore < 15) {
    improvements.push("Dwell time is KING - if they scroll past, nothing else matters");
  }

  // === SAVE WORTHY (Bookmarks & DM shares = elite signals) ===
  const saveMatches = VIRAL_PATTERNS.saveTriggers.filter(s => text.includes(s));
  saveWorthyScore = Math.min(saveMatches.length * 8, 24);

  const hasList = content.includes('•') || content.includes('→') || content.includes('-') || content.match(/\d\./);
  const hasFramework = text.includes("framework") || text.includes("playbook") || text.includes("system") || text.includes("steps");
  
  if (hasList) {
    saveWorthyScore += 10;
    strengths.push("List format = save-worthy content");
  }
  
  if (hasFramework) {
    saveWorthyScore += 8;
    strengths.push("Framework/system = 'has future value' (elite signal)");
    if (!archetype) archetype = "Save Worthy";
  }

  if (text.includes('save this') || text.includes('bookmark')) {
    saveWorthyScore += 6;
    if (!archetype) archetype = "Save Worthy";
  }

  // === HOOK STRENGTH ===
  const hasShortHook = VIRAL_PATTERNS.shortHooks.some(h => text.startsWith(h));
  const firstLine = lines[0] || "";
  const firstLineWords = firstLine.trim().split(/\s+/).length;
  
  if (hasShortHook) {
    hookScore = 18;
    strengths.push("Strong hook detected");
  } else if (firstLineWords <= 5) {
    hookScore = 12;
  } else {
    hookScore = 5;
    improvements.push("Shorten hook - first 3-5 words must stop the scroll");
  }

  // Pattern interrupt check
  const secondLine = (lines[1] || "").toLowerCase();
  const hasPatternInterrupt = VIRAL_PATTERNS.patternInterrupts.some(p => secondLine.includes(p));
  if (hasPatternInterrupt) {
    hookScore += 8;
    strengths.push("Pattern interrupt keeps attention");
  }

  // === NEGATIVE SIGNALS CHECK ===
  // Hard CTAs (algorithm doesn't reward performance)
  const hasHardCTA = text.includes('click') || text.includes('buy') || text.includes('subscribe') || 
    text.includes('follow me') || text.includes('link in bio') || text.includes('dm me');
  if (hasHardCTA) {
    negativeScore -= 15;
    improvements.push("Remove hard CTA - algorithm rewards presence, not performance");
  }

  // Hashtag spam
  const hashtagCount = (content.match(/#/g) || []).length;
  if (hashtagCount > 2) {
    negativeScore -= 8;
    improvements.push("Remove hashtags - they don't help distribution");
  }

  // Spam patterns (things that get muted/blocked)
  const hasSpam = ["limited time", "act now", "free money", "dm for", "link below"].some(s => text.includes(s));
  if (hasSpam) {
    negativeScore -= 20;
    improvements.push("Remove spammy language - mutes suppress reach for WEEKS");
  }

  // === NICHE/TOPIC CLUSTER CHECK ===
  // We can't really detect this, but we can remind the user
  if (improvements.length < 5) {
    improvements.push("Stay in your niche - drifting confuses the AI and kills distribution");
  }

  // === CALCULATE FINAL SCORE ===
  const rawScore = replyPotentialScore + dwellTimeScore + saveWorthyScore + hookScore + nicheScore + negativeScore;
  const overallScore = Math.max(0, Math.min(100, rawScore));

  // Determine viral potential
  let viralPotential: "low" | "medium" | "high" | "explosive";
  if (overallScore >= 80) viralPotential = "explosive";
  else if (overallScore >= 60) viralPotential = "high";
  else if (overallScore >= 40) viralPotential = "medium";
  else viralPotential = "low";

  const breakdown: ScoreBreakdown[] = [
    {
      category: "Reply Potential",
      score: replyPotentialScore,
      maxScore: 59,
      factors: [{ name: "Conversation triggers", score: replyPotentialScore, tip: "Reply + Response = HIGHEST" }],
    },
    {
      category: "Dwell Time",
      score: dwellTimeScore,
      maxScore: 56,
      factors: [{ name: "Scroll-stopping power", score: dwellTimeScore, tip: "If they scroll past, you're downgraded" }],
    },
    {
      category: "Save Worthy",
      score: saveWorthyScore,
      maxScore: 48,
      factors: [{ name: "Future value", score: saveWorthyScore, tip: "Bookmarks & shares = elite signals" }],
    },
    {
      category: "Hook & Format",
      score: hookScore,
      maxScore: 26,
      factors: [{ name: "Attention capture", score: hookScore, tip: "Stop the scroll in 3-5 words" }],
    },
  ];

  return {
    overallScore,
    viralPotential,
    breakdown,
    improvements: improvements.slice(0, 5),
    strengths: strengths.slice(0, 5),
    archetype,
  };
}
