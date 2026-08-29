"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "launch-terminal-seen";
const DIRECTORY_LABEL = "/Users/ehsanali/Developer/portfolio";
const FIRST_COMMAND = "flutter pub get";
const SECOND_COMMAND = "flutter run";

type PostCommandStep =
  | { kind: "text"; text: string; success?: boolean }
  | { kind: "command"; text: string };

type LaunchCopy = {
  title: string;
  skip: string;
  resolvingDependencies: string;
  gotDependencies: string;
  launching: string;
  builtAndLaunched: string;
};

function buildPostCommandSteps(copy: LaunchCopy): PostCommandStep[] {
  return [
    { kind: "text", text: copy.resolvingDependencies },
    { kind: "text", text: copy.gotDependencies },
    { kind: "command", text: SECOND_COMMAND },
    { kind: "text", text: copy.launching },
    { kind: "text", text: copy.builtAndLaunched, success: true },
  ];
}

function sleep(duration: number) {
  return new Promise((resolve) => window.setTimeout(resolve, duration));
}

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

function shouldForceIntro() {
  return new URLSearchParams(window.location.search).get("intro") === "1";
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "true");
  } catch {
    // Storage can be unavailable in private browsing; the intro still completes.
  }
}

export function LaunchTerminal({
  copy = {
    title: "originehsan-portfolio.vercel.app launch",
    skip: "Skip",
    resolvingDependencies: "Resolving dependencies...",
    gotDependencies: "Got dependencies!",
    launching: "Launching lib/main.dart on Pixel 8 in debug mode...",
    builtAndLaunched: "✓ Built and launched successfully.",
  },
}: {
  copy?: LaunchCopy;
} = {}) {
  const postCommandSteps = buildPostCommandSteps(copy);
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [command, setCommand] = useState("");
  const [cursorIndex, setCursorIndex] = useState(0);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [visibleStepCount, setVisibleStepCount] = useState(0);
  const [runTyped, setRunTyped] = useState("");
  const [runSubmitted, setRunSubmitted] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    async function finishIntro(delay = 560) {
      markIntroSeen();
      setIsExiting(true);
      await sleep(delay);
      if (!isCancelled) setIsVisible(false);
    }

    async function playIntro() {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const forceIntro = shouldForceIntro();

      if ((!forceIntro && hasSeenIntro()) || prefersReducedMotion) {
        markIntroSeen();
        setIsVisible(false);
        return;
      }

      await sleep(420);

      for (let index = 0; index < FIRST_COMMAND.length; index += 1) {
        if (isCancelled) return;
        const nextCommand = FIRST_COMMAND.slice(0, index + 1);
        setCommand(nextCommand);
        setCursorIndex(nextCommand.length);
        await sleep(index === 3 ? 150 : 74);
      }

      await sleep(520);
      if (isCancelled) return;
      setHasSubmitted(true);

      for (let index = 0; index < postCommandSteps.length; index += 1) {
        if (isCancelled) return;
        const step = postCommandSteps[index];

        if (step.kind === "command") {
          setVisibleStepCount(index + 1);
          for (let charIndex = 0; charIndex < step.text.length; charIndex += 1) {
            if (isCancelled) return;
            setRunTyped(step.text.slice(0, charIndex + 1));
            await sleep(charIndex === 3 ? 150 : 74);
          }
          await sleep(520);
          if (isCancelled) return;
          setRunSubmitted(true);
        } else {
          setVisibleStepCount(index + 1);
          await sleep(190);
        }
      }

      await sleep(700);
      if (!isCancelled) await finishIntro();
    }

    void playIntro();

    return () => {
      isCancelled = true;
    };
  }, [copy.resolvingDependencies, copy.gotDependencies, copy.launching, copy.builtAndLaunched]);

  function skipIntro() {
    markIntroSeen();
    setIsExiting(true);
    window.setTimeout(() => setIsVisible(false), 180);
  }

  if (!isVisible) return null;

  const commandBeforeCursor = command.slice(0, cursorIndex);
  const commandAfterCursor = command.slice(cursorIndex);

  return (
    <div
      className={`launch-terminal${isExiting ? " launch-terminal-exit" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="launch-terminal-title"
    >
      <button className="launch-terminal-skip" type="button" onClick={skipIntro}>
        {copy.skip}
      </button>

      <div className="launch-terminal-window">
        <div className="launch-terminal-bar">
          <div className="launch-terminal-controls" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p id="launch-terminal-title">{copy.title}</p>
        </div>

        <div className="launch-terminal-body">
          <p className="launch-terminal-directory">{DIRECTORY_LABEL}</p>
          <div className="launch-terminal-line">
            <span className="launch-terminal-prompt">$</span>
            <span className="launch-terminal-command" aria-label={hasSubmitted ? FIRST_COMMAND : command}>
              <span>{commandBeforeCursor}</span>
              {!hasSubmitted ? <span className="launch-terminal-cursor" aria-hidden="true" /> : null}
              <span>{commandAfterCursor}</span>
            </span>
          </div>

          {hasSubmitted ? (
            <div className="launch-terminal-output" aria-live="polite">
              {postCommandSteps.slice(0, visibleStepCount).map((step, index) => {
                if (step.kind === "command") {
                  return (
                    <div className="launch-terminal-line" key={`${step.text}-${index}`}>
                      <span className="launch-terminal-prompt">$</span>
                      <span className="launch-terminal-command" aria-label={runSubmitted ? SECOND_COMMAND : runTyped}>
                        <span>{runTyped}</span>
                        {!runSubmitted ? <span className="launch-terminal-cursor" aria-hidden="true" /> : null}
                      </span>
                    </div>
                  );
                }

                return (
                  <p className={step.success ? "launch-terminal-success" : undefined} key={`${step.text}-${index}`}>
                    {step.text || " "}
                  </p>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
