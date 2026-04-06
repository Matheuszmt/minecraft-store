import { useState } from "react";
import { motion } from "framer-motion";
import { Crown, Star, Gem, ShoppingCart, Check } from "lucide-react";
import PixPaymentModal from "./PixPaymentModal";

const products = [
  {
    name: "Conta Full Access",
    price: "R$ 34,90",
    icon: Star,
    gradient: "bg-gradient-accent",
    features: [
      "Full Access",
      "Sem capa",
      "Java Edition",
      "Entrega em tempo real",
      "Garantia Vitalícia",
    ],
    popular: false,
  },
];

const ProductsSection = () => {
  const [selectedProduct, setSelectedProduct] = useState<{ name: string; price: string } | null>(null);

  return (
    <section id="produtos" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-primary">Nossas Contas</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Escolha o plano ideal para sua jogatina. Todas com entrega rápida e garantia.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`w-full max-w-sm relative rounded-2xl bg-gradient-card border border-border p-8 flex flex-col shadow-card hover:shadow-glow transition-shadow duration-300 ${product.popular ? "ring-2 ring-primary scale-105" : ""
                }`}
            >
              {product.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
                  Mais Popular
                </span>
              )}

              <div className={`w-14 h-14 rounded-xl ${product.gradient} flex items-center justify-center mb-6`}>
                <product.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                {product.name}
              </h3>
              <p className="text-3xl font-bold text-gradient-primary mb-6">
                {product.price}
              </p>

              <ul className="flex-1 space-y-3 mb-8">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSelectedProduct({ name: product.name, price: product.price })}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-display font-bold uppercase tracking-wider hover:scale-105 transition-transform shadow-glow"
              >
                <ShoppingCart className="w-5 h-5" />
                Comprar via Pix
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <PixPaymentModal
        open={!!selectedProduct}
        onOpenChange={(open) => !open && setSelectedProduct(null)}
        productName={selectedProduct?.name ?? ""}
        productPrice={selectedProduct?.price ?? ""}
      />
    </section>
  );
};

export default ProductsSection;
