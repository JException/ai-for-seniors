import React from 'react';
import { ExternalLink, Bot, MessageSquare, Image as ImageIcon, Search } from 'lucide-react';

const CATEGORIES = [
  {
    title: "General Use",
    tools: [
      { name: "Gemini", url: "https://gemini.google.com", icon: "✦", color: "bg-blue-500" },
      { name: "ChatGPT", url: "https://chatgpt.com", icon: "◯", color: "bg-green-600" },
      { name: "Claude", url: "https://claude.ai", icon: "✷", color: "bg-orange-700" },
    ]
  },
  {
    title: "Meeting",
    tools: [
      { name: "Otter", url: "#", icon: "O", color: "bg-blue-900" },
      { name: "Fireflies", url: "#", icon: "F", color: "bg-pink-600" },
    ]
  },
  // Add more categories here (Finance, Email, etc.)
];

import { ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f171c] p-8 text-white">
      {/* Header */}
      <header className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-black uppercase tracking-tighter mb-4">
          Explore AI Tools
        </h1>
        <p className="text-gray-400 text-lg">
          Click a tool to get started. Categorized for your convenience.
        </p>
      </header>

      {/* Categories Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {CATEGORIES.map((category) => (
          <div key={category.title} className="flex flex-col">
            {/* Dynamic Category Title */}
            <h2 className="text-center font-bold uppercase tracking-[0.2em] mb-4 text-sm sm:text-base">
              {category.title}
            </h2>

            {/* The "Box" from your Canva design */}
            <div className="border-2 border-white/80 rounded-[40px] p-8 min-h-[300px] bg-black/20 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-8">
                {category.tools.map((tool) => (
                  <a
                    key={tool.name}
                    href={tool.url}
                    target="_blank"
                    className="group flex flex-col items-center gap-3 transition-transform hover:scale-105"
                  >
                    {/* Icon Circle */}
                    <div className={`w-16 h-16 ${tool.color} rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg group-hover:ring-4 ring-white/20`}>
                      {tool.icon}
                    </div>
                    {/* Tool Name */}
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-300 group-hover:text-white">
                      {tool.name}
                    </span>
                  </a>
                ))}
                
                {/* Placeholders for empty slots (to keep 4-grid look) */}
                {[...Array(Math.max(0, 4 - category.tools.length))].map((_, i) => (
                  <div key={i} className="w-16 h-16 border-2 border-dashed border-white/10 rounded-2xl mx-auto opacity-20" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}