"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { GitHubCalendar } from "react-github-calendar";
import { useLanguage } from "@/components/language-provider";

interface Props {
  username: string;
}

export function GitHubCalendarBlock({ username }: Props) {
  const { resolvedTheme } = useTheme();
  const { locale } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-36 w-full animate-pulse rounded-lg border bg-muted/30" />
    );
  }

  return (
    <div className="flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border bg-card p-3 sm:p-4 shadow-xs">
      <div className="w-full flex justify-center py-1 [&_article]:w-full [&_svg]:w-full [&_svg]:h-auto [&_div]:overflow-visible">
        <GitHubCalendar
          username={username}
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          fontSize={11}
          blockSize={9}
          blockMargin={2}
          blockRadius={2}
          labels={{
            totalCount:
              locale === "pt"
                ? "{{count}} contribuições no último ano"
                : "{{count}} contributions in the last year",
          }}
        />
      </div>
    </div>
  );
}
