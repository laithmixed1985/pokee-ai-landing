import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Brain, Share2, Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    title: "أتمتة ذكية",
    description: "نفذ مهام معقدة عبر تطبيقات متعددة بأمر واحد فقط.",
    icon: Zap,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  },
  {
    title: "فهم لغوي عميق",
    description: "يفهم لغتك العربية والعامية وينفذ ما تقصده بدقة.",
    icon: Brain,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "تكامل شامل",
    description: "اربط Gmail, Drive, WhatsApp, Facebook والمزيد.",
    icon: Share2,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "حماية وأمان",
    description: "تشفير كامل لبياناتك ومفاتيح الربط الخاصة بك.",
    icon: Shield,
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    title: "مساعد شخصي",
    description: "وكيل ذكي يتعلم من أسلوبك ويقترح عليك تحسينات.",
    icon: Bot,
    color: "text-pink-400",
    bg: "bg-pink-400/10"
  },
  {
    title: "وصول عالمي",
    description: "تحكم في أعمالك من أي مكان وفي أي وقت.",
    icon: Globe,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden bg-black/50">
      <div className="container relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            قدرات <span className="text-primary">لا محدودة</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            كل ما تحتاجه لإدارة أعمالك وأتمتة مهامك في منصة واحدة ذكية.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card/30 border-white/10 backdrop-blur-md hover:bg-card/50 transition-all duration-500 hover:-translate-y-2 group hover:shadow-[0_0_30px_-5px_rgba(var(--color-primary),0.15)] hover:border-primary/30">
              <CardHeader>
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
