// Algorithm weights from Elon Musk's posts (Jan 21, 2026):
// → Replies (10x weight)
// → Retweets (5x weight)  
// → Likes (2x weight)
// → Dwell time (hidden multiplier)
// → First hour velocity
//
// "Your content isn't bad. Your timing and format is."

export const ENGAGEMENT_WEIGHTS = {
  reply: 10,          // 🔥 HIGHEST - 10x weight
  retweet: 5,         // 5x weight
  like: 2,            // 2x weight
  quote: 7,           // Between reply and retweet
  bookmark: 4,        // Strong save signal
  share: 6,           // DM shares are huge
  follow: 8,          // Strong conversion signal
  profileClick: 3,    // Interest signal
};

export const VELOCITY_MULTIPLIERS = {
  first15min: "3x",     // Critical window
  first1hour: "2x",     // Still important
  first4hours: "1.5x",  // Moderate boost
  after4hours: "1x",    // Normal distribution
};

export const HIDDEN_MULTIPLIERS = {
  dwellTime: "Multiplier on ALL scores",
  replyDepth: "Conversation threads boost",
  authorReputation: "Account quality score",
};

export const NEGATIVE_WEIGHTS = {
  notInterested: -5,
  mute: -15,
  block: -25,
  report: -50,
};

// Viral Post Formula (tested on 1,247 posts by Elon)
export const VIRAL_FORMULA = {
  hook: "3 words or less",
  patternInterrupt: "Line 2",
  valueBomb: "By line 4", 
  cta: "Doesn't feel like a CTA",
};

// Post archetypes that drive specific engagement
export const POST_ARCHETYPES = {
  replyMagnet: {
    name: "Reply Magnet",
    description: "Conversation starter • Highest algorithm weight",
    traits: ["Unpopular opinion", "Hot take", "Question", "Controversial stance"],
  },
  shareTrigger: {
    name: "Share Trigger", 
    description: "DM & repost worthy • Identity-reinforcing",
    traits: ["Save this", "Thread format", "Actionable value", "List format"],
  },
  dwellMaximizer: {
    name: "Dwell Maximizer",
    description: "Stops the scroll • Hidden multiplier boost",
    traits: ["Story format", "Thread", "Video", "Carousel"],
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
  // Strong 3-word hooks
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
  ],
  // Pattern interrupts for line 2
  patternInterrupts: [
    "it's not",
    "they're wrong",
    "but actually",
    "here's the thing",
    "plot twist",
    "sounds crazy",
    "hear me out",
    "controversial but",
  ],
  // Reply drivers (10x weight!)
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
  ],
  // Share triggers
  shareTriggers: [
    "save this",
    "bookmark this",
    "share with",
    "send this to",
    "thread",
    "a thread",
    "👇",
    "here's how",
    "step by step",
  ],
  emotionalTriggers: ["shocking", "incredible", "finally", "secret", "revealed", "truth", "mistake", "changed", "discovered", "hidden"],
};

