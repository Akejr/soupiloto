import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Plane, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Início" },
    { href: "/etapas", label: "Metodologia VOA" },
    { href: "/custos", label: "Investimento" },
    { href: "/faq", label: "Dúvidas Frequentes" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Background Elements */}
      <div className="fixed inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background pointer-events-none" />
      
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 shadow-lg shadow-black/5">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-display font-bold text-xl tracking-wider hover:text-primary transition-colors">
              <Plane className="h-6 w-6 text-primary animate-pulse-slow" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                SOU<span className="text-primary">PILOTO</span>
              </span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary relative group",
                    location === item.href
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                  <span className={cn(
                    "absolute -bottom-1 left-0 w-full h-0.5 bg-primary scale-x-0 transition-transform group-hover:scale-x-100",
                    location === item.href && "scale-x-100"
                  )} />
                </a>
              </Link>
            ))}
            <Button variant="outline" className="ml-4 border-primary/50 text-primary hover:bg-primary/10 hover:text-primary font-display tracking-wide">
              QUERO SER PILOTO
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl p-4 space-y-4 animate-in slide-in-from-top-5">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={cn(
                    "block py-2 text-base font-medium transition-colors hover:text-primary",
                    location === item.href
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Button className="w-full mt-4 font-display tracking-wide">
              QUERO SER PILOTO
            </Button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 relative pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/50 backdrop-blur-sm py-12 mt-12">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Plane className="h-5 w-5 text-primary" />
              <span className="text-lg font-display font-bold tracking-wider text-foreground">
                SOU<span className="text-primary">PILOTO</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Escola de Aviação Civil focada em realizar seu sonho de voar com método, segurança e economia.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-display font-bold text-foreground">Contato</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Email: contato@soupiloto.com.br</p>
              <p>WhatsApp: (16) 98153-5333</p>
              <p>Base: Aeroporto Doutor Leite Lopes (SBRP)</p>
              <p>Ribeirão Preto - SP</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-bold text-foreground">Legal</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              "Nenhuma informação contida neste produto deve ser interpretada como uma afirmação de resultados. Qualquer referência ao desempenho passado ou potencial de uma estratégia abordada no conteúdo não é, e não deve ser interpretada como uma recomendação ou como garantia de qualquer resultado específico."
            </p>
            <p className="text-xs text-muted-foreground pt-4">
              SouPiloto | © Copyright 2023
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
