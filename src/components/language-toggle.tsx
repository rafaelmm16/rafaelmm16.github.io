"use client";

import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, toggleLocale } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={
        locale === "pt"
          ? "Mudar idioma para Inglês"
          : "Switch language to Portuguese"
      }
      className={cn(
        "inline-flex items-center justify-center cursor-pointer font-mono text-[11px] font-bold tracking-tight text-muted-foreground hover:text-foreground transition-colors uppercase",
        className
      )}
    >
      {locale === "pt" ? "PT" : "EN"}
    </button>
  );
}
