"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, MessageCircle } from "lucide-react";
import { Icons } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  const { locale } = useLanguage();
  const [copied, setCopied] = useState(false);

  const phoneDigits = DATA.contact.tel.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/55${phoneDigits}`;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso caso clipboard não esteja disponível
    }
  }

  return (
    <div className="border rounded-xl p-8 sm:p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-primary-foreground text-sm font-medium">
          {locale === "pt" ? "Contato" : "Contact"}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-5 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          {locale === "pt" ? "Em um Clique" : "Get in Touch"}
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          {locale === "pt"
            ? "Quer conversar sobre uma oportunidade, projeto ou freela? Escolha o canal que preferir abaixo e respondo assim que possível."
            : "Want to chat about an opportunity, project, or collaboration? Pick your preferred channel below and I'll respond as soon as I can."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-transform active:scale-95 hover:opacity-90 cursor-pointer shadow-xs"
          >
            {copied ? (
              <>
                <Check className="size-4" />
                {locale === "pt" ? "E-mail copiado!" : "Email copied!"}
              </>
            ) : (
              <>
                <Copy className="size-4" />
                {locale === "pt" ? "Copiar e-mail" : "Copy email"}
              </>
            )}
          </button>

          {DATA.contact.social.LinkedIn?.url && (
            <Link
              href={DATA.contact.social.LinkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Icons.linkedin className="size-4" />
              LinkedIn
            </Link>
          )}

          {DATA.contact.social.GitHub?.url && (
            <Link
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Icons.github className="size-4" />
              GitHub
            </Link>
          )}

          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            <MessageCircle className="size-4" />
            WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}
