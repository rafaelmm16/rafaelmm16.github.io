"use client";

import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Alternar tema"
      className={cn(
        "inline-flex items-center justify-center cursor-pointer text-muted-foreground hover:text-foreground transition-colors",
        className
      )}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="size-full dark:hidden" />
      <Moon className="hidden size-full dark:block" />
    </button>
  );
}