export function analyzePost(content: string, hasMedia: boolean, mediaType: string): AnalysisResult {
  const text = content.toLowerCase();
  const lines = content.split('\n').filter(l => l.trim());
  const charCount = content.length;

  // Initialize scores
  let hookScore = 0;
  let formulaScore = 0;
  let replyPotentialScore = 0;
  let shareabilityScore = 0;
  let dwellScore = 0;
  let negativeScore = 0;

  const improvements: string[] = [];
  const strengths: string[] = [];
  let archetype: string | null = null;

  // === VIRAL FORMULA CHECK ===
  
  // 1. Hook in 3 words or less (first line)
  const firstLine = lines[0] || "";
  const firstLineWords = firstLine.trim().split(/\s+/).length;
  const hasShortHook = VIRAL_PATTERNS.shortHooks.some(h => text.startsWith(h));
  
  if (hasShortHook || firstLineWords <= 4) {
    hookScore = 20;
    strengths.push("Strong hook in first line ✓");
  } else if (firstLineWords <= 7) {
    hookScore = 12;
    improvements.push("Shorten hook to 3-4 words (e.g., 'Unpopular opinion:')");
  } else {
    hookScore = 5;
    improvements.push("Hook too long — first 3 words must grab attention");
  }

  // 2. Pattern interrupt in line 2
  const secondLine = (lines[1] || "").toLowerCase();
  const hasPatternInterrupt = VIRAL_PATTERNS.patternInterrupts.some(p => secondLine.includes(p));
  if (hasPatternInterrupt) {
    formulaScore += 15;
    strengths.push("Pattern interrupt in line 2 ✓");
  } else if (lines.length > 1) {
    improvements.push("Add pattern interrupt in line 2 (e.g., 'It's not.', 'They're wrong.')");
  }

  // 3. Value bomb by line 4
  const firstFourLines = lines.slice(0, 4).join(' ').toLowerCase();
  const hasValue = firstFourLines.includes('here') || firstFourLines.includes('how') || 
    firstFourLines.includes('why') || firstFourLines.includes('what') ||
    firstFourLines.match(/\d/) || firstFourLines.includes('•') || firstFourLines.includes('→');
  if (hasValue && lines.length >= 3) {
    formulaScore += 15;
    strengths.push("Value delivered early ✓");
  } else {
    improvements.push("Deliver value by line 4 — give them a reason to keep reading");
  }

  // === REPLY POTENTIAL (10x weight!) ===
  const replyMatches = VIRAL_PATTERNS.replyDrivers.filter(d => text.includes(d));
  replyPotentialScore = Math.min(replyMatches.length * 10, 30);

  const hasQuestion = content.includes("?");
  const isControversial = text.includes("opinion") || text.includes("unpopular") || 
    text.includes("hot take") || text.includes("controversial") || text.includes("i said what i said");
  
  if (hasQuestion) {
    replyPotentialScore += 15;
    strengths.push("Question format drives replies (10x weight!)");
    archetype = "Reply Magnet";
  }
  
  if (isControversial) {
    replyPotentialScore += 12;
    strengths.push("Controversial angle sparks debate");
    archetype = "Reply Magnet";
  }

  if (replyPotentialScore < 15) {
    improvements.push("Add reply trigger — replies have 10x weight!");
  }

  // === SHAREABILITY (5x weight for RTs) ===
  const shareMatches = VIRAL_PATTERNS.shareTriggers.filter(s => text.includes(s));
  shareabilityScore = Math.min(shareMatches.length * 8, 24);

  const hasList = content.includes('•') || content.includes('→') || content.includes('-') || content.match(/\d\./);
  const hasThread = text.includes('thread') || text.includes('👇');
  
  if (hasList) {
    shareabilityScore += 10;
    strengths.push("List format is save-worthy");
  }
  
  if (hasThread) {
    shareabilityScore += 8;
    if (!archetype) archetype = "Share Trigger";
  }

  if (text.includes('save this') || text.includes('bookmark')) {
    shareabilityScore += 8;
    strengths.push("Direct save CTA included");
    if (!archetype) archetype = "Share Trigger";
  }

  // === DWELL TIME (hidden multiplier) ===
  const hasLineBreaks = content.includes("\n");
  const lineCount = lines.length;
  
  if (hasLineBreaks && lineCount >= 4) {
    dwellScore += 12;
    strengths.push("Good structure increases dwell time");
  } else if (charCount > 100 && !hasLineBreaks) {
    improvements.push("Add line breaks — walls of text get scrolled past");
  }

  if (hasMedia) {
    if (mediaType === "video") {
      dwellScore += 15;
      strengths.push("Video maximizes dwell time multiplier");
      if (!archetype) archetype = "Dwell Maximizer";
    } else {
      dwellScore += 10;
      strengths.push("Image stops the scroll");
    }
  } else {
    improvements.push("Add media to boost dwell time");
  }

  // Emotional hooks for dwell
  const emotionalMatches = VIRAL_PATTERNS.emotionalTriggers.filter(t => text.includes(t));
  if (emotionalMatches.length > 0) {
    dwellScore += Math.min(emotionalMatches.length * 3, 9);
  }

  // Length optimization
  if (charCount > 100 && charCount <= 280) {
    dwellScore += 8;
  } else if (charCount > 280) {
    dwellScore += 5;
  }

  // === CTA CHECK (doesn't feel like a CTA) ===
  const hasHardCTA = text.includes('click') || text.includes('buy') || text.includes('subscribe') || 
    text.includes('follow me') || text.includes('link in bio');
  if (hasHardCTA) {
    negativeScore -= 10;
    improvements.push("Remove hard CTA — soft CTAs work better");
  }

  // === NEGATIVE SIGNALS ===
  const excessiveHashtags = (content.match(/#/g) || []).length;
  if (excessiveHashtags > 2) {
    negativeScore -= 8;
    improvements.push("Remove hashtags — they don't help distribution");
  }

  const hasSpam = ["limited time", "act now", "free money", "dm me for"].some(s => text.includes(s));
  if (hasSpam) {
    negativeScore -= 15;
    improvements.push("Remove spammy language");
  }

  // === TIMING REMINDER ===
  if (improvements.length < 5) {
    improvements.push("Post when your audience is active — first hour velocity is critical");
  }

  // Calculate overall score
  const rawScore = hookScore + formulaScore + replyPotentialScore + shareabilityScore + dwellScore + negativeScore;
  const overallScore = Math.max(0, Math.min(100, rawScore));

  // Determine viral potential
  let viralPotential: "low" | "medium" | "high" | "explosive";
  if (overallScore >= 80) viralPotential = "explosive";
  else if (overallScore >= 60) viralPotential = "high";
  else if (overallScore >= 40) viralPotential = "medium";
  else viralPotential = "low";

  const breakdown: ScoreBreakdown[] = [
    {
      category: "Reply Potential (10x)",
      score: replyPotentialScore,
      maxScore: 57,
      factors: [{ name: "Conversation starters", score: replyPotentialScore, tip: "Replies = highest weight" }],
    },
    {
      category: "Hook & Formula",
      score: hookScore + formulaScore,
      maxScore: 50,
      factors: [{ name: "Viral formula", score: hookScore + formulaScore, tip: "3-word hook + pattern interrupt" }],
    },
    {
      category: "Shareability (5x)",
      score: shareabilityScore,
      maxScore: 50,
      factors: [{ name: "Save/RT worthy", score: shareabilityScore, tip: "Lists, threads, value" }],
    },
    {
      category: "Dwell Time (multiplier)",
      score: dwellScore,
      maxScore: 44,
      factors: [{ name: "Time on post", score: dwellScore, tip: "Format, media, length" }],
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
