import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "245",
    description: "للأفراد والمستقلين",
    features: [
      "100 مهمة أتمتة شهرياً",
      "ربط Gmail و Drive",
      "دعم البريد الإلكتروني",
      "تحديثات مجانية"
    ],
    popular: false,
    link: "https://buy.stripe.com/test_6oU7sKbpYgSk8Qcgh6dnW00"
  },
  {
    name: "Pro",
    price: "495",
    description: "للشركات الصغيرة والفرق",
    features: [
      "مهام غير محدودة",
      "جميع التكاملات (WhatsApp, FB)",
      "دعم فني ذو أولوية",
      "لوحة تحكم متقدمة",
      "وصول مبكر للميزات الجديدة"
    ],
    popular: true,
    link: "https://buy.stripe.com/test_6oUcN48dM7hK1nK5CsdnW01"
  },
  {
    name: "Enterprise",
    price: "995",
    description: "للشركات الكبيرة",
    features: [
      "سيرفر خاص (Self-hosted)",
      "تخصيص كامل للنظام",
      "مدير حساب خاص",
      "تدريب للفريق",
      "SLA مضمون"
    ],
    popular: false,
    link: "https://buy.stripe.com/test_00weVc79IfOg0jG3ukdnW02"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            خطط تناسب <span className="text-secondary">الجميع</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            ابدأ مجاناً، وقم بالترقية عندما تنمو أعمالك.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl p-8 border ${
                plan.popular 
                  ? "bg-card/80 border-primary/50 shadow-[0_0_40px_-10px_var(--color-primary)] scale-105 z-10" 
                  : "bg-card/30 border-white/10 hover:bg-card/50"
              } backdrop-blur-md transition-all duration-300 flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  الأكثر طلباً
                </div>
              )}

              <div className="mb-8 text-center">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-xl font-bold text-white mr-1">AED</span>
                  <span className="text-muted-foreground">/ شهر</span>
                </div>
                <p className="text-sm text-muted-foreground mt-4">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full ${
                  plan.popular 
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground" 
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
                onClick={() => window.open(plan.link, '_blank')}
              >
                اشترك الآن
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
