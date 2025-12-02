import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "Qual é o grau de escolaridade exigido para poder começar o curso?",
      answer: "Para iniciar o curso teórico de Piloto Privado, não é exigido grau de escolaridade específico, mas é recomendável ter o Ensino Médio completo ou estar cursando, pois será exigido para a emissão da licença."
    },
    {
      question: "A partir de qual idade posso me inscrever?",
      answer: "Você pode iniciar os estudos teóricos a qualquer idade, mas para realizar as horas de voo e obter a licença de Piloto Privado, é necessário ter no mínimo 18 anos completos."
    },
    {
      question: "Existe idade máxima para se tornar Piloto?",
      answer: "Não existe uma idade máxima regulamentada para se tornar piloto, desde que você consiga obter o Certificado Médico Aeronáutico (CMA) correspondente à licença desejada."
    },
    {
      question: "Precisa fazer faculdade para ser Piloto?",
      answer: "Não, a formação de piloto não exige curso superior. O requisito mínimo de escolaridade para a licença de Piloto Comercial é o Ensino Médio completo. No entanto, ter um curso superior pode ser um diferencial em processos seletivos de grandes companhias aéreas."
    },
    {
      question: "Precisa saber falar Inglês para ser Piloto?",
      answer: "Para o curso de Piloto Privado, o inglês não é obrigatório. Porém, para a carreira profissional (Piloto Comercial e Linha Aérea), o inglês é fundamental e exigido (nível ICAO 4 ou superior) para voos internacionais e para a maioria das companhias aéreas."
    },
    {
      question: "Posso ter tatuagem, Piercing ou usar óculos?",
      answer: "Sim, o uso de óculos é permitido, desde que a visão seja corrigida para os padrões exigidos no exame médico (CMA). Tatuagens e piercings também são permitidos, desde que não sejam ofensivos ou visíveis com o uniforme, dependendo da política da empresa aérea."
    },
    {
      question: "Pode ter Diabetes?",
      answer: "Depende do tipo e do controle da diabetes. Casos controlados podem ser aprovados no exame médico (CMA), mas cada caso é avaliado individualmente por um médico credenciado pela ANAC."
    },
    {
      question: "Monocular, pode ser Piloto?",
      answer: "A visão monocular geralmente é impeditiva para a obtenção do CMA de 1ª Classe (exigido para Piloto Comercial), mas pode ser aceita para Piloto Privado (CMA de 2ª Classe) em condições específicas e após avaliação médica."
    },
    {
      question: "Daltônico pode ser Piloto?",
      answer: "O daltonismo pode impor restrições, como a proibição de voos noturnos. A avaliação é feita durante o exame de saúde pericial (CMA) através de testes específicos de percepção de cores."
    },
    {
      question: "Existe limite de altura máxima ou mínima para ser Piloto?",
      answer: "Não há um limite estrito regulamentado, mas a altura deve permitir que o piloto alcance todos os comandos da aeronave e tenha visibilidade externa adequada. Aeronaves de instrução menores podem ter limitações ergonômicas para pessoas muito altas."
    },
    {
      question: "É possível estudar as matérias de PP por conta própria?",
      answer: "Sim, é possível estudar por conta própria para a banca da ANAC de Piloto Privado. No entanto, um curso estruturado (como o nosso) oferece orientação, tira-dúvidas e aumenta significativamente as chances de aprovação."
    },
    {
      question: "Precisa passar na Prova da ANAC para começar a voar?",
      answer: "Não é obrigatório passar na prova da ANAC para iniciar as horas de voo, mas é altamente recomendável ter o conhecimento teórico antes da prática. Além disso, a aprovação na banca é requisito para o cheque (exame prático) final."
    },
    {
      question: "Quantas vezes no ano ocorre a prova da ANAC, onde é divulgado?",
      answer: "As provas da ANAC são agendadas pelo próprio candidato e realizadas em centros credenciados (FGV) durante todo o ano. Não há datas fixas como em vestibulares."
    },
    {
      question: "Como é a prova da ANAC, quantas questões eu preciso acertar?",
      answer: "A prova de Piloto Privado é composta por 5 matérias, com 20 questões cada. É necessário acertar no mínimo 70% (14 questões) em cada matéria para ser aprovado."
    },
    {
      question: "Quanto tempo leva para concluir o Curso Teórico?",
      answer: "No nosso formato digital, você segue nosso cronograma e pode finalizar as aulas em 90 a 120 dias, ou acelerar para se formar ainda antes, dependendo da sua dedicação."
    },
    {
      question: "Ainda não tenho nenhum conhecimento sobre aviação. Esse produto é para mim?",
      answer: "Sim! O curso foi desenhado para levar o aluno do zero absoluto até o conhecimento necessário para a aprovação na ANAC e o início da prática de voo."
    },
    {
      question: "Tenho dificuldades em matemática, vou conseguir aprender?",
      answer: "Sim. A matemática utilizada na aviação para Piloto Privado é básica (operações fundamentais, regra de três). Nossa didática foca em ensinar de forma prática e aplicada."
    },
    {
      question: "Quais são as formas de pagamento?",
      answer: "Oferecemos diversas formas de pagamento, incluindo cartão de crédito (com parcelamento), boleto bancário e PIX. Consulte as condições atuais na página de inscrição."
    },
    {
      question: "Como vou receber o meu acesso?",
      answer: "Após a confirmação do pagamento, você receberá um e-mail automático com os dados de login e senha para acessar nossa plataforma de ensino imediatamente."
    },
    {
      question: "O conteúdo é ao vivo ou gravado?",
      answer: "O conteúdo principal é gravado para você assistir quando quiser. Além disso, temos mentorias e suporte para tirar dúvidas."
    },
    {
      question: "Por quanto tempo vou ter acesso?",
      answer: "O tempo de acesso varia conforme o plano adquirido, mas garantimos tempo suficiente para você concluir seus estudos com tranquilidade."
    },
    {
      question: "Qual é a área de membros utilizada?",
      answer: "Utilizamos uma plataforma de ensino dedicada, intuitiva e segura, onde você encontra todas as aulas, materiais e simulados organizados."
    },
    {
      question: "A plataforma de pagamento é segura?",
      answer: "Sim, utilizamos plataformas de pagamento líderes de mercado com criptografia de ponta para garantir a segurança dos seus dados."
    },
    {
      question: "Por que o número de inscrições é limitada?",
      answer: "Limitamos as inscrições para garantir que possamos dar o suporte e a mentoria individualizada que prometemos a cada aluno."
    },
    {
      question: "Quanto custa a prova Teórica da ANAC?",
      answer: "O valor da taxa de inscrição para a prova da ANAC é definido pela FGV e sofre reajustes periódicos. Consulte o site da FGV para o valor atualizado."
    },
    {
      question: "Se eu reprovar na prova da ANAC, posso fazer de novo?",
      answer: "Sim, você pode refazer a prova quantas vezes forem necessárias, pagando novamente a taxa de inscrição. Se reprovar em até 2 matérias, pode refazer apenas essas (segunda época)."
    },
    {
      question: "Quanto custa a hora de voo prática?",
      answer: "O custo da hora de voo varia muito conforme a aeronave e a escola. Em média, para um avião de instrução básico (como um Cessna 150), o valor gira em torno de R$ 400 a R$ 600 por hora."
    },
    {
      question: "Eu posso fazer o Curso Teórico com vocês e fazer a segunda etapa (as horas de voo) em outro lugar mais perto de minha casa?",
      answer: "Sim! O curso teórico é válido em todo o território nacional. Você pode estudar conosco e voar em qualquer aeroclube ou escola homologada perto de você. Nós inclusive ajudamos a escolher a melhor opção."
    }
  ];

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background z-10" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>
        <div className="container relative z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-4">
            Perguntas <span className="text-primary">Frequentes</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tire suas dúvidas sobre a carreira, o curso e a metodologia VOA.
          </p>
        </div>
      </div>

      <div className="container max-w-3xl">
        <Card className="bg-card/20 border-white/5 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-xl">
              <HelpCircle className="h-5 w-5 text-primary" />
              Dúvidas Gerais
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                  <AccordionTrigger className="text-left hover:text-primary transition-colors font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
