import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Plane, TrendingUp, Users, BookOpen, Monitor, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-cockpit.png" 
            alt="Cockpit view" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        </div>

        {/* Content */}
        <div className="container relative z-10 text-center space-y-8 max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md text-primary text-sm font-medium tracking-wide animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            METODOLOGIA VOA
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white drop-shadow-lg animate-fade-in-up delay-100">
            Do Zero ao <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-primary animate-gradient-x">
              Cockpit
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            O curso do Piloto Privado de Avião é o primeiro passo para você se tornar Piloto.
            Orientação completa do estudo à prática, sem perder tempo com desinformação.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <Link href="/etapas">
              <Button size="lg" className="h-14 px-8 text-lg font-display tracking-wide bg-primary hover:bg-primary/90 shadow-[0_0_20px_-5px_var(--primary)] transition-all hover:scale-105">
                QUERO SER PILOTO
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-display tracking-wide border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white hover:text-white transition-all">
              ASSISTA COMO FUNCIONA
            </Button>
          </div>
          
          <div className="pt-8 animate-fade-in-up delay-500">
            <p className="text-sm font-medium text-primary tracking-wider uppercase mb-2">
              +1.000 alunos já orientados rumo ao voo real
            </p>
            <p className="text-xs text-muted-foreground">
              Passo a passo validado e acompanhamento prático.
            </p>
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold tracking-tight mb-4">
            Maiores <span className="text-primary">Diferenciais</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Aqui o foco é você: tratamos o seu sonho de ser Piloto como missão — com atenção individual, método claro e compromisso real com o seu resultado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: BookOpen,
              title: "Estude Certo",
              desc: "Acesso imediato ao Curso Teórico do Piloto Privado com didática de quem voa e ensina a mais de 10 anos.",
              color: "text-cyan-400"
            },
            {
              icon: ShieldCheck,
              title: "Aplique com Segurança",
              desc: "Exercícios, simulados e correções orientadas para garantir sua aprovação na ANAC.",
              color: "text-amber-400"
            },
            {
              icon: Plane,
              title: "Decole no Mundo Real",
              desc: "Mentoria VOA para CMA, planejamento financeiro e horas de voo.",
              color: "text-primary"
            }
          ].map((feature, i) => (
            <Card key={i} className="group bg-card/50 border-white/5 backdrop-blur-sm hover:bg-card/80 transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_30px_-10px_rgba(var(--primary),0.3)]">
              <CardHeader>
                <feature.icon className={`h-10 w-10 ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-500`} />
                <CardTitle className="font-display text-xl tracking-wide">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Quem Somos Section */}
      <section className="container py-20">
        <div className="bg-card/20 border border-white/5 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">Quem Somos</h2>
              <h3 className="text-xl text-primary font-medium mb-4">Comandantes Vinícius Domingues e Ricardo Domingues</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Irmãos e de família humilde, sempre sonhamos em voar, mas durante muito tempo sofremos com a dificuldade da DESINFORMAÇÃO e com a falta de pessoas para nos ajudar com os nossos sonhos.
                </p>
                <p>
                  Porém, após termos superado todos os desafios e termos conquistado os nossos sonhos há mais de 10 anos, hoje vivemos com o propósito de ajudar a todos que também sonham em se tornar um Piloto de avião, mas de forma que ninguém mais sofra com a falta da informação correta assim como nós sofremos.
                </p>
                <p>
                  Fisicamente nós e o Grupo da Sou Piloto estamos em Ribeirão Preto, onde voamos no Aeroporto Doutor Leite Lopes - SBRP - RAO.
                </p>
              </div>
              <Button className="mt-8" variant="secondary">
                CONHEÇA NOSSA HISTÓRIA
              </Button>
            </div>
            <div className="relative h-full min-h-[300px] rounded-xl overflow-hidden border border-white/10 group">
              <img 
                src="https://soupiloto.com.br/wp-content/uploads/2024/06/19.png" 
                alt="Comandantes Vinícius e Ricardo Domingues" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* O que você recebe Section */}
      <section className="container pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-display font-bold tracking-tight">
              O que você recebe ao se <span className="text-primary">Inscrever</span>
            </h2>
            
            <div className="space-y-4">
              {[
                "Curso Teórico completo Piloto Privado (Meteorologia, CTA, Teoria de Voo, Navegação, Regulamentos)",
                "Mentoria VOA: orientação individual ou em grupo para tirar todas as dúvidas críticas",
                "Planejamento financeiro de formação (inclusive opções para viabilizar horas)",
                "Materiais e simulados atualizados",
                "Comunidade de alunos e suporte"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <div className="mt-1 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 transition-colors shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground/80 group-hover:text-foreground transition-colors">{item}</span>
                </div>
              ))}
            </div>

            <Link href="/etapas">
              <Button className="mt-8" size="lg">
                QUERO SER PILOTO AGORA
              </Button>
            </Link>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-background/50 backdrop-blur-sm aspect-video">
              <img 
                src="/images/airline-jet.png" 
                alt="Airline Jet" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
