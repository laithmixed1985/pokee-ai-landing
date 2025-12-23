import { Play } from "lucide-react";

export default function DemoVideo() {
  return (
    <section className="py-24 relative bg-black/40 backdrop-blur-sm border-y border-white/5">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            شاهد <span className="text-primary">Pokee AI</span> أثناء العمل
          </h2>
          <p className="text-muted-foreground text-lg">
            نظرة سريعة على كيفية تحويل أوامرك إلى واقع في ثوانٍ معدودة.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-card/50 group cursor-pointer">
          {/* Placeholder for Video - In production, replace with actual video embed or component */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 group-hover:bg-black/40 transition-all duration-500">
            <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-[0_0_40px_rgba(var(--color-primary),0.6)] group-hover:scale-110 transition-transform duration-300">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
          </div>
          
          {/* Simulated UI Background */}
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black p-8 flex items-center justify-center">
            <div className="text-white/20 font-mono text-xl">
              [منطقة الفيديو التوضيحي]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
