// Terminal Mini-Games Engine (Quest, Quiz, Guess)
// Pure in-memory stateful arcade for SecretTerminal

import { awardStamp } from "./discoveries";

interface GameState {
  activeGame: "quest" | "quiz" | "guess" | null;
  questStep: number;
  quizIndex: number;
  quizScore: number;
  guessTarget: number;
  guessAttempts: number;
}

const state: GameState = {
  activeGame: null,
  questStep: 0,
  quizIndex: 0,
  quizScore: 0,
  guessTarget: 42,
  guessAttempts: 0,
};

const QUIZ_QUESTIONS = [
  {
    q: "In OSGi bundle architecture, which state directly precedes 'ACTIVE'?",
    options: ["A) RESOLVED", "B) STARTING", "C) INSTALLED", "D) WAITING"],
    answer: "b",
    explanation: "Bundle lifecycle: INSTALLED -> RESOLVED -> STARTING -> ACTIVE.",
  },
  {
    q: "Which Java JVM Garbage Collector is known for ultra-low pause times on large heaps?",
    options: ["A) Serial GC", "B) Parallel GC", "C) ZGC", "D) CMS"],
    answer: "c",
    explanation: "ZGC achieves sub-millisecond pause times regardless of heap size.",
  },
  {
    q: "In photography, what happens to depth of field when widening the aperture from f/4.0 to f/1.4?",
    options: ["A) Depth increases", "B) Depth gets shallower (more bokeh)", "C) Shutter speed drops", "D) Sensor cools down"],
    answer: "b",
    explanation: "A wider physical aperture (lower f-number) yields a shallower depth of field.",
  },
  {
    q: "In Next.js App Router, which directive marks a component for client-side interactivity?",
    options: ["A) 'use client'", "B) 'use browser'", "C) 'use dom'", "D) 'use reactive'"],
    answer: "a",
    explanation: "The 'use client' directive marks boundaries between Server and Client components.",
  },
  {
    q: "What is the primary architectural advantage of Liferay Client Extensions over legacy OSGi plugins?",
    options: ["A) Bigger file size", "B) Independent microservice upgrades & zero core downtime", "C) Slower boot", "D) Requires XML"],
    answer: "b",
    explanation: "Client Extensions isolate customizations outside the core OSGi container for seamless zero-downtime upgrades.",
  },
];

