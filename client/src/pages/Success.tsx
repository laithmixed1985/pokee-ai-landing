import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Success() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main className="pt-32 pb-16 container flex flex-col items-center justify-center min-h-[80vh]">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto animate-in zoom-in duration-500">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-secondary">
              تم الدفع بنجاح!
            </h1>
            <p className="text-xl text-muted-foreground">
              شكراً لاشتراكك في Pokee AI. لقد تم تفعيل حسابك بنجاح.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card/50 border border-white/10 backdrop-blur max-w-md mx-auto">
            <p className="text-sm text-muted-foreground mb-4">
              سيصلك بريد إلكتروني يحتوي على تفاصيل الفاتورة ومعلومات الدخول إلى لوحة التحكم.
            </p>
            <div className="flex flex-col gap-3">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                الذهاب إلى لوحة التحكم <ArrowRight className="w-4 h-4" />
              </Button>
              <Link href="/">
                <Button variant="ghost" className="w-full hover:bg-white/10">
                  العودة للصفحة الرئيسية
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
