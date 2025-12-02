import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Plane, BookOpen, Award, Clock, Map, GraduationCap } from "lucide-react";

export default function Etapas() {
  const steps = [
    {
      id: 1,
      title: "Metodologia VOA",
      subtitle: "O Início da Jornada",
      desc: "O primeiro passo é o Curso Teórico de Piloto Privado, a porta de entrada. Aqui você recebe assessoria personalizada para guiar cada etapa da sua formação.",
      icon: GraduationCap,
      details: [
        { label: "Foco", value: "Planejamento" },
        { label: "Suporte", value: "Assessoria Completa" },
        { label: "Meta", value: "Base Sólida" },
        { label: "Diferencial", value: "Mentoria" }
      ],
      color: "text-cyan-400",
      borderColor: "border-cyan-400/30"
    },
    {
      id: 2,
      title: "Curso Teórico",
      subtitle: "Base da Formação",
      desc: "Estudo das 5 matérias essenciais (Meteorologia, Navegação, etc.) para compreender a operação da aeronave e passar na prova da ANAC.",
      icon: BookOpen,
      details: [
        { label: "Duração", value: "90 a 120 dias" },
        { label: "Formato", value: "100% Digital" },
        { label: "Conteúdo", value: "5 Matérias + Extras" },
        { label: "Objetivo", value: "Aprovação ANAC" }
      ],
      color: "text-blue-400",
      borderColor: "border-blue-400/30"
    },
    {
      id: 3,
      title: "Horas de Voo",
      subtitle: "A Prática",
      desc: "Após a teoria e o CMA, inicia-se a fase prática. Orientamos onde voar (Ribeirão Preto/SP ou escolas parceiras) para otimizar custos e aprendizado.",
      icon: Plane,
      details: [
        { label: "Requisito", value: "Teoria + CMA" },
        { label: "Local", value: "Flexível" },
        { label: "Foco", value: "Pilotagem Real" },
        { label: "Suporte", value: "Escolha da Escola" }
      ],
      color: "text-indigo-400",
      borderColor: "border-indigo-400/30"
    },
    {
      id: 4,
      title: "Piloto Comercial",
      subtitle: "Profissionalização",
      desc: "O passo seguinte ao PP. Exige média de 110h adicionais. Com nossas estratégias, é possível reduzir custos e até voar sem custos em certas situações.",
      icon: Award,
      details: [
        { label: "Horas", value: "+110h (Média)" },
        { label: "Custo", value: "Estratégias de Redução" },
        { label: "Objetivo", value: "Carreira Profissional" },
        { label: "Diferencial", value: "Planejamento Financeiro" }
      ],
      color: "text-amber-400",
      borderColor: "border-amber-400/30"
    },
    {
      id: 5,
      title: "Carreira na Aviação",
      subtitle: "O Objetivo Final",
      desc: "Com a formação concluída, você estará pronto para o mercado. Nossa mentoria inclui posicionamento e relacionamento para construir sua carreira.",
      icon: Map,
      details: [
        { label: "Networking", value: "Comunidade" },
        { label: "Preparo", value: "Seleções" },
        { label: "Visão", value: "Longo Prazo" },
        { label: "Sucesso", value: "Cockpit" }
      ],
      color: "text-primary",
      borderColor: "border-primary/30"
    }
  ];

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/cessna-training.png" 
            alt="Training Flight" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        </div>
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-4">
            Os 5 Passos da <span className="text-primary">Formação</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Um roteiro claro e validado para você sair do zero e chegar ao cockpit, guiado pela metodologia VOA.
          </p>
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="container max-w-4xl">
        <div className="relative space-y-12">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent -translate-x-1/2 hidden md:block" />

          {steps.map((step, index) => (
            <div key={step.id} className={`relative flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Timeline Node (Desktop) */}
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-10 hidden md:block shadow-[0_0_10px_var(--primary)]">
                <div className="absolute inset-0 bg-primary/50 rounded-full animate-ping opacity-20"></div>
              </div>

              {/* Content Card */}
              <div className="w-full md:w-1/2 group">
                <Card className={`bg-card/40 backdrop-blur-md border-white/5 hover:bg-card/60 transition-all duration-500 hover:border-primary/30 relative overflow-hidden`}>
                  {/* Glass Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className={`${step.borderColor} ${step.color} bg-background/50 backdrop-blur-sm`}>
                        PASSO {step.id}
                      </Badge>
                      <step.icon className={`h-6 w-6 ${step.color}`} />
                    </div>
                    <CardTitle className="font-display text-2xl tracking-wide">{step.title}</CardTitle>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{step.subtitle}</p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {step.desc}
                    </p>
                    
                    <Separator className="bg-white/10" />
                    
                    <div className="grid grid-cols-2 gap-3">
                      {step.details.map((detail, i) => (
                        <div key={i} className="bg-background/30 rounded p-2 border border-white/5">
                          <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">{detail.label}</p>
                          <p className="text-sm font-medium text-foreground">{detail.value}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Spacer for alternate side */}
              <div className="w-full md:w-1/2 hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
