import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main className="pt-24 pb-16 container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-secondary">
              تواصل معنا
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              نحن هنا لمساعدتك في رحلتك نحو الأتمتة الذكية. تواصل معنا لأي استفسار أو دعم فني.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="bg-card/50 backdrop-blur border-white/10">
                <CardHeader>
                  <CardTitle className="text-2xl">معلومات الاتصال</CardTitle>
                  <CardDescription>طرق متعددة للوصول إلينا</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">البريد الإلكتروني</h3>
                      <p className="text-muted-foreground dir-ltr text-right">support@mixsysuae.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">الهاتف / واتساب</h3>
                      <p className="text-muted-foreground dir-ltr text-right">+971 50 000 0000</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">الموقع</h3>
                      <p className="text-muted-foreground">دبي، الإمارات العربية المتحدة</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10">
                <h3 className="text-xl font-bold mb-2">هل تحتاج مساعدة فورية؟</h3>
                <p className="text-muted-foreground mb-4">فريق الدعم لدينا متاح على مدار الساعة للإجابة على استفساراتك.</p>
                <Button className="w-full bg-white text-black hover:bg-white/90">
                  تحدث مع الدعم المباشر
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-card/50 backdrop-blur border-white/10">
              <CardHeader>
                <CardTitle className="text-2xl">أرسل لنا رسالة</CardTitle>
                <CardDescription>سناقوم بالرد عليك في أقرب وقت ممكن</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="first-name" className="text-sm font-medium">الاسم الأول</label>
                      <Input id="first-name" placeholder="محمد" className="bg-background/50 border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="last-name" className="text-sm font-medium">اسم العائلة</label>
                      <Input id="last-name" placeholder="أحمد" className="bg-background/50 border-white/10" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">البريد الإلكتروني</label>
                    <Input id="email" type="email" placeholder="name@example.com" className="bg-background/50 border-white/10" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">الموضوع</label>
                    <Input id="subject" placeholder="استفسار بخصوص..." className="bg-background/50 border-white/10" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">الرسالة</label>
                    <Textarea 
                      id="message" 
                      placeholder="كيف يمكننا مساعدتك؟" 
                      className="min-h-[150px] bg-background/50 border-white/10" 
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                    إرسال الرسالة <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
