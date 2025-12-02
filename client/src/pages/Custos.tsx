import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign, TrendingUp, AlertCircle, PiggyBank, Wallet } from "lucide-react";

export default function Custos() {
  const costData = [
    { name: 'Presencial (Médio)', custo: 3000, color: '#fbbf24' }, // Amber
    { name: 'Digital (VOA)', custo: 1000, color: '#22d3ee' }, // Cyan
  ];

  const economyData = [
    { name: 'Sem Estratégia', custo: 150000, color: '#94a3b8' }, // Gray
    { name: 'Com Mentoria', custo: 110000, color: '#4ade80' }, // Green
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background/90 backdrop-blur-md border border-white/10 p-3 rounded shadow-xl">
          <p className="font-display font-bold text-foreground">{label}</p>
          <p className="text-primary">
            R$ {payload[0].value.toLocaleString('pt-BR')}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background z-10" />
          {/* Abstract Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>
        <div className="container relative z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-4">
            Investimento & <span className="text-primary">Estratégia</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubra como reduzir custos e viabilizar seu sonho com planejamento financeiro inteligente.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl space-y-12">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-card/30 border-white/5 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Economia no Teórico</CardTitle>
              <PiggyBank className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display font-bold">3x a 5x Menos</div>
              <p className="text-xs text-muted-foreground mt-1">Comparado ao presencial</p>
            </CardContent>
          </Card>
          <Card className="bg-card/30 border-white/5 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Financiamento</CardTitle>
              <Wallet className="h-4 w-4 text-cyan-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display font-bold">Possível</div>
              <p className="text-xs text-muted-foreground mt-1">Estratégias para horas de voo</p>
            </CardContent>
          </Card>
          <Card className="bg-card/30 border-white/5 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Retorno</CardTitle>
              <TrendingUp className="h-4 w-4 text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display font-bold">Carreira Sólida</div>
              <p className="text-xs text-muted-foreground mt-1">Investimento com propósito</p>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Charts */}
        <Tabs defaultValue="comparativo" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-background/50 border border-white/5 p-1">
            <TabsTrigger value="comparativo" className="font-display tracking-wide data-[state=active]:bg-primary/20 data-[state=active]:text-primary">COMPARATIVO DE CUSTOS</TabsTrigger>
            <TabsTrigger value="estrategias" className="font-display tracking-wide data-[state=active]:bg-primary/20 data-[state=active]:text-primary">ESTRATÉGIAS FINANCEIRAS</TabsTrigger>
          </TabsList>
          
          <TabsContent value="comparativo" className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-card/20 border-white/5">
                <CardHeader>
                  <CardTitle className="font-display text-xl">Custo do Curso Teórico</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={costData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="name" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R$${value}`} />
                      <Tooltip content={<CustomTooltip />} cursor={{fill: '#ffffff05'}} />
                      <Bar dataKey="custo" radius={[4, 4, 0, 0]}>
                        {costData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-card/20 border-white/5">
                <CardHeader>
                  <CardTitle className="font-display text-xl">Impacto da Mentoria</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={economyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="name" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R$${value/1000}k`} />
                      <Tooltip content={<CustomTooltip />} cursor={{fill: '#ffffff05'}} />
                      <Bar dataKey="custo" radius={[4, 4, 0, 0]}>
                        {economyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="bg-card/20 border border-white/5 rounded-lg p-6">
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-cyan-400" />
                Por que o Digital é mais barato?
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span><strong>Sem custos de deslocamento:</strong> Estude de casa e economize com transporte e alimentação.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span><strong>Material incluso:</strong> Apostilas e simulados digitais sem custo extra.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span><strong>Otimização de tempo:</strong> Termine em 90 a 120 dias, acelerando sua entrada no mercado.</span>
                </li>
              </ul>
            </div>
          </TabsContent>
          
          <TabsContent value="estrategias" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card/20 border border-white/5 rounded-lg p-6">
                <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-amber-400" />
                  Planejamento Financeiro
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Nossa mentoria inclui estratégias para viabilizar suas horas de voo:
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Cronograma Financeiro:</strong> Planeje seus gastos mês a mês.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Redução de Custos:</strong> Indicação de escolas com melhor custo-benefício.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Voar sem Custos:</strong> Orientações sobre como conseguir oportunidades (em situações específicas).</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-card/20 border border-white/5 rounded-lg p-6">
                <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-400" />
                  Financiamento de Horas
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Se necessário, orientamos sobre como financiar sua formação prática:
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Opções de Crédito:</strong> Análise das melhores taxas do mercado.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Parcelamento:</strong> Negociação direta com escolas parceiras.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Retorno sobre Investimento:</strong> Cálculo de payback após formado.</span>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
