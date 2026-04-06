import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Copy, Check, QrCode } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface PixPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productName: string;
  productPrice: string;
}

const PIX_KEY = "c268fde6-23de-4b02-a074-6b325dff2deb";

const PixPaymentModal = ({ open, onOpenChange, productName, productPrice }: PixPaymentModalProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      toast({ title: "Chave copiada!", description: "Cole no app do seu banco." });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Erro ao copiar", description: "Copie manualmente a chave.", variant: "destructive" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gradient-card border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-gradient-primary text-center">
            Pagamento via Pix
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-6 py-4">
          {/* Product info */}
          <div className="text-center">
            <p className="text-muted-foreground text-sm">Você está comprando</p>
            <p className="font-display text-xl font-bold text-foreground">{productName}</p>
            <p className="text-3xl font-bold text-gradient-primary mt-1">{productPrice}</p>
          </div>

          {/* QR Code placeholder area */}
          <div className="w-48 h-48 rounded-2xl bg-foreground/5 border border-border flex flex-col items-center justify-center gap-2">
            <QrCode className="w-full h-full object-cover rounded-2xl" />
          </div>

          {/* Pix key */}
          <div className="w-full space-y-2">
            <p className="text-sm text-muted-foreground text-center">Chave Pix (Chave aleatoria)</p>
            <div className="flex items-center gap-2 bg-muted/50 rounded-xl px-4 py-3 border border-border">
              <span className="flex-1 text-foreground font-mono text-center tracking-wider">
                {PIX_KEY}
              </span>
              <button
                onClick={handleCopy}
                className="shrink-0 p-2 rounded-lg bg-gradient-primary text-primary-foreground hover:scale-105 transition-transform"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Instructions */}
          <div className="w-full space-y-2 text-sm text-muted-foreground">
            <p className="font-display font-bold text-foreground text-center uppercase tracking-wider">
              Como pagar
            </p>
            <ol className="list-decimal list-inside space-y-1 text-left">
              <li>Abra o app do seu banco</li>
              <li>Escolha pagar com Pix</li>
              <li>Copie a chave acima e cole no app</li>
              <li>Confirme o valor de <strong className="text-foreground">{productPrice}</strong></li>
              <li>Envie o comprovante na aba #ticket no nosso Discord</li>
            </ol>
          </div>

          {/* Discord CTA */}
          <a
            href="https://discord.gg/e9p3bggp"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-accent text-accent-foreground font-display font-bold uppercase tracking-wider hover:scale-105 transition-transform shadow-glow text-sm"
          >
            Enviar Comprovante no Discord
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PixPaymentModal;
