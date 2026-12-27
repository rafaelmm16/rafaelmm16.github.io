"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import {
  Briefcase,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  GitCommitHorizontal,
  GraduationCap,
  Home,
  Languages,
  Mail,
  MessageCircle,
  Moon,
  Search,
  Sun,
  Terminal,
  User,
  Wallet,
} from "lucide-react";
import { Icons } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { DATA } from "@/data/resume";
import { fireSubtleConfetti } from "@/lib/confetti";

export function openCommandMenu() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-command-menu"));
  }
}

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { locale, toggleLocale } = useLanguage();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }

    function handleCustomOpen() {
      setOpen(true);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-menu", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-menu", handleCustomOpen);
    };
  }, []);

  function runAndClose(action: () => void) {
    setOpen(false);
    action();
  }

  function navigateToSection(hash: string) {
    runAndClose(() => {
      if (pathname !== "/") {
        router.push(`/${hash}`);
      } else {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.hash = hash;
        }
      }
    });
  }

  async function handleCopyEmail() {
    runAndClose(async () => {
      try {
        await navigator.clipboard.writeText(DATA.contact.email);
        fireSubtleConfetti();
        toast.success(
          locale === "pt"
            ? `E-mail copiado: ${DATA.contact.email}`
            : `Email copied: ${DATA.contact.email}`
        );
      } catch {
        toast.error(
          locale === "pt"
            ? "Não foi possível copiar o e-mail."
            : "Could not copy email."
        );
      }
    });
  }

  const phoneDigits = DATA.contact.tel.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/55${phoneDigits}`;

  const itemClass =
    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/90 cursor-pointer select-none transition-colors aria-selected:bg-muted aria-selected:text-foreground";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-background/65 backdrop-blur-sm p-4 pt-[14vh]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card/95 shadow-2xl backdrop-blur-xl"
          >
            <Command label="Menu de comandos">
              <div className="flex items-center gap-2.5 border-b border-border px-3.5">
                <Search className="size-4 text-muted-foreground shrink-0" />
                <Command.Input
                  autoFocus
                  placeholder={
                    locale === "pt"
                      ? "Digite um comando ou busque uma seção..."
                      : "Type a command or search a section..."
                  }
                  className="flex h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <kbd className="hidden sm:inline-flex items-center rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[340px] overflow-y-auto p-2 space-y-1">
                <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                  {locale === "pt"
                    ? "Nenhum resultado encontrado."
                    : "No results found."}
                </Command.Empty>

                <Command.Group
                  heading={locale === "pt" ? "Navegação" : "Navigation"}
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"
                >
                  <Command.Item
                    onSelect={() => runAndClose(() => router.push("/"))}
                    className={itemClass}
                  >
                    <Home className="size-4 text-muted-foreground" />
                    {locale === "pt" ? "Início" : "Home"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateToSection("#about")}
                    className={itemClass}
                  >
                    <User className="size-4 text-muted-foreground" />
                    {locale === "pt" ? "Sobre" : "About"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateToSection("#terminal")}
                    className={itemClass}
                  >
                    <Terminal className="size-4 text-muted-foreground" />
                    {locale === "pt"
                      ? "Terminal Interativo"
                      : "Interactive Terminal"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateToSection("#work")}
                    className={itemClass}
                  >
                    <Briefcase className="size-4 text-muted-foreground" />
                    {locale === "pt"
                      ? "Experiência Profissional"
                      : "Work Experience"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateToSection("#education")}
                    className={itemClass}
                  >
                    <GraduationCap className="size-4 text-muted-foreground" />
                    {locale === "pt" ? "Educação" : "Education"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateToSection("#skills")}
                    className={itemClass}
                  >
                    <Code2 className="size-4 text-muted-foreground" />
                    {locale === "pt" ? "Habilidades" : "Skills"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateToSection("#projects")}
                    className={itemClass}
                  >
                    <FolderGit2 className="size-4 text-muted-foreground" />
                    {locale === "pt" ? "Projetos" : "Projects"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateToSection("#finance-os")}
                    className={itemClass}
                  >
                    <Wallet className="size-4 text-muted-foreground" />
                    Finance OS (Finance-SOS)
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runAndClose(() => router.push("/commits"))}
                    className={itemClass}
                  >
                    <GitCommitHorizontal className="size-4 text-muted-foreground" />
                    {locale === "pt"
                      ? "Histórico de Commits"
                      : "Commit History"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateToSection("#contact")}
                    className={itemClass}
                  >
                    <Mail className="size-4 text-muted-foreground" />
                    {locale === "pt" ? "Contato" : "Contact"}
                  </Command.Item>
                </Command.Group>

                <Command.Separator className="my-1 h-px bg-border" />

                <Command.Group
                  heading={locale === "pt" ? "Ações Rápidas" : "Quick Actions"}
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"
                >
                  <Command.Item
                    onSelect={handleCopyEmail}
                    className={itemClass}
                  >
                    <Copy className="size-4 text-muted-foreground" />
                    {locale === "pt" ? "Copiar e-mail" : "Copy email"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runAndClose(() => {
                        fireSubtleConfetti();
                        toast.success(
                          locale === "pt"
                            ? "Abrindo currículo em PDF..."
                            : "Opening resume PDF..."
                        );
                        window.open("/curriculo.pdf", "_blank", "noopener,noreferrer");
                      })
                    }
                    className={itemClass}
                  >
                    <FileText className="size-4 text-muted-foreground" />
                    {locale === "pt" ? "Baixar Currículo (PDF)" : "Download Resume (PDF)"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runAndClose(() => {
                        const nextTheme =
                          resolvedTheme === "dark" ? "light" : "dark";
                        setTheme(nextTheme);
                        toast(
                          locale === "pt"
                            ? `Tema alterado para ${nextTheme === "dark" ? "Escuro" : "Claro"}`
                            : `Switched to ${nextTheme === "dark" ? "Dark" : "Light"} theme`
                        );
                      })
                    }
                    className={itemClass}
                  >
                    {resolvedTheme === "dark" ? (
                      <Sun className="size-4 text-muted-foreground" />
                    ) : (
                      <Moon className="size-4 text-muted-foreground" />
                    )}
                    {locale === "pt" ? "Alternar tema" : "Toggle theme"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runAndClose(() => {
                        const nextLocale = locale === "pt" ? "en" : "pt";
                        toggleLocale();
                        toast(
                          nextLocale === "pt"
                            ? "Idioma alterado para Português (PT-BR)"
                            : "Language switched to English (EN)"
                        );
                      })
                    }
                    className={itemClass}
                  >
                    <Languages className="size-4 text-muted-foreground" />
                    {locale === "pt"
                      ? "Trocar idioma para Inglês (EN)"
                      : "Switch language to Portuguese (PT-BR)"}
                  </Command.Item>
                </Command.Group>

                <Command.Separator className="my-1 h-px bg-border" />

                <Command.Group
                  heading={locale === "pt" ? "Redes & Links" : "Social & Links"}
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"
                >
                  <Command.Item
                    onSelect={() =>
                      runAndClose(() =>
                        window.open(
                          DATA.contact.social.GitHub.url,
                          "_blank",
                          "noopener,noreferrer"
                        )
                      )
                    }
                    className={itemClass}
                  >
                    <Icons.github className="size-4 text-muted-foreground" />
                    GitHub
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runAndClose(() =>
                        window.open(
                          DATA.contact.social.LinkedIn.url,
                          "_blank",
                          "noopener,noreferrer"
                        )
                      )
                    }
                    className={itemClass}
                  >
                    <Icons.linkedin className="size-4 text-muted-foreground" />
                    LinkedIn
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runAndClose(() =>
                        window.open(whatsappUrl, "_blank", "noopener,noreferrer")
                      )
                    }
                    className={itemClass}
                  >
                    <MessageCircle className="size-4 text-muted-foreground" />
                    WhatsApp
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
