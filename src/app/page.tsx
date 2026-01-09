import React from 'react';
import { ExternalLink } from 'lucide-react';

const CATEGORIES = [
  {
    title: "General Use",
    tools: [
      { name: "Gemini", url: "https://gemini.google.com", icon: "✦", color: "bg-blue-400" },
      { name: "ChatGPT", url: "https://chat.openai.com", icon: "GPT", color: "bg-emerald-500" },
      { name: "Claude", url: "https://claude.ai", icon: "✷", color: "bg-orange-400" },
    ]
  },
  {
    title: "Meeting",
    tools: [
      { name: "Otter", url: "https://otter.ai", icon: "oll", color: "bg-blue-900" },
      { name: "Fireflies", url: "https://fireflies.ai", icon: "ff", color: "bg-pink-500" },
    ]
  },
  {
    title: "Email",
    tools: [
      { name: "Grammarly", url: "https://grammarly.com", icon: "G", color: "bg-emerald-400" },
      { name: "Copilot", url: "https://copilot.microsoft.com", icon: "CP", color: "bg-blue-500" },
    ]
  },
  {
    title: "Finance",
    tools: [
      { name: "Gemini", url: "#", icon: "✦", color: "bg-blue-400" },
      { name: "ChatGPT", url: "#", icon: "GPT", color: "bg-emerald-500" },
      { name: "Claude", url: "#", icon: "✷", color: "bg-orange-400" },
    ]
  },
  {
    title: "Business",
    tools: [
      { name: "Gemini", url: "#", icon: "✦", color: "bg-blue-400" },
      { name: "ChatGPT", url: "#", icon: "GPT", color: "bg-emerald-500" },
      { name: "Claude", url: "#", icon: "✷", color: "bg-orange-400" },
    ]
  },
  {
    title: "Logistics",
    tools: [
      { name: "Gemini", url: "#", icon: "✦", color: "bg-blue-400" },
      { name: "ChatGPT", url: "#", icon: "GPT", color: "bg-emerald-500" },
      { name: "Claude", url: "#", icon: "✷", color: "bg-orange-400" },
    ]
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a1217] p-6 md:p-12 text-white font-sans">
      
      {/* --- NEW BANNER SECTION START --- */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="relative w-full overflow-hidden rounded-[30px] border border-white/20 shadow-2xl transition-transform hover:scale-[1.01]">
          <img 
            src="/banner.png" 
            alt="AI Event Banner" 
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
      {/* --- NEW BANNER SECTION END --- */}
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {CATEGORIES.map((cat) => (
          <div key={cat.title} className="flex flex-col items-center">
            {/* Dynamic Title */}
            <h2 className="text-xl font-black tracking-widest uppercase mb-4 text-gray-200">
              {cat.title}
            </h2>

            {/* The Canva-style Box */}
            <div className="w-full border-[3px] border-white rounded-[40px] p-8 aspect-square flex items-center justify-center bg-black/20">
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 w-full h-full">
                {cat.tools.map((tool) => (
                  <a 
                    key={tool.name} 
                    href={tool.url} 
                    target="_blank" 
                    className="flex flex-col items-center justify-center group transition-transform hover:scale-110"
                  >
                    {/* Icon Circle */}
                    <div className={`w-14 h-14 ${tool.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg mb-2 shadow-lg`}>
                      {tool.icon}
                    </div>
                    {/* Tool Label */}
                    <span className="text-[10px] font-black uppercase tracking-wider text-center group-hover:text-blue-400">
                      {tool.name}
                    </span>
                  </a>
                ))}
                
                {/* Visual Placeholders to keep the 2x2 grid shape */}
                {Array.from({ length: 4 - cat.tools.length }).map((_, i) => (
                  <div key={i} className="w-14 h-14 rounded-2xl bg-white/5 border border-dashed border-white/10" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}