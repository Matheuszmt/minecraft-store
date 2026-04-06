import { motion } from "framer-motion";
import { Shield, Zap, Headphones, Lock, RefreshCw, Award } from "lucide-react";

const features = [
  { icon: Zap, title: "Entrega Instantânea", desc: "Receba sua conta em segundos após a confirmação do pagamento." },
  { icon: Shield, title: "Garantia Total", desc: "Todas as contas possuem garantia. Substituição grátis se houver problema." },
  { icon: Headphones, title: "Suporte 24/7", desc: "Nossa equipe está sempre disponível para ajudar via Discord." },
  { icon: Lock, title: "100% Seguro", desc: "Pagamento criptografado e dados protegidos com alta segurança." },
  { icon: RefreshCw, title: "Reposição Grátis", desc: "Se sua conta apresentar qualquer problema, fazemos a troca imediata." },
  { icon: Award, title: "+10.000 Vendas", desc: "Milhares de clientes satisfeitos. Somos referência no mercado." },
];

const FeaturesSection = () => {
  return (
    <section id="garantias" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-primary">Por que nos escolher?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Confiança, qualidade e velocidade em cada venda.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl bg-gradient-card border border-border p-6 hover:shadow-glow transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
