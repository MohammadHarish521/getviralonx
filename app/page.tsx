"use client";

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";
import AuraBackground from "./components/AuraBackground";
import Analyzer from "./components/Analyzer";
import Ideas from "./components/Ideas";
import Tips from "./components/Tips";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"analyze" | "ideas" | "tips">("analyze");

  return (
    <div className="min-h-screen relative">
      <AuraBackground />
      
      <Header />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Hero />

        {/* Tabs */}
        <nav className="flex justify-center gap-2 mb-8 animate-fade-in delay-1">
          <button
            onClick={() => setActiveTab("analyze")}
            className={`tab font-geist ${activeTab === "analyze" ? "active" : ""}`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Analyze
            </span>
          </button>
          <button
            onClick={() => setActiveTab("ideas")}
            className={`tab font-geist ${activeTab === "ideas" ? "active" : ""}`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Banger Ideas
            </span>
          </button>
          <button
            onClick={() => setActiveTab("tips")}
            className={`tab font-geist ${activeTab === "tips" ? "active" : ""}`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Algorithm Tips
            </span>
          </button>
        </nav>

        {/* Content */}
        <div className="max-w-4xl mx-auto pb-16 relative z-10">
          {activeTab === "analyze" && <Analyzer />}
          {activeTab === "ideas" && <Ideas />}
          {activeTab === "tips" && <Tips />}
        </div>
      </div>

      <Features />

      <Footer />
    </div>
  );
}
