"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Zap } from "lucide-react";

type Msg = { from: "customer" | "bot"; text: string };
type Scenario = { script: Msg[]; done: string };

const SCENARIOS: Scenario[] = [
  {
    script: [
      { from: "customer", text: "আসসালামু আলাইকুম, এই ঘড়িটার দাম কত?" },
      {
        from: "bot",
        text: "ওয়ালাইকুম আসসালাম! \u{1F60A} এই মডেলটির দাম ৳২,৪৯৯ — ক্যাশ অন ডেলিভারিতে সারা দেশে ডেলিভারি।",
      },
      { from: "customer", text: "Order korte chai. Address: House 12, Road 5, Dhanmondi" },
      {
        from: "bot",
        text: "Done! Your order #1042 is confirmed. Pay ৳২,৪৯৯ on delivery. \u{1F69A}",
      },
    ],
    done: "COD order created — no human touched this chat",
  },
  {
    script: [
      { from: "bot", text: "\u{1F4AC} Rahim Uddin commented “pp” on your boosted post" },
      {
        from: "bot",
        text: "✉️ DM sent — this is our best-selling watch, ৳২,৪৯৯ with cash on delivery. Want me to place the order?",
      },
      { from: "customer", text: "Ha, order koren. 01700000000" },
      {
        from: "bot",
        text: "Done! Order #1043 confirmed. \u{1F69A}",
      },
    ],
    done: "Comment → DM in seconds — automatically",
  },
];

const TYPING_MS = 1050;
const READ_MS = 1450;
const HOLD_MS = 4000;

function TypingDots() {
  return (
    <div
      className="flex items-center gap-1 rounded-2xl rounded-tr-md bg-brand-700 px-4 py-3.5"
      aria-label="Thunder Bot is typing"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="typing-dot h-1.5 w-1.5 rounded-full bg-white"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </div>
  );
}

/**
 * Looping two-scenario product demo: (1) COD order in chat, (2) comment-to-DM.
 * Static (first scenario, all messages visible) when reduced motion is preferred.
 */
export default function LandingChatDemo() {
  const [scenario, setScenario] = useState(0);
  const [visible, setVisible] = useState(0); // messages revealed so far
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }
    const later = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };
    let s = 0;
    const play = () => {
      const script = SCENARIOS[s].script;
      setScenario(s);
      setVisible(0);
      setTyping(false);
      setDone(false);
      let t = 600;
      script.forEach((m, i) => {
        if (m.from === "bot") {
          later(() => setTyping(true), t);
          t += TYPING_MS;
          later(() => {
            setTyping(false);
            setVisible(i + 1);
          }, t);
        } else {
          later(() => setVisible(i + 1), t);
        }
        t += READ_MS;
      });
      later(() => setDone(true), t);
      later(() => {
        s = (s + 1) % SCENARIOS.length;
        play();
      }, t + HOLD_MS);
    };
    play();
    const stash = timers.current;
    return () => stash.forEach(clearTimeout);
  }, []);

  const script = SCENARIOS[scenario].script;
  const showAll = reduced || done;
  const shown = showAll ? script : script.slice(0, visible);

  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-brand-200/60 via-brand-100/40 to-white blur-2xl"
      />
      <div
        className="anim-float relative rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xl shadow-brand-900/10"
        aria-label="Example conversation"
      >
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-white">
            <Zap className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-900">Your Store</p>
            <p className="flex items-center gap-1 text-xs text-emerald-600">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Thunder Bot is online
            </p>
          </div>
          <span className="ml-auto rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
            Messenger
          </span>
        </div>
        <div className="min-h-[248px] space-y-3 text-sm">
          {shown.map((m, i) =>
            m.from === "customer" ? (
              <div
                key={i}
                className="msg-in max-w-[85%] rounded-2xl rounded-tl-md bg-slate-100 px-3.5 py-2.5 text-slate-900"
              >
                {m.text}
              </div>
            ) : (
              <div
                key={i}
                className="msg-in ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-brand-700 px-3.5 py-2.5 text-white"
              >
                {m.text}
              </div>
            ),
          )}
          {typing && !reduced && (
            <div className="ml-auto w-fit">
              <TypingDots />
            </div>
          )}
        </div>
        {(done || reduced) && (
          <div className="msg-in mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-200">
            <Check className="h-4 w-4 shrink-0" aria-hidden />
            {SCENARIOS[scenario].done}
          </div>
        )}
      </div>
    </div>
  );
}
