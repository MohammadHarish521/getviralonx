"use client";

import { ENGAGEMENT_HIERARCHY, AUTHOR_DIVERSITY, TOPIC_CLUSTERS, FEED_SOURCES, ALGORITHM_MEMORY, NEGATIVE_WEIGHTS } from "../lib/analyzer";
import { HiTag, HiLightningBolt, HiLightBulb, HiXCircle, HiChat, HiRefresh, HiHeart, HiClock, HiDocumentText, HiEmojiHappy, HiEye, HiBookmark, HiUserGroup, HiExclamation, HiArrowRight, HiReply } from "react-icons/hi";

export default function Tips() {
  return (
    <div id="tips" className="space-y-6 animate-slide-up">
      {/* Core Truth */}
      <div className="card p-6 border-emerald-500/30 bg-emerald-950/20">
        <div className="flex items-start gap-4">
          <div className="text-3xl">𝕏</div>
          <div>
            <p className="text-white/90 font-medium font-geist mb-2">
              "X is no longer a stage. It is a room.
            </p>
            <p className="text-white/90 font-medium font-geist mb-2">
              The algorithm does not reward performance. It rewards <span className="text-emerald-400">presence</span>."
            </p>
            <p className="text-sm text-white/50 font-geist mt-3">— After 10+ hours studying the open-sourced code</p>
          </div>
        </div>
      </div>

      {/* What the Algorithm REALLY Does */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiLightBulb className="w-5 h-5 text-yellow-400" /> What the Algorithm Actually Does
        </h3>
        <p className="text-sm text-white/60 mb-4 font-geist">
          The X For You feed is powered by a Grok-based transformer model (LLM for recommendations).
          It doesn't judge posts — it <span className="text-white/90">predicts human behavior</span>:
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="p-3 bg-white/5 rounded-lg border border-white/10">
            <span className="text-sm text-white/80 font-geist">Will someone reply?</span>
          </div>
          <div className="p-3 bg-white/5 rounded-lg border border-white/10">
            <span className="text-sm text-white/80 font-geist">Will they dwell?</span>
          </div>
          <div className="p-3 bg-white/5 rounded-lg border border-white/10">
            <span className="text-sm text-white/80 font-geist">Will they save it?</span>
          </div>
          <div className="p-3 bg-white/5 rounded-lg border border-white/10">
            <span className="text-sm text-white/80 font-geist">Will they mute or block?</span>
          </div>
        </div>
        <p className="text-xs text-white/50 mt-4 font-geist">
          No hand-written rules. Everything is learned from user behavior. That's why <span className="text-white/70">vibes matter more than format</span>.
        </p>
      </div>

      {/* TRUE Engagement Hierarchy */}
      <div className="card p-6 border-emerald-500/20">
        <h3 className="text-lg font-semibold text-white/90 mb-2 font-geist flex items-center gap-2">
          <HiTag className="w-5 h-5 text-emerald-400" /> The TRUE Engagement Hierarchy
        </h3>
        <p className="text-sm text-white/60 mb-6 font-geist">
          From the actual weighted scorer logic — this is the real power order:
        </p>
        
        <div className="space-y-2">
          {/* Reply + Response - HIGHEST */}
          <div className="flex items-center justify-between p-4 bg-emerald-950/40 rounded-lg border border-emerald-500/30">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <HiChat className="text-xl text-emerald-400" />
                <HiArrowRight className="text-sm text-emerald-400/50" />
                <HiReply className="text-xl text-emerald-400" />
              </div>
              <div>
                <span className="text-white font-semibold font-geist">Reply + Your Response</span>
                <p className="text-xs text-emerald-400/80 font-geist">Worth dozens of likes — proves attention, dwell, interaction</p>
              </div>
            </div>
            <span className="font-mono text-emerald-400 font-bold">HIGHEST</span>
          </div>
          
          {/* Bookmark/Private Share - ELITE */}
          <div className="flex items-center justify-between p-4 bg-purple-950/30 rounded-lg border border-purple-500/20">
            <div className="flex items-center gap-3">
              <HiBookmark className="text-xl text-purple-400" />
              <div>
                <span className="text-white/90 font-semibold font-geist">Bookmark / Private Share</span>
                <p className="text-xs text-purple-400/70 font-geist">"This content has future value"</p>
              </div>
            </div>
            <span className="font-mono text-purple-400 font-bold">ELITE</span>
          </div>
          
          {/* Like */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center gap-3">
              <HiHeart className="text-xl text-red-400" />
              <div>
                <span className="text-white/80 font-semibold font-geist">Like</span>
                <p className="text-xs text-white/50 font-geist">Basic appreciation signal</p>
              </div>
            </div>
            <span className="font-mono text-white/60 font-bold">GOOD</span>
          </div>

          {/* Repost */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center gap-3">
              <HiRefresh className="text-xl text-blue-400" />
              <div>
                <span className="text-white/80 font-semibold font-geist">Repost</span>
                <p className="text-xs text-white/50 font-geist">Amplification</p>
              </div>
            </div>
            <span className="font-mono text-white/60 font-bold">GOOD</span>
          </div>

          {/* Scroll Past */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center gap-3">
              <HiArrowRight className="text-xl text-white/40" />
              <div>
                <span className="text-white/60 font-semibold font-geist">Scroll Past</span>
                <p className="text-xs text-white/40 font-geist">Immediate downgrade</p>
              </div>
            </div>
            <span className="font-mono text-white/40">NEUTRAL</span>
          </div>

          {/* Mute/Block */}
          <div className="flex items-center justify-between p-4 bg-red-950/30 rounded-lg border border-red-900/30">
            <div className="flex items-center gap-3">
              <HiXCircle className="text-xl text-red-400" />
              <div>
                <span className="text-white/80 font-semibold font-geist">Mute / Block</span>
                <p className="text-xs text-red-400/70 font-geist">Suppresses reach for WEEKS</p>
              </div>
            </div>
            <span className="font-mono text-red-400 font-bold">BRUTAL</span>
          </div>
        </div>

        <div className="mt-4 p-3 bg-emerald-950/20 rounded-lg border border-emerald-500/20">
          <p className="text-sm text-white/70 font-geist">
            <span className="text-emerald-400 font-semibold">Key insight:</span> A reply followed by your response is worth dozens of likes because it proves attention, dwell time, and human interaction. This single insight explains almost everything.
          </p>
        </div>
      </div>

      {/* Dwell Time is KING */}
      <div className="card p-6 border-yellow-500/20 bg-yellow-950/10">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiClock className="w-5 h-5 text-yellow-400" /> Dwell Time is KING (Not Likes)
        </h3>
        <p className="text-sm text-white/60 mb-4 font-geist">
          The AI tracks dwell time aggressively:
        </p>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-emerald-400 mt-1">↑</span>
            <p className="text-sm text-white/80 font-geist">
              If users <span className="text-emerald-400 font-medium">stop, read, expand, or watch</span> — your score rises
            </p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-red-400 mt-1">↓</span>
            <p className="text-sm text-white/80 font-geist">
              If they <span className="text-red-400 font-medium">scroll past</span> — you're downgraded immediately
            </p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-yellow-950/20 rounded-lg border border-yellow-500/20">
          <p className="text-sm text-white/70 font-geist">
            <span className="text-yellow-400 font-semibold">Why threads & videos work:</span> They slow people down. Replies help because people return to read responses.
          </p>
        </div>
        <p className="text-xs text-white/50 mt-3 font-geist italic">
          If you don't stop the scroll, nothing else matters.
        </p>
      </div>

      {/* Why Being a Reply Guy Wins */}
      <div className="card p-6 border-emerald-500/20">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiChat className="w-5 h-5 text-emerald-400" /> Why Being a Reply Guy Wins in 2026
        </h3>
        <p className="text-sm text-white/60 mb-4 font-geist">
          The algorithm is optimized for <span className="text-white/90">interaction loops</span>, not broadcasting.
        </p>
        <div className="space-y-2">
          <div className="flex items-start gap-3 p-3 bg-emerald-950/20 rounded-lg border border-emerald-500/20">
            <span className="text-emerald-400">✓</span>
            <p className="text-sm text-white/70 font-geist">Increases dwell time across the thread</p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-emerald-950/20 rounded-lg border border-emerald-500/20">
            <span className="text-emerald-400">✓</span>
            <p className="text-sm text-white/70 font-geist">Signals meaningful engagement to the LLM</p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-emerald-950/20 rounded-lg border border-emerald-500/20">
            <span className="text-emerald-400">✓</span>
            <p className="text-sm text-white/70 font-geist">Reinforces your topic cluster</p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-emerald-950/20 rounded-lg border border-emerald-500/20">
            <span className="text-emerald-400">✓</span>
            <p className="text-sm text-white/70 font-geist">Reduces negative signals like mutes</p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-white/5 rounded-lg">
          <p className="text-sm text-white/70 font-geist">
            <span className="text-red-400">Posting and disappearing kills reach quietly.</span><br/>
            <span className="text-emerald-400">Replying keeps posts alive.</span>
          </p>
        </div>
        <p className="text-xs text-white/50 mt-3 font-geist italic">
          Being a reply guy is not cringe anymore. It's optimal behavior.
        </p>
      </div>

      {/* Author Diversity - Why Posting More Doesn't Help */}
      <div className="card p-6 border-red-900/20">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiExclamation className="w-5 h-5 text-red-400" /> Why Posting More Doesn't Help
        </h3>
        <p className="text-sm text-white/60 mb-4 font-geist">
          There is explicit <span className="text-white/90">author diversity logic</span> in the system:
        </p>
        <div className="space-y-3">
          <div className="p-4 bg-red-950/20 rounded-lg border border-red-900/20">
            <p className="text-sm text-white/80 font-geist">
              Each new post <span className="text-red-400">slightly decays</span> the next one
            </p>
          </div>
          <div className="p-4 bg-red-950/20 rounded-lg border border-red-900/20">
            <p className="text-sm text-white/80 font-geist">
              Posting many times in a short window <span className="text-red-400">REDUCES</span> visibility
            </p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-white/5 rounded-lg">
          <p className="text-sm text-white/70 font-geist">
            <span className="text-emerald-400 font-medium">Quality beats quantity</span>, but <span className="text-emerald-400 font-medium">conversation beats both</span>.
            <br/><br/>
            One strong reply on a high-performing post can outperform multiple standalone tweets.
          </p>
        </div>
      </div>

      {/* Topic Clusters - Stay in Your Lane */}
      <div className="card p-6 border-purple-500/20">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiUserGroup className="w-5 h-5 text-purple-400" /> Stay in Your Lane (Topic Clusters)
        </h3>
        <p className="text-sm text-white/60 mb-4 font-geist">
          The system groups users into <span className="text-white/90">topic clusters</span>.
        </p>
        <div className="p-4 bg-purple-950/20 rounded-lg border border-purple-500/20 mb-3">
          <p className="text-sm text-white/80 font-geist">
            If you constantly drift between unrelated topics, the model <span className="text-purple-400">loses confidence</span> in who to show your posts to — and <span className="text-red-400">distribution collapses</span>.
          </p>
        </div>
        <div className="p-3 bg-white/5 rounded-lg">
          <p className="text-sm text-white/70 font-geist">
            <span className="text-emerald-400">Replying inside your niche</span> is the safest way to grow without confusing the AI.
          </p>
        </div>
      </div>

      {/* Feed Sources */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiEye className="w-5 h-5" /> Where Your Feed Actually Comes From
        </h3>
        <div className="space-y-3">
          <div className="p-4 bg-blue-950/20 rounded-lg border border-blue-500/20">
            <h4 className="font-semibold text-blue-400 font-geist mb-1">In-Network</h4>
            <p className="text-sm text-white/60 font-geist">Posts from people you follow — fast, fresh, familiar</p>
          </div>
          <div className="p-4 bg-purple-950/20 rounded-lg border border-purple-500/20">
            <h4 className="font-semibold text-purple-400 font-geist mb-1">Out-of-Network</h4>
            <p className="text-sm text-white/60 font-geist">ML-discovered posts from global pool — how strangers go viral</p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-white/5 rounded-lg">
          <p className="text-sm text-white/70 font-geist">
            Both are ranked by the same AI model.<br/>
            <span className="text-white/90 font-medium">Being followed doesn't guarantee reach. Engagement does.</span>
          </p>
        </div>
      </div>

      {/* Negative Signals are Brutal */}
      <div className="card p-6 border-red-900/30">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiXCircle className="w-5 h-5 text-red-400" /> Negative Signals are BRUTAL
        </h3>
        <p className="text-sm text-white/60 mb-4 font-geist">
          Mutes and blocks carry <span className="text-red-400 font-medium">far more weight</span> than unfollows.
        </p>
        <div className="p-4 bg-red-950/30 rounded-lg border border-red-900/30 mb-3">
          <p className="text-sm text-white/80 font-geist">
            One annoying pattern repeated enough times can <span className="text-red-400 font-medium">suppress your reach for weeks</span>.
          </p>
          <p className="text-xs text-white/50 font-geist mt-2">
            The system remembers.
          </p>
        </div>
        <div className="p-3 bg-white/5 rounded-lg">
          <p className="text-sm text-white/70 font-geist">
            <span className="text-emerald-400">Good reply guys</span> add context, clarity, or value.<br/>
            <span className="text-red-400">Bad ones</span> spam.<br/>
            <span className="text-white/50 italic">The AI knows the difference.</span>
          </p>
        </div>
      </div>

      {/* The Simple Truth */}
      <div className="card p-6 bg-gradient-to-br from-emerald-950/30 to-blue-950/30 border-emerald-500/20">
        <h3 className="text-lg font-semibold text-white/90 mb-4 font-geist flex items-center gap-2">
          <HiLightBulb className="w-5 h-5 text-yellow-400" /> The Simple Truth (After 10+ Hours in the Code)
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-emerald-400 font-bold">1</span>
            <span className="text-white/80 font-geist">Reply every day</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-emerald-400 font-bold">2</span>
            <span className="text-white/80 font-geist">Respond to your comments</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-emerald-400 font-bold">3</span>
            <span className="text-white/80 font-geist">Write things worth saving</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-emerald-400 font-bold">4</span>
            <span className="text-white/80 font-geist">Stay in your niche</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-emerald-400 font-bold">5</span>
            <span className="text-white/80 font-geist">Keep people on the app</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-emerald-400 font-bold">6</span>
            <span className="text-white/80 font-geist">Post when you have something worth saying</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-emerald-400 font-bold">7</span>
            <span className="text-white/80 font-geist">Reply like you actually care</span>
          </div>
        </div>
        <p className="text-sm text-emerald-400 mt-4 font-geist italic text-center">
          The algorithm agrees.
        </p>
      </div>
    </div>
  );
}
