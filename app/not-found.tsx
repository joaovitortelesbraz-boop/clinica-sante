import { Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center py-24">
      <Container className="text-center">
        <span className="font-display text-7xl font-semibold text-sante-sage">404</span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-sante-deep">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-warm-500">
          O conteúdo que você procura pode ter sido movido ou não existe mais.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" icon={<Home className="size-4" />} iconPosition="left">
            Voltar para o início
          </Button>
        </div>
      </Container>
    </section>
  );
}
