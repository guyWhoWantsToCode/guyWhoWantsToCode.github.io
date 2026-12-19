import { useEffect, useMemo, useState, type ReactNode } from "react";
import { profile } from "../content/profile";

type Tone = "prompt" | "command" | "bracket" | "flag" | "arg" | "space";
interface Token {
  text: string;
  tone: Tone;
  /** Tokens sharing a group never wrap apart, so "[--fix]" stays on one line. */
  group: number;
}

const TONE_CLASS: Record<Tone, string> = {
  prompt: "text-dim",
  command: "text-paper font-medium",
  bracket: "text-dim",
  flag: "text-paper",
  arg: "text-muted italic underline decoration-dim underline-offset-4",
  space: "",
};

function buildTokens(): Token[] {
  const tokens: Token[] = [
    { text: "$", tone: "prompt", group: 0 },
    { text: " ", tone: "space", group: 1 },
    { text: profile.handle, tone: "command", group: 2 },
  ];
  let group = 3;
  for (const flag of profile.synopsisFlags) {
    tokens.push(
      { text: " ", tone: "space", group: group++ },
      { text: "[", tone: "bracket", group },
      { text: flag, tone: "flag", group },
      { text: "]", tone: "bracket", group: group++ },
    );
  }
  tokens.push({ text: " ", tone: "space", group: group++ }, { text: `<${profile.synopsisArg}>`, tone: "arg", group });
  return tokens;
}

/** The SYNOPSIS line, typed out once after the hero settles. */
export function Synopsis({ startDelay }: { startDelay: number }) {
  const tokens = useMemo(buildTokens, []);
  const full = tokens.map((t) => t.text).join("");
  const [count, setCount] = useState(startDelay === 0 ? full.length : 0);

  useEffect(() => {
    if (startDelay === 0) return;
    let interval: number | undefined;
    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((c) => {
          if (c >= full.length) {
            window.clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, 28);
    }, startDelay);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [full.length, startDelay]);

  // Slice the typed-so-far text across tokens, then bundle tokens by group.
  let remaining = count;
  const groups = new Map<number, { isSpace: boolean; parts: ReactNode[] }>();
  tokens.forEach((token, i) => {
    const visible = token.text.slice(0, Math.max(0, remaining));
    remaining -= token.text.length;
    if (!visible) return;
    const entry = groups.get(token.group) ?? { isSpace: token.tone === "space", parts: [] };
    entry.parts.push(
      <span key={i} className={TONE_CLASS[token.tone]}>
        {visible}
      </span>,
    );
    groups.set(token.group, entry);
  });

  return (
    <p className="font-mono text-[0.9375rem] leading-relaxed sm:text-base" aria-label={full}>
      <span aria-hidden="true">
        {[...groups.entries()].map(([id, { isSpace, parts }]) => (
          // Spaces stay breakable; everything else keeps its characters together.
          <span key={id} className={isSpace ? undefined : "whitespace-nowrap"}>
            {parts}
          </span>
        ))}
        <span className="cursor-blink ml-0.5 inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] bg-accent" />
      </span>
    </p>
  );
}