export function handleGameCommand(cmd: string, args: string[]): string {
  const sub = args[0]?.toLowerCase();
  const rest = args.slice(1).join(" ").trim();

  // Show Arcade Menu
  if (!sub || sub === "help" || sub === "menu") {
    return `╔══════════════════════════════════════════════════════════════╗
║               🕹️ RETRO TERMINAL ARCADE 🕹️                    ║
╚══════════════════════════════════════════════════════════════╝
Available Mini-Games:

1. play quest   - "The Memory Leak Incident" (Interactive Hacker RPG)
2. play quiz    - Developer & Architecture Trivia (5 Questions)
3. play guess   - Mainframe Binary Guessing Arcade (1-100)

Commands:
• play quest [1/2/3]   - Advance your quest decision
• play quiz [a/b/c/d]  - Submit your quiz answer
• play guess <number>  - Guess the mainframe secret number
• play reset           - Reset arcade state to main menu`;
  }

  // Reset
  if (sub === "reset" || sub === "stop") {
    state.activeGame = null;
    state.questStep = 0;
    state.quizIndex = 0;
    state.quizScore = 0;
    return `[ARCADE]: All active sessions reset. Type "play" for the game menu.`;
  }

  // --- GAME 1: QUEST ---
  if (sub === "quest") {
    state.activeGame = "quest";
    const choice = args[1]?.toLowerCase();

    if (!choice || choice === "start") {
      state.questStep = 1;
      return `[MISSION START]: "The Memory Leak Incident"
------------------------------------------------------------
TIME: 02:14 AM.
ALARM: Critical production alert on the Liferay DXP enterprise cluster.
JVM heap memory is pinned at 98.6%. Latency has skyrocketed to 4,500ms.
The client's e-commerce logistics checkout is on the verge of crashing.

What is your first command?
[1] Capture thread stacks & dump JVM heap using jcmd/jstack for analysis.
[2] Panic and blindly reboot all node instances.
[3] Blame the firewall team and brew another pour-over coffee.

(Type "play quest 1", "play quest 2", or "play quest 3")`;
    }

    if (state.questStep === 1) {
      if (choice === "2") {
        return `[RESULT]: Rebooting clears memory for 90 seconds, but users flood back and the memory leak immediately re-saturates the heap! The cluster collapses!
FAIL! Type "play quest start" to retry.`;
      }
      if (choice === "3") {
        return `[RESULT]: The firewall team was asleep. The server ran out of file descriptors and exploded.
FAIL! Type "play quest start" to retry.`;
      }
      if (choice === "1") {
        state.questStep = 2;
        return `[TACTICAL ANALYSIS]:
Excellent move. You inspect the heap dump in Eclipse Memory Analyzer (MAT).
A custom un-sandboxed Client Extension has created 45,000 unclosed HTTP client connection pools without timeout bounds!

How do you neutralize the leak?
[1] Unbind the leaking OSGi tracker listener and flush connection pools.
[2] Allocate 128GB of RAM to every node and pretend nothing happened.
[3] Delete the log files so nobody notices the OutOfMemoryError.

(Type "play quest 1", "play quest 2", or "play quest 3")`;
      }
    }

    if (state.questStep === 2) {
      if (choice === "2" || choice === "3") {
        return `[RESULT]: The cloud bill arrived at $48,000 and the leak consumed the 128GB anyway!
FAIL! Type "play quest start" to retry.`;
      }
      if (choice === "1") {
        state.questStep = 3;
        try {
          awardStamp("breach");
        } catch {}
        return `🎉 [MISSION ACCOMPLISHED] 🎉
------------------------------------------------------------
You dynamically hot-patch the OSGi tracker and flush the connection pools.
The Garbage Collector sweeps 14GB of orphaned buffers!
Heap settles at a crisp 22%.
P99 response time plunges to 38ms!
The client CTO personally emails: "Whoever diagnosed that heap dump just saved Black Friday."

🏆 ACHIEVEMENT UNLOCKED: "Kernel Savior & Heap Detective"
Type "play" to return to arcade menu.`;
      }
    }
  }

  // --- GAME 2: QUIZ ---
  if (sub === "quiz") {
    state.activeGame = "quiz";
    const answer = args[1]?.toLowerCase();

    if (!answer || answer === "start") {
      state.quizIndex = 0;
      state.quizScore = 0;
      const q = QUIZ_QUESTIONS[0];
      return `[DEV TRIVIA]: Question 1 of ${QUIZ_QUESTIONS.length}
------------------------------------------------------------
${q.q}

${q.options.join("\n")}

(Answer with "play quiz a", "play quiz b", "play quiz c", or "play quiz d")`;
    }

    const current = QUIZ_QUESTIONS[state.quizIndex];
    if (!current) {
      return `Quiz finished! Your final score: ${state.quizScore}/${QUIZ_QUESTIONS.length}.
Type "play quiz start" to play again!`;
    }

    let feedback = "";
    if (answer === current.answer) {
      state.quizScore++;
      feedback = `✅ CORRECT! ${current.explanation}`;
    } else {
      feedback = `❌ INCORRECT. (Expected: ${current.answer.toUpperCase()}). ${current.explanation}`;
    }

    state.quizIndex++;
    if (state.quizIndex >= QUIZ_QUESTIONS.length) {
      const finalScore = state.quizScore;
      const total = QUIZ_QUESTIONS.length;
      return `${feedback}

============================================================
🏁 TRIVIA COMPLETE! Final Score: ${finalScore}/${total}
${
  finalScore === total
    ? "🌟 PERFECT SCORE! Master Architect status achieved!"
    : finalScore >= 3
      ? "👏 Great job! Solid senior engineering knowledge."
      : "📚 Good effort! Review the docs and try again!"
}
Type "play" for game menu or "play quiz start" to retry.`;
    }

    const nextQ = QUIZ_QUESTIONS[state.quizIndex];
    return `${feedback}

------------------------------------------------------------
Question ${state.quizIndex + 1} of ${QUIZ_QUESTIONS.length}:
${nextQ.q}

${nextQ.options.join("\n")}

(Type "play quiz a", "play quiz b", "play quiz c", or "play quiz d")`;
  }

  // --- GAME 3: GUESS (MAINFRAME BINARY SEARCH) ---
  if (sub === "guess") {
    state.activeGame = "guess";
    const inputVal = args[1];

    if (!inputVal || inputVal === "start") {
      state.guessTarget = Math.floor(Math.random() * 100) + 1;
      state.guessAttempts = 0;
      return `[MAINFRAME MATRIX]: Number Guessing Arcade
------------------------------------------------------------
I have encrypted a secret integer between 1 and 100.
Can you crack it in 7 attempts or less?

Type: "play guess <number>" (e.g. "play guess 50")`;
    }

    const guess = parseInt(inputVal, 10);
    if (isNaN(guess) || guess < 1 || guess > 100) {
      return `[MAINFRAME]: Invalid input "${inputVal}". Please enter a valid number between 1 and 100.`;
    }

    state.guessAttempts++;
    if (guess === state.guessTarget) {
      const attempts = state.guessAttempts;
      state.guessTarget = Math.floor(Math.random() * 100) + 1;
      state.guessAttempts = 0;
      return `🎉 [ACCESS GRANTED]! Target ${guess} verified in ${attempts} attempt(s)!
${attempts <= 4 ? "🚀 Ultra-fast logarithmic deduction!" : "⚡ Systems unlocked!"}
Type "play guess start" to play another round or "play" for arcade menu.`;
    }

    if (guess < state.guessTarget) {
      return `▲ [MAINFRAME]: ${guess} is TOO LOW. (Attempt ${state.guessAttempts}) Try higher!`;
    } else {
      return `▼ [MAINFRAME]: ${guess} is TOO HIGH. (Attempt ${state.guessAttempts}) Try lower!`;
    }
  }

  return `Unknown game mode "${sub}". Type "play" for the arcade menu.`;
}
