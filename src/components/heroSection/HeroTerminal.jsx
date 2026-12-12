import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "../../lib/gsap";

const ASCII_LOGO = `
  ____  ____
 |  _ \\| __ )
 | |_) |  _ \\
 |  _ <| |_) |
 |_| \\_\\____/
`;

const commands = {
  help: () => [
    "Commandes disponibles :",
    "",
    "  whoami      - Qui suis-je ?",
    "  formation   - Mes études",
    "  stack       - Mes technologies",
    "  projects    - Mes projets",
    "  contact     - Me contacter",
    "  clear       - Effacer le terminal",
    "  secret      - Une petite note",
    "  matrix      - Easter egg visuel",
  ],
  whoami: () => [
    "Ramy Bezriche",
    "------------------------------",
    "Élève ingénieur en informatique (cybersécurité)",
    "et développeur web full stack, basé à Alger.",
    "",
    "Freelance pour des clients en France depuis 2025.",
    "Objectif : un master en génie logiciel en France.",
  ],
  formation: () => [
    "Formation",
    "------------------------------",
    "2022-2027  Ingénieur d'État en informatique, USTHB",
    "           Spécialité : cybersécurité",
    "2022       Baccalauréat sciences expérimentales",
    "           Mention Très bien (16,12/20)",
  ],
  stack: () => [
    "Technologies",
    "------------------------------",
    "Web       -> Next.js, React, TypeScript, Tailwind",
    "Back-end  -> NestJS, Prisma, BullMQ, Centrifugo",
    "Données   -> PostgreSQL, MongoDB, MySQL, MinIO",
    "DevOps    -> Docker, CI/CD, Linux, Git",
    "Tests     -> Vitest, Playwright, ESLint",
  ],
  projects: () => [
    "Projets",
    "------------------------------",
    "01 -> WeLink        Gestion de projets (stage)",
    "02 -> ELEV8         Coaching sportif (freelance)",
    "03 -> UMEL Couture  Réservation et atelier",
    "04 -> VAMOS         Agences de voyage",
    "05 -> KPI Analyzer  Indicateurs télécom",
    "06 -> CryptDecrypt  Chiffrement",
    "07 -> Cloud Lab     Test d'intrusion",
    "08 -> Compiler      Flex / Bison",
  ],
  contact: () => [
    "Me contacter",
    "------------------------------",
    "E-mail   -> ramybezriche@gmail.com",
    "LinkedIn -> linkedin.com/in/ramy-bezriche",
    "Tél.     -> +213 552 173 451",
    "",
    "Ou descendez jusqu'à la section contact.",
  ],
  neofetch: () => [
    ...ASCII_LOGO.trim().split("\n"),
    "  ramy@portfolio",
    "  -----------------",
    "  École   -> USTHB, promo 2027",
    "  Stack   -> React, NestJS, Docker",
    "  Langues -> Arabe, Français B2, Anglais C1",
    "  Cap     -> Master génie logiciel en France",
  ],
  secret: () => [
    "+--------------------------------+",
    "| Un bon logiciel rend l'étape   |",
    "| suivante évidente.             |",
    "+--------------------------------+",
  ],
  clear: () => [],
  matrix: () => {
    window.dispatchEvent(new CustomEvent("activate-matrix"));
    return ["Entrée dans la matrice...", "Réveille-toi, Neo..."];
  },
};

const INITIAL_LINES = [
  { type: "system", text: "Bienvenue ! Tapez 'help' pour explorer." },
  { type: "system", text: "" },
  { type: "input", text: "whoami" },
  ...commands.whoami().map((text) => ({ type: "output", text })),
  { type: "output", text: "" },
];

const HeroTerminal = () => {
  const [history, setHistory] = useState(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalRef = useRef(null);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    gsap.fromTo(
      containerRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.6 }
    );
  }, []);

  const executeCommand = useCallback((command) => {
    const trimmed = command.trim().toLowerCase();
    const newLines = [{ type: "input", text: command }];

    if (trimmed === "clear") {
      setHistory(INITIAL_LINES);
      return;
    }

    if (!trimmed) {
      setHistory((prev) => [...prev, ...newLines]);
      return;
    }

    const baseCommand = trimmed.split(" ")[0];
    const handler = commands[baseCommand];

    if (handler) {
      handler().forEach((line) => {
        newLines.push({ type: "output", text: line });
      });
    } else {
      newLines.push({
        type: "error",
        text: `commande introuvable : ${trimmed}. Tapez 'help' pour voir les commandes.`,
      });
    }

    newLines.push({ type: "output", text: "" });
    setHistory((prev) => [...prev, ...newLines]);
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (input.trim()) {
        setCmdHistory((prev) => [input, ...prev]);
      }
      executeCommand(input);
      setInput("");
      setHistoryIndex(-1);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (historyIndex < cmdHistory.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(cmdHistory[nextIndex]);
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(cmdHistory[nextIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) {
        return;
      }

      const match = Object.keys(commands).find((command) => command.startsWith(partial));
      if (match) {
        setInput(match);
      }
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    const element = terminalRef.current;
    if (!element) {
      return undefined;
    }

    const handleWheel = (event) => {
      const { scrollTop, scrollHeight, clientHeight } = element;
      const atTop = scrollTop === 0 && event.deltaY < 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1 && event.deltaY > 0;

      if (!atTop && !atBottom) {
        event.stopPropagation();
      }
    };

    element.addEventListener("wheel", handleWheel, { passive: false });
    return () => element.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full max-w-md opacity-0"
      style={{ fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}
    >
      <div className="accent-glow-shell overflow-hidden border border-border-medium bg-bg-elevated">
        <div className="flex items-center gap-2 border-b border-border-subtle bg-bg-surface px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="ml-2 text-[10px] tracking-wide text-text-tertiary">
            ramy@portfolio:~
          </span>
        </div>

        <div
          ref={terminalRef}
          onClick={focusInput}
          data-lenis-prevent
          className="h-[280px] select-text overflow-y-auto p-4 text-[12px] leading-[1.7] md:h-[320px]"
          style={{ cursor: "text", overscrollBehavior: "contain" }}
        >
          {history.map((line, index) => (
            <div key={index} className="whitespace-pre-wrap break-all">
              {line.type === "input" ? (
                <span>
                  <span className="text-accent">&gt;</span>{" "}
                  <span className="text-text-primary">{line.text}</span>
                </span>
              ) : line.type === "error" ? (
                <span className="text-[#ff5f57]">{line.text}</span>
              ) : line.type === "system" ? (
                <span className="text-text-tertiary">{line.text}</span>
              ) : (
                <span className="text-text-secondary">{line.text}</span>
              )}
            </div>
          ))}

          <div className="flex items-center">
            <span className="shrink-0 text-accent">&gt;</span>
            <span className="ml-1.5 text-text-primary">{input}</span>
            <span className="terminal-input-signal ml-2" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              className="absolute h-0 w-0 opacity-0"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-[10px] tracking-wider text-text-tertiary">
        Essayez : help, whoami, formation, projects
      </p>
    </div>
  );
};

export default HeroTerminal;
