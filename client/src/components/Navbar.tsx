import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              Pokee AI
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="/#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            المميزات
          </a>
          <a href="/#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            كيف يعمل
          </a>
          <a href="/#pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            الأسعار
          </a>
          <Link href="/contact">
            <span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">
              تواصل معنا
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:flex hover:text-primary hover:bg-primary/10">
              تسجيل الدخول
            </Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_-5px_var(--color-primary)]">
              ابدأ مجاناً
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
