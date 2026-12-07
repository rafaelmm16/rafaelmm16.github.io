"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const { locale } = useLanguage();

  return (
    <div className="min-h-[calc(100vh-12rem)] flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="flex flex-col items-center text-center max-w-md relative">
          <h1 className="text-[160px] sm:text-[200px] font-semibold font-mono bg-linear-to-b from-primary/30 to-secondary/10 text-transparent bg-clip-text absolute -top-36 sm:-top-40 left-1/2 -translate-x-1/2 mask-[linear-gradient(to_bottom,black,black_20%,transparent_80%)] tracking-tighter uppercase select-none pointer-events-none">
            404
          </h1>
          <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-foreground mb-2 relative z-10">
            {locale === "pt" ? "Página não encontrada" : "Page Not Found"}
          </h2>
          <p className="text-muted-foreground mb-8 text-balance tracking-tight font-medium relative z-10">
            {locale === "pt"
              ? "A página que você está procurando não existe ou foi movida."
              : "The page you're looking for doesn't exist or may have been moved."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 relative z-10">
            <Link href="/">
              <Button variant="outline" className="gap-2 cursor-pointer">
                <Home className="h-4 w-4" />
                {locale === "pt" ? "Voltar ao Início" : "Go to Home"}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
