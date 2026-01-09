import { Target, GraduationCap, Globe, ShieldCheck, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a1217] p-8 md:p-16 text-white font-sans selection:bg-pink-500/30">
      
      {/* --- BACKGROUND DECORATION --- */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[0%] w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      {/* --- HERO SECTION --- */}
      <div className="max-w-4xl mb-20">
        <div className="flex items-center gap-2 text-pink-500 font-bold tracking-[0.3em] uppercase text-xs mb-4">
          <Sparkles size={14} />
          <span>Innovation & Accessibility</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-6 bg-gradient-to-br from-white via-white to-gray-500 bg-clip-text text-transparent">
          Unmasking <br /> the Future.
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed border-l-2 border-pink-500 pl-6">
          More than just technology, AI is a tool for empowerment. We bridge the gap between complex innovation and everyday utility for the senior community.
        </p>
      </div>

      <div className="max-w-6xl space-y-12">
        
        {/* --- REFINED PURPOSE CARD --- */}
        <div className="relative group overflow-hidden p-10 rounded-[40px] bg-gradient-to-b from-white/10 to-transparent border border-white/10 backdrop-blur-md">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="w-16 h-16 bg-pink-500 rounded-3xl flex items-center justify-center shrink-0 shadow-lg shadow-pink-500/20">
              <Target className="text-white" size={32} />
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4 tracking-tight">Our Core Gist</h3>
              <p className="text-gray-300 leading-relaxed text-lg max-w-3xl">
                Artificial Intelligence shouldn't be a "monster under the bed." Inspired by the talk 
                <span className="text-white font-semibold"> "AI: Ano Nga Ba Ito?"</span>, this platform 
                demystifies AI by stripping away technical jargon. We provide a curated gateway to tools 
                that enhance daily life, foster creativity, and ensure that no one is left behind in 
                the digital revolution.
              </p>
            </div>
          </div>
        </div>

        {/* --- THE TEAM SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* JUSTINE PORTRAIT & BIO */}
          <div className="group p-8 rounded-[40px] bg-white/5 border border-white/5 hover:bg-white/[0.08] transition-all duration-500">
            <div className="flex items-center gap-6 mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
                <img 
                  src="/justine.png" 
                  alt="Justine Jude C. Pura, MBA" 
                  className="relative w-24 h-24 rounded-full object-cover border-2 border-blue-500/50 p-1 bg-[#0a1217]"
                />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-blue-400 mb-1">The Curator</h3>
                <p className="text-2xl font-bold text-white leading-tight">Justine Jude C. Pura, MBA</p>
              </div>
            </div>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start gap-3">
                <GraduationCap size={18} className="text-blue-500 shrink-0 mt-1" />
                <p className="text-sm">Assistant Professor, Computer Science Dept at <span className="text-white">FEU Institute of Technology</span></p>
              </div>
              <div className="flex items-start gap-3">
                <Globe size={18} className="text-blue-500 shrink-0 mt-1" />
                <p className="text-sm">International Contributor for <span className="text-white">TeachAI (Code.org)</span> & Heidelberg IT Competitor</p>
              </div>
            </div>
          </div>

          {/* MARC PORTRAIT & BIO */}
          <div className="group p-8 rounded-[40px] bg-white/5 border border-white/5 hover:bg-white/[0.08] transition-all duration-500">
            <div className="flex items-center gap-6 mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500 rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
                <img 
                  src="/marc.jpg" 
                  alt="Marc Olata" 
                  className="relative w-24 h-24 rounded-full object-cover border-2 border-emerald-500/50 p-1 bg-[#0a1217]"
                />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-emerald-400 mb-1">Co-Facilitator</h3>
                <p className="text-2xl font-bold text-white leading-tight">Marc Olata</p>
              </div>
            </div>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="text-emerald-500 shrink-0 mt-1" />
                <p className="text-sm">AI Implementation Lead & Technical Strategy Consultant</p>
              </div>
              <div className="flex items-start gap-3">
                <Globe size={18} className="text-emerald-500 shrink-0 mt-1" />
                <p className="text-sm">Expert in Educational Technology & Digital Transformation</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* --- POWERED BY SECTION --- */}
      <div className="mt-32 mb-16 flex flex-col items-center">
        <div className="w-full max-w-2xl py-12 px-8 rounded-[40px] bg-white/[0.02] border border-white/5 flex flex-col items-center gap-10">
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.5em] font-black">Strategic Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
            <img src="/hyundai.jpg" alt="Hyundai" className="h-10 opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-700" />
            <img src="/capital.jpg" alt="Capital Industries" className="h-10 opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
        </div>
      </div>

      {/* --- FOOTER --- */}
      <footer className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-[0.4em]">
        <p>© 2026 AI ANO NGA BA ITO? • CAPITAL INDUSTRIES INC.</p>
        <div className="flex gap-8">
          <span>Ethics</span>
          <span>Access</span>
          <span>Education</span>
        </div>
      </footer>
    </div>
  );
}