"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized: boolean;
      init?: () => void;
    };
  }
}

export default function AuraBackground() {
  useEffect(() => {
    // Load and initialize UnicornStudio
    if (typeof window === "undefined") return;

    // Check if already initialized
    if (window.UnicornStudio?.isInitialized) return;

    // Initialize if script already loaded
    if (window.UnicornStudio && window.UnicornStudio.init) {
      window.UnicornStudio.init();
      window.UnicornStudio.isInitialized = true;
      return;
    }

    // Load the script
    if (!window.UnicornStudio) {
      window.UnicornStudio = { isInitialized: false };
    }

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js";
    script.async = true;
    script.onload = function() {
      if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
        if (typeof window.UnicornStudio.init === "function") {
          window.UnicornStudio.init();
          window.UnicornStudio.isInitialized = true;
        } else if (typeof (window as any).UnicornStudio?.init === "function") {
          (window as any).UnicornStudio.init();
          if (window.UnicornStudio) {
            window.UnicornStudio.isInitialized = true;
          }
        }
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup if needed
    };
  }, []);

  return (
    <div className="aura-background-component fixed inset-0 w-full h-full">
      <div 
        data-us-project="qF3qXhdiOxdUeQYH8wCK" 
        id="unicorn-studio-canvas"
        className="w-full h-full"
      ></div>
    </div>
  );
}
