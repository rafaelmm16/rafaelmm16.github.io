"use client";

import { type FormEvent, useRef, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/components/language-provider";
import { DATA } from "@/data/resume";
import { fireSubtleConfetti } from "@/lib/confetti";

interface TerminalEntry {
  id: number;
  command: string;
  output: string[];
}

const QUICK_COMMANDS = ["whoami", "now", "skills", "contact", "help", "clear"] as const;

export function InteractiveTerminal({ projectCount }: { projectCount: number }) {
  const { locale } = useLanguage();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>(() => [
    {
      id: 0,
      command: "now",
      output:
        locale === "pt"
          ? [
              "→ Bacharel em Sistemas de Informação",
              "→ Construindo aplicações Web & Mobile (Next.js, React Native, TypeScript)",
              "→ Automatizando rotinas e infraestrutura de TI (Python & PowerShell)",
            ]
          : [
              "→ B.S. in Information Systems",
              "→ Building Web & Mobile apps (Next.js, React Native, TypeScript)",
              "→ Automating IT operations & infrastructure (Python & PowerShell)",
            ],
    },
  ]);
  const counterRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  function executeCommand(rawCmd: string) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    let output: string[];

    if (cmd === "help") {
      output =
        locale === "pt"
          ? [
              "Comandos disponíveis:",
              "  whoami    — Resumo rápido sobre mim",
              "  now       — O que estou construindo e estudando agora",
              "  skills    — Principais tecnologias do dia a dia",
              "  projects  — Resumo dos projetos no GitHub",
              "  contact   — E-mail (copia automaticamente) e redes",
              "  clear     — Limpa o terminal",
            ]
          : [
              "Available commands:",
              "  whoami    — Quick bio summary",
              "  now       — What I'm currently building & studying",
              "  skills    — Core daily tech stack",
              "  projects  — GitHub projects summary",
              "  contact   — Email (auto-copies) & social links",
              "  clear     — Clear terminal output",
            ];
    } else if (cmd === "whoami") {
      output =
        locale === "pt"
          ? [
              `${DATA.name} — São Mateus, ES`,
              "Desenvolvedor Web & Mobile + Técnico em Informática",
              "Foco em performance, código limpo e automação prática.",
            ]
          : [
              `${DATA.name} — São Mateus, ES · Brazil`,
              "Web & Mobile Developer + IT Infrastructure Technician",
              "Focused on performance, clean engineering, and practical automation.",
            ];
    } else if (cmd === "now") {
      output =
        locale === "pt"
          ? [
              "→ Bacharel em Sistemas de Informação",
              "→ Construindo aplicações Web & Mobile (Next.js, React Native, TypeScript)",
              "→ Automatizando rotinas e infraestrutura de TI (Python & PowerShell)",
            ]
          : [
              "→ B.S. in Information Systems",
              "→ Building Web & Mobile apps (Next.js, React Native, TypeScript)",
              "→ Automating IT operations & infrastructure (Python & PowerShell)",
            ];
    } else if (cmd === "skills") {
      output = DATA.skillsByCategory.map(
        (group) =>
          `[${group.category}] ${group.skills.slice(0, 6).join(", ")}...`
      );
    } else if (cmd === "projects") {
      output =
        locale === "pt"
          ? [
              `${projectCount}+ projetos públicos sincronizados automaticamente do GitHub.`,
              "Role até #projects ou pressione Ctrl+K para explorar todos.",
            ]
          : [
              `${projectCount}+ public projects synced automatically from GitHub.`,
              "Scroll down to #projects or press Ctrl+K to explore them all.",
            ];
    } else if (cmd === "contact") {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard
          .writeText(DATA.contact.email)
          .then(() => {
            fireSubtleConfetti();
            toast.success(
              locale === "pt"
                ? `E-mail copiado: ${DATA.contact.email}`
                : `Email copied: ${DATA.contact.email}`
            );
          })
          .catch(() => {});
      }
      output = [
        `Email:    ${DATA.contact.email}`,
        `GitHub:   ${DATA.contact.social.GitHub.url}`,
        `LinkedIn: ${DATA.contact.social.LinkedIn.url}`,
      ];
    } else {
      output = [
        locale === "pt"
          ? `Comando não encontrado: "${cmd}". Digite "help" para ver as opções.`
          : `Command not found: "${cmd}". Type "help" to see available commands.`,
      ];
    }

    const nextId = counterRef.current++;
    setHistory((prev) => [...prev.slice(-6), { id: nextId, command: cmd, output }]);

    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  }

  return (
    <div className="rounded-2xl border border-border/80 bg-zinc-950 text-zinc-100 shadow-lg overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-800/90 bg-zinc-900/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-500/85" />
          <span className="size-2.5 rounded-full bg-amber-400/85" />
          <span className="size-2.5 rounded-full bg-emerald-500/85" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
            <TerminalIcon className="size-3" />
            rafael@portfolio:~
          </span>
        </div>
        <span className="hidden sm:inline font-mono text-[10px] text-zinc-500">
          {locale === "pt" ? "interativo · digite help" : "interactive · type help"}
        </span>
      </div>

      <div
        ref={scrollRef}
        className="max-h-56 overflow-y-auto p-4 font-mono text-xs leading-relaxed space-y-3"
      >
        {history.length === 0 ? (
          <p className="text-zinc-500">
            {locale === "pt"
              ? 'Terminal limpo. Clique em um comando abaixo ou digite "help".'
              : 'Terminal cleared. Click a command below or type "help".'}
          </p>
        ) : (
          history.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 select-none">$</span>
                <span className="text-zinc-100 font-medium">{entry.command}</span>
              </div>
              <div className="pl-4 space-y-0.5 text-zinc-400">
                {entry.output.map((line, i) => (
                  <div key={i} className="wrap-break-word">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-zinc-800/80 bg-zinc-900/50 px-4 py-2.5 space-y-2.5">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 font-mono text-xs">
          <span className="text-emerald-400 select-none">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              locale === "pt"
                ? "Digite um comando (ex: whoami, skills, contact)..."
                : "Type a command (e.g. whoami, skills, contact)..."
            }
            aria-label="Terminal command input"
            className="flex-1 bg-transparent text-zinc-100 placeholder:text-zinc-500 outline-none"
          />
        </form>

        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-indigo-500/50 hover:bg-zinc-800 hover:text-white cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
