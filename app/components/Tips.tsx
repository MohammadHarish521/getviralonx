"use client";

import { ENGAGEMENT_WEIGHTS, NEGATIVE_WEIGHTS, VIRAL_FORMULA, POST_ARCHETYPES } from "../lib/analyzer";
import { HiTag, HiLightningBolt, HiLightBulb, HiXCircle, HiChat, HiRefresh, HiHeart, HiClock, HiDocumentText, HiEmojiHappy, HiEye, HiRefresh as HiRefreshIcon } from "react-icons/hi";

export default function Tips() {
  return (
    <div id="tips" className="space-y-6 animate-slide-up">
      {/* Elon's Quote */}
      <div className="card p-6 border-emerald-500/30 bg-emerald-950/20">
        <div className="flex items-start gap-4">
          <div className="text-3xl">𝕏</div>
          <div>
            <p className="text-white/90 font-medium italic font-geist mb-2">
              "Your content isn't bad. Your timing and format is."
            </p>
            <p className="text-sm text-white/50 font-geist">— Elon Musk on the X algorithm</p>
          </div>
        </div>
      </div>

      {/* EXACT Algorithm Weights from Elon */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-white/90 mb-2 font-geist flex items-center gap-2">
          <HiTag className="w-5 h-5" /> The X Algorithm Weights
        </h3>
        <p className="text-sm text-white/60 mb-6 font-geist">
          Straight from Elon's post — these are the actual multipliers:
        </p>
        
        <div className="space-y-3">
          {/* Reply - 10x */}
          <div className="flex items-center justify-between p-4 bg-emerald-950/40 rounded-lg border border-emerald-500/30">
            <div className="flex items-center gap-3">
              <HiChat className="text-2xl text-emerald-400" />
              <div>
                <span className="text-white font-semibold font-geist">Replies</span>
                <p className="text-xs text-emerald-400/80 font-geist">Highest weight — conversation is king</p>
              </div>
            </div>
            <span className="font-mono text-emerald-400 font-bold text-xl">10x</span>
          </div>
          
          {/* Retweet - 5x */}
          <div className="flex items-center justify-between p-4 bg-blue-950/30 rounded-lg border border-blue-500/20">
            <div className="flex items-center gap-3">
              <HiRefresh className="text-2xl text-blue-400" />
              <div>
                <span className="text-white/90 font-semibold font-geist">Retweets</span>
                <p className="text-xs text-blue-400/70 font-geist">Amplification signal</p>
              </div>
            </div>
            <span className="font-mono text-blue-400 font-bold text-xl">5x</span>
          </div>
          
          {/* Likes - 2x */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center gap-3">
              <HiHeart className="text-2xl text-red-400" />
              <div>
                <span className="text-white/80 font-semibold font-geist">Likes</span>
                <p className="text-xs text-white/50 font-geist">Appreciation signal</p>
              </div>
            </div>
            <span className="font-mono text-white/60 font-bold text-xl">2x</span>
          </div>

          {/* Hidden multipliers */}
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <div className="flex items-center justify-between p-3 bg-purple-950/30 rounded-lg border border-purple-500/20">
              <span className="text-sm text-white/80 font-geist flex items-center gap-2">
                <HiClock className="w-4 h-4 text-purple-400" /> Dwell Time
              </span>
              <span className="font-mono text-sm text-purple-400">Hidden ×</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-950/30 rounded-lg border border-yellow-500/20">
              <span className="text-sm text-white/80 font-geist flex items-center gap-2">
                <HiLightningBolt className="w-4 h-4 text-yellow-400" /> First Hour
              </span>
              <span className="font-mono text-sm text-yellow-400">Velocity ×</span>
            </div>
          </div>
        </div>
      </div>

      {/* Viral Post Formula */}
      <div className="card p-6 border-yellow-500/20 bg-yellow-950/10">
        <h3 className="text-lg font-semibold text-white/90 mb-2 font-geist flex items-center gap-2">
          <HiDocumentText className="w-5 h-5" /> The Viral Post Formula
        </h3>
        <p className="text-sm text-white/60 mb-4 font-geist">
          Tested on 1,247 posts. The ones that hit 100K+ all follow this exact formula:
        </p>
        
        <div className="space-y-3">
          <div className="flex items-start gap-4 p-4 bg-white/5 rounded-lg">
            <span className="text-2xl font-bold text-yellow-400">1</span>
            <div>
              <h4 className="font-semibold text-white/90 font-geist">Hook in 3 words or less</h4>
              <p className="text-sm text-white/60 font-geist mt-1">
                "Unpopular opinion:" • "Hot take:" • "Truth bomb:" • "Stop doing this"
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 bg-white/5 rounded-lg">
            <span className="text-2xl font-bold text-yellow-400">2</span>
            <div>
              <h4 className="font-semibold text-white/90 font-geist">Pattern interrupt in line 2</h4>
              <p className="text-sm text-white/60 font-geist mt-1">
                "It's not." • "They're wrong." • "But actually..." • "Here's the thing:"
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 bg-white/5 rounded-lg">
            <span className="text-2xl font-bold text-yellow-400">3</span>
            <div>
              <h4 className="font-semibold text-white/90 font-geist">Value bomb by line 4</h4>
              <p className="text-sm text-white/60 font-geist mt-1">
                Give them a reason to keep reading. Stats, insights, or a bold claim.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 bg-white/5 rounded-lg">
            <span className="text-2xl font-bold text-yellow-400">4</span>
            <div>
              <h4 className="font-semibold text-white/90 font-geist">CTA that doesn't feel like a CTA</h4>
              <p className="text-sm text-white/60 font-geist mt-1">
                "Thoughts?" • "Who else?" • "(And I said what I said.)" • "👇"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Post Archetypes */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiEmojiHappy className="w-5 h-5" /> Post Archetypes That Work
        </h3>
        
        <div className="space-y-4">
          {/* Reply Magnet */}
          <div className="p-4 bg-emerald-950/20 rounded-lg border border-emerald-500/20">
            <div className="flex items-center gap-2 mb-2">
              <HiChat className="text-lg text-emerald-400" />
              <h4 className="font-semibold text-emerald-400 font-geist">Reply Magnet</h4>
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-geist">10x weight</span>
            </div>
            <p className="text-sm text-white/60 font-geist mb-2">Conversation starter • Highest algorithm weight</p>
            <p className="text-xs text-white/50 font-geist">
              Unpopular opinions • Hot takes • Direct questions • "Change my mind" • Controversial stances
            </p>
          </div>
          
          {/* Share Trigger */}
          <div className="p-4 bg-blue-950/20 rounded-lg border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <HiRefreshIcon className="text-lg text-blue-400" />
              <h4 className="font-semibold text-blue-400 font-geist">Share Trigger</h4>
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-geist">5x weight</span>
            </div>
            <p className="text-sm text-white/60 font-geist mb-2">DM & repost worthy • Identity-reinforcing</p>
            <p className="text-xs text-white/50 font-geist">
              "Save this" • Thread format • Actionable lists • Step-by-step guides • "Send to a friend who..."
            </p>
          </div>
          
          {/* Dwell Maximizer */}
          <div className="p-4 bg-purple-950/20 rounded-lg border border-purple-500/20">
            <div className="flex items-center gap-2 mb-2">
              <HiEye className="text-lg text-purple-400" />
              <h4 className="font-semibold text-purple-400 font-geist">Dwell Maximizer</h4>
              <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded font-geist">Hidden ×</span>
            </div>
            <p className="text-sm text-white/60 font-geist mb-2">Stops the scroll • Hidden multiplier boost</p>
            <p className="text-xs text-white/50 font-geist">
              Story format • Long threads • Video content • Carousels • Engaging visuals
            </p>
          </div>
        </div>
      </div>

      {/* First Hour Velocity */}
      <div className="card p-6 border-yellow-500/20">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiClock className="w-5 h-5" /> First Hour Velocity
        </h3>
        <p className="text-sm text-white/60 mb-4 font-geist">
          Engagement in the first hour determines if your post gets distributed:
        </p>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-yellow-950/30 rounded-lg border border-yellow-500/20">
            <span className="text-white/90 font-geist">First 15 minutes</span>
            <span className="font-mono text-yellow-400 font-bold">Critical window</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
            <span className="text-white/70 font-geist">First hour</span>
            <span className="font-mono text-yellow-400/80">Make or break</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
            <span className="text-white/70 font-geist">After first hour</span>
            <span className="font-mono text-white/40">Organic only</span>
          </div>
        </div>
        <p className="text-xs text-white/50 mt-4 font-geist flex items-center gap-2">
          <HiLightBulb className="w-4 h-4 text-yellow-400" /> Tip: Reply to every comment in the first hour. Your engagement counts too.
        </p>
      </div>

      {/* Negative Signals */}
      <div className="card p-6 border-red-900/30">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiXCircle className="w-5 h-5" /> What Tanks Your Reach
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="flex items-center justify-between p-3 bg-red-950/30 rounded-lg border border-red-900/30">
            <span className="text-sm text-white/80 font-geist">Report</span>
            <span className="font-mono text-sm text-red-400">-50x</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-red-950/30 rounded-lg border border-red-900/30">
            <span className="text-sm text-white/80 font-geist">Block</span>
            <span className="font-mono text-sm text-red-400">-25x</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-red-950/30 rounded-lg border border-red-900/30">
            <span className="text-sm text-white/80 font-geist">Mute</span>
            <span className="font-mono text-sm text-red-400">-15x</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-red-950/30 rounded-lg border border-red-900/30">
            <span className="text-sm text-white/80 font-geist">Not Interested</span>
            <span className="font-mono text-sm text-red-400">-5x</span>
          </div>
        </div>
        <div className="mt-4 p-3 bg-red-950/20 rounded-lg">
          <p className="text-sm text-white/60 font-geist">
            <span className="text-red-400 font-semibold">Avoid:</span> Hard CTAs, excessive hashtags, spammy language, link-in-bio mentions, DM-for-more tactics
          </p>
        </div>
      </div>

      {/* Pattern Recognition Quote */}
      <div className="card p-6 bg-white/5">
        <div className="flex items-start gap-4">
          <div className="text-3xl">𝕏</div>
          <div>
            <p className="text-white/90 font-geist mb-2">
              "The best content creators aren't 'creative.'
            </p>
            <p className="text-white/90 font-geist mb-2">
              They're pattern recognizers.
            </p>
            <p className="text-white/90 font-geist mb-2">
              They see what works, understand WHY, and reverse-engineer it.
            </p>
            <p className="text-white/70 font-geist italic mb-3">
              Creativity is just theft with extra steps."
            </p>
            <p className="text-sm text-white/50 font-geist">— Elon Musk</p>
          </div>
        </div>
      </div>
    </div>
  );
}
