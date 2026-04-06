import { MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contato" className="border-t border-border py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-display text-2xl font-bold text-gradient-primary tracking-wider">
            MC STORE
          </span>
          <p className="text-sm text-muted-foreground mt-1">
            A melhor loja de contas Minecraft do Brasil.
          </p>
        </div>

        <a
          href="https://discord.gg/e9p3bggp"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-display font-bold uppercase tracking-wider hover:scale-105 transition-transform shadow-glow"
        >
          <MessageCircle className="w-5 h-5" />
          Discord
        </a>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">
          © 2026 MC Store. Todos os direitos reservados. Não somos afiliados à Mojang Studios.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
