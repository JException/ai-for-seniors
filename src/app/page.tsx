import React from 'react';
import { ExternalLink, Bot, MessageSquare, Image as ImageIcon, Search } from 'lucide-react';

const AI_TOOLS = [
  {
    name: "ChatGPT",
    description: "Best for asking questions and writing letters.",
    url: "https://chatgpt.com",
    icon: <MessageSquare size={32} />,
    color: "bg-emerald-600"
  },
  {
    name: "Perplexity",
    description: "Like a search engine that talks back to you.",
    url: "https://perplexity.ai",
    icon: <Search size={32} />,
    color: "bg-blue-600"
  },
  {
    name: "Claude",
    description: "Great for deep conversations and explanations.",
    url: "https://claude.ai",
    icon: <Bot size={32} />,
    color: "bg-orange-600"
  },
  {
    name: "Midjourney",
    description: "Create beautiful pictures from your words.",
    url: "https://midjourney.com",
    icon: <ImageIcon size={32} />,
    color: "bg-purple-600"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans text-gray-900">
      <header className="max-w-2xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Explore AI Tools
        </h1>
        <p className="text-xl text-gray-600">
          Click a button below to open a tool. These can help you write, learn, or create!
        </p>
      </header>

      <div className="max-w-2xl mx-auto grid gap-6">
        {AI_TOOLS.map((tool) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-6 bg-white border-4 border-transparent hover:border-blue-500 rounded-2xl shadow-lg transition-all active:scale-95"
          >
            <div className="flex items-center gap-6">
              <div className={`p-4 rounded-xl text-white ${tool.color}`}>
                {tool.icon}
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold">{tool.name}</h2>
                <p className="text-lg text-gray-500">{tool.description}</p>
              </div>
            </div>
            <ExternalLink className="text-gray-400 group-hover:text-blue-500" size={28} />
          </a>
        ))}
      </div>

      <footer className="mt-16 text-center text-gray-400">
        <p>Tip: These links will open in a new window.</p>
      </footer>
    </main>
  );
}