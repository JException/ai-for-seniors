export default function PresentationPage() {
  return (
    <div className="w-full h-screen bg-[#0a1217] flex flex-col p-4 md:p-8">
      <h1 className="text-2xl font-black uppercase tracking-widest text-white mb-6">
        Event Presentation
      </h1>
      
      {/* The Canva Embed Container */}
      <div className="flex-1 w-full rounded-[30px] overflow-hidden border-2 border-white/10 shadow-2xl bg-black">
        <iframe
          loading="lazy"
          // Only the URL goes here! 
          src="https://www.canva.com/design/DAG6tqz8PDI/uqlNg9t1_D6yP34xBq5GPg/view?embed"
          className="w-full h-full border-none"
          allowFullScreen
          allow="fullscreen"
        />
      </div>
    </div>
  );
}