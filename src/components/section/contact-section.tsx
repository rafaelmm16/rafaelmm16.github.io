"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Icons } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { fireSubtleConfetti } from "@/lib/confetti";

export default function ContactSection() {
  const { locale } = useLanguage();
  const [copied, setCopied] = useState(false);

  const phoneDigits = DATA.contact.tel.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/55${phoneDigits}`;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
      fireSubtleConfetti();
      toast.success(
        locale === "pt"
          ? `E-mail copiado: ${DATA.contact.email}`
          : `Email copied: ${DATA.contact.email}`
      );
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(
        locale === "pt"
          ? "Não foi possível copiar o e-mail."
          : "Could not copy email."
      );
    }
  }

  return (
    <div className="border border-border/80 bg-card/60 backdrop-blur-xs rounded-2xl p-8 sm:p-10 relative overflow-visible">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden"
      >
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-linear-to-r from-sky-500/15 via-indigo-500/20 to-emerald-500/15 blur-3xl" />
      </div>
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2 shadow-sm">
        <span className="text-primary-foreground text-sm font-medium">
          {locale === "pt" ? "Contato" : "Contact"}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-2xl overflow-hidden">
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

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 cursor-pointer shadow-xs"
          >
            {copied ? (
              <>
                <Check className="size-4 text-emerald-400 dark:text-emerald-600" />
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
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/85 backdrop-blur-xs px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted hover:border-foreground/20 active:scale-95"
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
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/85 backdrop-blur-xs px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted hover:border-foreground/20 active:scale-95"
            >
              <Icons.github className="size-4" />
              GitHub
            </Link>
          )}

          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/85 backdrop-blur-xs px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted hover:border-emerald-500/40 active:scale-95"
          >
            <MessageCircle className="size-4 text-emerald-600 dark:text-emerald-400" />
            WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}
