import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Sparkles, User, Bot } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/30 blur-[120px] rounded-full opacity-60 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-secondary/20 blur-[100px] rounded-full opacity-40 mix-blend-screen" />
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-accent/20 blur-[80px] rounded-full opacity-30 animate-blob" />
        <img 
          src="/images/hero-bg.png" 
          alt="Neural Network Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen"
        />
      </div>

      <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-right space-y-8 rtl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-white/80">الجيل الجديد من الأتمتة الذكية</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight text-white animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            أتمتة أعمالك <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary via-white to-secondary drop-shadow-[0_0_25px_rgba(var(--color-primary),0.5)]">
              بذكاء اصطناعي
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-xl ml-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-400">
            حول أوامرك الصوتية والنصية إلى مهام منفذة فوراً. اربط بريدك، ملفاتك، وتطبيقاتك في منظومة واحدة ذكية تعمل لأجلك 24/7.
          </p>

          <div className="flex flex-wrap gap-4 justify-end animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-600">
            <Button 
              size="lg" 
              variant="outline" 
              className="gap-2 border-white/20 hover:bg-white/10"
              onClick={() => document.getElementById('demo-video')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Play className="w-4 h-4" />
              شاهد الفيديو
            </Button>
            <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_30px_-10px_var(--color-primary)]">
              جرب Pokee AI مجاناً
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="relative lg:h-[600px] flex items-center justify-center animate-in fade-in zoom-in duration-1000 delay-500">
          <div className="relative w-full max-w-lg aspect-square">
            {/* Floating Cards Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" />
            
            <div className="relative z-10 bg-card/40 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 shadow-[0_0_50px_-10px_rgba(var(--color-primary),0.3)] transform hover:scale-105 transition-all duration-500 hover:border-primary/50">
              <div className="flex items-center gap-4 mb-4 border-b border-white/5 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <div className="flex-1 text-center text-xs text-white/40 font-mono">Pokee AI Agent</div>
              </div>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg rounded-tr-none text-white/90">
                    لخص لي آخر 5 ايميلات من العميل وأرسل تقرير واتساب
                  </div>
                </div>
                <div className="flex gap-3 flex-row-reverse">
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-secondary/10 p-3 rounded-lg rounded-tl-none text-white/90 border border-secondary/20 text-right" dir="rtl">
                    <div className="flex items-center gap-2 mb-2 text-xs text-secondary justify-end">
                      <span className="animate-pulse">●</span> جاري التنفيذ...
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span>تم تحليل 5 ايميلات</span>
                        <span>✅</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>تم إنشاء التقرير</span>
                        <span>✅</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>تم الإرسال عبر واتساب</span>
                        <span>✅</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Icons */}
            <img src="/images/feature-automation.png" className="absolute -top-10 -right-10 w-24 h-24 animate-bounce duration-[3000ms]" alt="Automation" />
            <img src="/images/feature-ai.png" className="absolute -bottom-5 -left-5 w-20 h-20 animate-bounce duration-[4000ms]" alt="AI" />
          </div>
        </div>
      </div>
          {/* Demo Video Modal / Section */}
      <div id="demo-video" className="absolute bottom-0 left-0 right-0 h-0" />
    </section>
  );
}
