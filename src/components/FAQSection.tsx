import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "O que é uma conta Full Access?",
    a: "Uma conta Full Access permite que você altere skin, nome de usuário e tenha acesso completo ao Minecraft Java e/ou Bedrock Edition.",
  },
  {
    q: "A entrega é realmente instantânea?",
    a: "Sim! Após a confirmação do pagamento, os dados da conta são enviados automaticamente para o seu e-mail e/ou Discord.",
  },
  {
    q: "Quais formas de pagamento aceitas?",
    a: "Aceitamos PIX, cartão de crédito, boleto bancário e criptomoedas. Tudo com total segurança.",
  },
  {
    q: "E se a conta parar de funcionar?",
    a: "Dentro do período de garantia, fazemos a substituição gratuita imediata. Basta entrar em contato pelo nosso Discord.",
  },
  {
    q: "Posso usar em servidores como Hypixel?",
    a: "Sim! Nossas contas Premium e Deluxe são compatíveis com todos os servidores populares, incluindo Hypixel.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-primary">Perguntas Frequentes</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl bg-gradient-card border border-border px-6 data-[state=open]:shadow-glow transition-shadow"
              >
                <AccordionTrigger className="font-display text-lg font-bold text-foreground hover:no-underline hover:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
