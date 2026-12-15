"use client";

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Icon } from "@/components/common/Icon";
import { LocationSelect } from "@/components/common/LocationSelect";
import {
  buildEstimateReadyMessage,
  buildLocalGreeting,
  detectLanguage,
  type ChatTurn,
} from "@/lib/chatFallback";
import { requestChatReply, wait } from "@/lib/chat";
import { matchLocation } from "@/lib";
import type { Country, Location, LocationId } from "@/types";

interface ChatWidgetProps {
  countries: Country[];
  locations: Location[];
  onCreateEstimate: (text: string, chosenLocationId?: LocationId) => void | Promise<void>;
  /** True once the hero heading animation has finished — triggers the FAB's one-off bounce. */
  bounceOnTitleEnd?: boolean;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  // Present only on assistant messages that can be turned into an estimate.
  brief?: string;
  suggestEstimate?: boolean;
}

const FAB_SIZE = 58;
// Intro bounce ke baad launcher ka resting size (3.625em x 11.3px = ~41px).
const FAB_SIZE_INTRO = 41;
const DRAG_CLICK_THRESHOLD = 6;
// Chat band hote hi launcher dobara poora bada ho jata hai aur itni der baad
// khud animate hokar chhota ho jata hai.
const FAB_SHRINK_DELAY_MS = 3000;
// Safety net: agar animationend na aaye to bhi shrink settle ho jaye.
const FAB_BOUNCE_DURATION_MS = 1050;

// The minimum gap between sending a message and showing the reply, so the
// "thinking" state is always visible for a beat (the request runs alongside it).
const MIN_THINKING_MS = 1300;

const SUGGESTIONS = [
  "I need an ecommerce store for my clothing brand",
  "Build a 10 acre zoo in Lahore",
  "A mobile app for food delivery",
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function newId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function ChatWidgetComponent({
  countries,
  locations,
  onCreateEstimate,
  bounceOnTitleEnd,
}: ChatWidgetProps) {
  // `open` is the panel visibility. Minimising closes the panel but KEEPS the
  // conversation (so the floating button resumes exactly where it left off);
  // the X button also closes it AND starts a fresh chat next time.
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [creatingBrief, setCreatingBrief] = useState<string | null>(null);
  // The brief of the estimate currently on the page, so the chat can apply
  // follow-up changes ("make it bigger", "add 3 floors") and re-estimate.
  const [activeBrief, setActiveBrief] = useState<string | null>(null);

  // A location the user mentioned in a message. We never silently replace
  // the picker; the user confirms it first.
  const [pendingLocationId, setPendingLocationId] =
    useState<LocationId | null>(null);
  // Stale-response guard: resetting/closing the chat invalidates in-flight
  // replies so an old answer can never appear in a fresh conversation.
  const requestIdRef = useRef(0);
  // Hard guard against concurrent sends: state alone can be one render behind
  // when Enter and the send button fire together.
  const chatPendingRef = useRef(false);

  // Location picker: the chat can price for any country + city, independent of
  // whatever the main estimator currently has selected.
  const [countryId, setCountryId] = useState(countries[0]?.id ?? "us");
  const [locationId, setLocationId] = useState<LocationId>(
    countries[0]?.cities[0]
      ? locations.find((loc) => loc.countryId === countries[0].id)?.id ?? "us"
      : "us",
  );

  // Draggable floating button position (null = the default bottom-right spot).
  const [fabPos, setFabPos] = useState<{ left: number; top: number } | null>(
    null,
  );

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef({
    dragging: false,
    pointerId: -1,
    offsetX: 0,
    offsetY: 0,
    startX: 0,
    startY: 0,
  });

  // Sirf mobile aur tablet (touch devices). Laptop/desktop par cross nahi aata,
  // chahe wo touchscreen laptop hi kyun na ho.
  const isMobileOrTablet =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  const [showDropZone, setShowDropZone] = useState(false);
  const [crossClosing, setCrossClosing] = useState(false);
  const [chatHidden, setChatHidden] = useState(false);
  const [fabDropping, setFabDropping] = useState(false);
  const [overCross, setOverCross] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [closing, setClosing] = useState(false);
  // One-off intro bounce on the launcher, played when the hero heading finishes.
  const [fabBounced, setFabBounced] = useState(false);
  // After the intro the launcher settles at ~41px (area = half of 58px).
  const [fabSmall, setFabSmall] = useState(false);
  const crossRef = useRef<HTMLDivElement>(null);
  const crossTimerRef = useRef<number | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  // Intro bounce sirf ek baar (per page load) chale — latch.
  const introPlayedRef = useRef(false);
  // Intro + dobara-shrink dono ka pending timer isi ref se chalta hai.
  const shrinkTimerRef = useRef<number | null>(null);

  const cities = useMemo(
    () => locations.filter((loc) => loc.countryId === countryId),
    [locations, countryId],
  );

  const selectedLocation = useMemo(
    () => locations.find((loc) => loc.id === locationId) ?? cities[0] ?? null,
    [locations, locationId, cities],
  );

  const locationLabelText = selectedLocation
    ? `${selectedLocation.city}, ${selectedLocation.country}`
    : "";

  const seedGreeting = useCallback(() => {
    setMessages([
      { id: newId("greet"), role: "assistant", content: buildLocalGreeting() },
    ]);
  }, []);

  // Seed the greeting the first time the chat is opened.
  useEffect(() => {
    if (open && messages.length === 0) seedGreeting();
  }, [open, messages.length, seedGreeting]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Shrink ek hi jagah se chalta hai (intro + dobara-shrink dono), taake
  // dono kabhi aapas mein race na karein.
  const cancelFabShrink = useCallback(() => {
    if (shrinkTimerRef.current !== null) {
      window.clearTimeout(shrinkTimerRef.current);
      shrinkTimerRef.current = null;
    }
    // Timer radd hua → launcher wapas poora bada (chat khulti hi bada dikhe).
    setFabBounced(false);
    setFabSmall(false);
  }, []);

  const scheduleFabShrink = useCallback(
    (delayMs: number) => {
      cancelFabShrink();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      shrinkTimerRef.current = window.setTimeout(() => {
        shrinkTimerRef.current = null;
        if (reduceMotion) {
          // Animation skip — seedha chota resting size (~41px).
          setFabSmall(true);
          return;
        }
        setFabBounced(true);
        // Safety net: animationend na aaye (window hidden/reduced perf) to
        // bhi class hata kar chota size laga do.
        shrinkTimerRef.current = window.setTimeout(() => {
          shrinkTimerRef.current = null;
          setFabBounced(false);
          setFabSmall(true);
        }, FAB_BOUNCE_DURATION_MS);
      }, delayMs);
    },
    [cancelFabShrink],
  );

  // Unmount par pending timer band.
  useEffect(() => () => cancelFabShrink(), [cancelFabShrink]);

  // ---- Launcher ka size lifecycle ------------------------------------------
  // 1) Page load par: hero heading khatam hote hi EK BAAR bounce + shrink.
  //    `introPlayedRef` is ko poore page-load ke liye lock karta hai, is liye
  //    sirf reload ke baad hi naya intro chalta hai.
  // 2) Uske baad jab bhi launcher chat open/close (ya drop) ke baad wapas
  //    dikhta hai: pehle poora bada (58px), phir FAB_SHRINK_DELAY_MS baad
  //    apne aap animate hokar chhota (~41px).
  useEffect(() => {
    if (open || chatHidden) {
      // Launcher chhupi hui — pending shrink band aur size reset (bada).
      cancelFabShrink();
      return;
    }

    if (!introPlayedRef.current) {
      // Reduced motion: skip the bounce entirely but keep the final (~41px)
      // resting size. No animationend event will ever fire in this mode.
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        introPlayedRef.current = true;
        setFabSmall(true);
        return;
      }
      // Intro ka intezaar: heading animation abhi chal rahi ho sakti hai.
      if (!bounceOnTitleEnd) return;
      introPlayedRef.current = true;
      scheduleFabShrink(0);
      return;
    }

    scheduleFabShrink(FAB_SHRINK_DELAY_MS);
  }, [
    open,
    chatHidden,
    bounceOnTitleEnd,
    cancelFabShrink,
    scheduleFabShrink,
  ]);

  // Picking a city also moves the country to match it.
  const handleLocationChange = (nextLocationId: LocationId) => {
    setLocationId(nextLocationId);
    const loc = locations.find((item) => item.id === nextLocationId);
    if (loc) setCountryId(loc.countryId);
  };

  const resetChat = () => {
    requestIdRef.current += 1;
    chatPendingRef.current = false;
    setThinking(false);
    setCreatingBrief(null);
    setInput("");
    setActiveBrief(null);
    setPendingLocationId(null);
    seedGreeting();
  };

  // X button: close AND start fresh next time.
  const closeChat = () => {
    requestIdRef.current += 1;
    chatPendingRef.current = false;
    setOpen(false);
    setMessages([]);
    setInput("");
    setThinking(false);
    setCreatingBrief(null);
    setActiveBrief(null);
    setPendingLocationId(null);
  };

  // Minimize (keep the conversation): plays a smooth close animation first.
  const minimizeChat = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 200);
  }, []);

  // Clicking anywhere outside the panel closes it smoothly (keeps the chat).
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current && !panelRef.current.contains(target)) {
        minimizeChat();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open, minimizeChat]);

  // Cross ko turant hata na ho — pehle smooth shrink-out animation chalao,
  // phir unmount karo (professional feel).
  const closeDropZone = (after?: () => void) => {
    if (crossTimerRef.current) window.clearTimeout(crossTimerRef.current);
    setCrossClosing(true);
    crossTimerRef.current = window.setTimeout(() => {
      setShowDropZone(false);
      setCrossClosing(false);
      crossTimerRef.current = null;
      after?.();
    }, 260);
  };

  // Pending cross timer ko unmount par clear karo.
  useEffect(() => {
    return () => {
      if (crossTimerRef.current) window.clearTimeout(crossTimerRef.current);
    };
  }, []);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || thinking || chatPendingRef.current) return;
    chatPendingRef.current = true;

    // If the message names a country or city, do not change the picker
    // silently — remember it and let the user confirm.
    const found = matchLocation(text);
    if (found && found !== locationId) {
      const loc = locations.find((item) => item.id === found);
      if (loc) setPendingLocationId(loc.id);
    }

    const requestId = ++requestIdRef.current;
    const userMessage: ChatMessage = {
      id: newId("u"),
      role: "user",
      content: text,
    };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput("");
    setThinking(true);

    const turns: ChatTurn[] = history.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    // Run the request and a minimum-pause together so the answer never flashes
    // in instantly.
    const [reply] = await Promise.all([
      requestChatReply(turns, locationLabelText, activeBrief ?? ""),
      wait(MIN_THINKING_MS),
    ]);

    // Reset/close/new message happened while this request was in flight.
    // resetChat/closeChat already cleared the pending guard, so leave it alone.
    if (requestId !== requestIdRef.current) return;

    // Offline/fallback: merge the change into the existing brief so follow-up
    // tweaks still produce an updated estimate without the AI.
    let brief = reply.brief;
    if (
      reply.source === "fallback" &&
      activeBrief &&
      reply.suggestEstimate &&
      brief
    ) {
      brief = `${activeBrief}. Update: ${brief}`;
    } else if (reply.source === "fallback" && activeBrief && !brief) {
      brief = activeBrief;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: newId("a"),
        role: "assistant",
        content: reply.reply,
        suggestEstimate: reply.suggestEstimate,
        brief,
      },
    ]);
    setThinking(false);
    chatPendingRef.current = false;
  };

  const handleCreateEstimate = async (brief: string) => {
    if (!brief || creatingBrief) return;
    setCreatingBrief(brief);
    try {
      await onCreateEstimate(brief, selectedLocation?.id);
      setActiveBrief(brief);
      const lastUser =
        [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
      // Keep the chat open and confirm it worked, instead of vanishing.
      setMessages((prev) => [
        ...prev,
        {
          id: newId("ready"),
          role: "assistant",
          content: buildEstimateReadyMessage(detectLanguage(lastUser)),
        },
      ]);
    } finally {
      setCreatingBrief(null);
    }
  };

  // ---- Draggable floating button ------------------------------------------
  // Intro ke baad launcher thoda chota rehta hai, is liye drag bounds/center
  // ke liye current size use karo.
  const fabSize = fabSmall ? FAB_SIZE_INTRO : FAB_SIZE;

  const onFabPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    dragRef.current = {
      dragging: true,
      pointerId: e.pointerId,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      startX: e.clientX,
      startY: e.clientY,
    };
    setDragging(true);
    if (isMobileOrTablet) {
      // Agar pichhli baar ka exit animation chal raha ho to cancel karo.
      if (crossTimerRef.current) {
        window.clearTimeout(crossTimerRef.current);
        crossTimerRef.current = null;
      }
      setCrossClosing(false);
      setFabDropping(false);
      setShowDropZone(true);
      setOverCross(false);
    }
    btn.setPointerCapture(e.pointerId);
  };

  const onFabPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag.dragging) return;
    const left = clamp(
      e.clientX - drag.offsetX,
      8,
      window.innerWidth - fabSize - 8,
    );
    const top = clamp(
      e.clientY - drag.offsetY,
      8,
      window.innerHeight - fabSize - 8,
    );
    setFabPos({ left, top });

    if (isMobileOrTablet && crossRef.current) {
      const crossRect = crossRef.current.getBoundingClientRect();
      const fabCenterX = left + fabSize / 2;
      const fabCenterY = top + fabSize / 2;
      const isOver =
        fabCenterX > crossRect.left &&
        fabCenterX < crossRect.right &&
        fabCenterY > crossRect.top &&
        fabCenterY < crossRect.bottom;
      setOverCross(isOver);
    }
  };

  const onFabPointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag.dragging) return;
    drag.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(drag.pointerId);
    } catch {
      // pointer capture may already be released
    }
    const moved =
      Math.abs(e.clientX - drag.startX) + Math.abs(e.clientY - drag.startY) >
      DRAG_CLICK_THRESHOLD;

    setDragging(false);
    if (isMobileOrTablet) {
      const dropped = overCross;
      if (dropped) {
        // Chatbot cross par drop hua: chatbot bhi smooth shrink ho kar gayab.
        setFabDropping(true);
      }
      closeDropZone(() => {
        setOverCross(false);
        setFabDropping(false);
        if (dropped) {
          setChatHidden(true);
          setFabPos(null);
        }
      });
    }

    if (!moved) {
      setOpen(true);
      setChatHidden(false);
    }
  };

  const onlyGreeting = messages.length <= 1 && !thinking;

  return (
    <>
      {/* Floating launcher — draggable. Hidden while the panel is open. */}
      {!open && !chatHidden && (
        <button
          type="button"
          aria-label="Open the CostCalc assistant"
          onPointerDown={onFabPointerDown}
          onPointerMove={onFabPointerMove}
          onPointerUp={onFabPointerUp}
          onClick={(e) => {
            // Keyboard activation fires a click with detail 0; pointer clicks
            // are handled in onPointerUp (so a drag never opens the panel).
            if (e.detail === 0) {
              setOpen(true);
              setChatHidden(false);
            }
          }}
          onAnimationEnd={(e) => {
            // Intro bounce khatam → animation class hatao aur chota resting
            // size (~41px) laga do, taake hover/active/drag transforms normal
            // chalein.
            if (e.target !== e.currentTarget || !fabBounced) return;
            setFabBounced(false);
            setFabSmall(true);
          }}
          style={{
            // Poora button `em` par sized hai: font-size ghatate hi icon, dot
            // aur poora circle proportionally shrink hota hai. Ye value animation
            // ke end-state (11.3px) se exactly match karni chahiye — warna size
            // swap par jump aayega. 3.625em × 11.3px = ~41px.
            fontSize: fabSmall ? "11.3px" : "16px",
            ...(fabPos
              ? { left: fabPos.left, top: fabPos.top, right: "auto", bottom: "auto" }
              : {}),
            // Mobile/tablet drag: chatbot ko prominent (bara + gehri shadow) aur
            // cross sign se upar (z-index) rakho.
            ...(dragging && isMobileOrTablet
              ? {
                  transform: "scale(1.12)",
                  boxShadow: "0 20px 55px rgba(103,84,231,0.6)",
                  zIndex: 96,
                }
              : {}),
            // Drop hone par cross ke upar rakho jab tak shrink-out chal raha ho.
            ...(fabDropping ? { zIndex: 96 } : {}),
          }}
          className={`fab-launcher group fixed bottom-6 right-6 z-[80] grid h-[3.625em] w-[3.625em] touch-none select-none place-items-center rounded-full bg-[#6754e7] text-white shadow-[0_10px_28px_rgba(23,21,28,0.22)] transition-[font-size,transform] duration-300 hover:scale-[1.04] hover:bg-[#5743d6] active:scale-95 ${fabDropping ? "fab-shrink-out" : ""} ${fabBounced && !fabDropping ? "fab-bounce-once" : ""} ${chatHidden ? "hidden" : ""}`}
        >
          <Icon name="bot" className="relative h-[1.5em] w-[1.5em]" />
          <span className="absolute right-[-0.125em] top-[-0.125em] flex h-[0.875em] w-[0.875em]">
            <span className="relative inline-flex h-[0.875em] w-[0.875em] rounded-full border-[0.125em] border-white bg-[#22c55e]" />
          </span>
        </button>
      )}

      {/* Mobile/tablet dismiss cross - appears while dragging chatbot */}
      {showDropZone && isMobileOrTablet && (
        <div
          ref={crossRef}
          className={`fixed bottom-8 left-1/2 z-[95] grid h-14 w-14 touch-none select-none place-items-center rounded-full text-white transition-all duration-150 ease-out ${crossClosing ? "dismiss-cross--closing" : "dismiss-cross"}`}
          style={{
            transform: "translateX(-50%)",
            // Base: halka dark grey. Jab chatbot cross ke upar aaye (overCross):
            // color thoda faded grey ho jaye + gird ek halka circle shadow aaye.
            // (Size waisa hi — na bara na chota.)
            backgroundColor: overCross
              ? "rgba(96, 92, 106, 0.72)"
              : "rgba(43, 40, 50, 0.85)",
            opacity: overCross ? 0.8 : 0.92,
            boxShadow: overCross
              ? "0 0 0 10px rgba(0, 0, 0, 0.09), 0 12px 30px rgba(0, 0, 0, 0.3)"
              : "0 8px 24px rgba(0, 0, 0, 0.26)",
          }}
        >
          <Icon name="close" className="h-5 w-5 transition-all duration-150" />
          {overCross && (
            <span className="absolute -top-7 whitespace-nowrap rounded-full bg-black/90 px-2.5 py-1 text-xs font-medium text-white shadow-lg">
              Drop to hide
            </span>
          )}
        </div>
      )}

      {/* Chat panel */}
      {open && (
        <section
          ref={panelRef}
          aria-label="CostCalc assistant"
          className={`fixed bottom-6 right-6 z-[80] flex h-[min(560px,calc(100vh-3rem))] w-[min(388px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-[#e6e4eb] bg-white shadow-[0_20px_50px_rgba(23,21,28,0.22)] ${closing ? "chat-panel--closing" : "chat-panel"}`}
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-2 bg-[#6754e7] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/15">
                <Icon name="sparkles" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">CostCalc assistant</p>
                <p className="truncate text-xs text-white/85">
                  {locationLabelText || "Ask me to price your project"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Refresh chat"
                title="New chat"
                className="grid h-8 w-8 place-items-center rounded-lg text-white/90 transition hover:bg-white/20"
              >
                <Icon name="rotate" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={minimizeChat}
                aria-label="Minimize chat"
                title="Minimize"
                className="grid h-8 w-8 place-items-center rounded-lg text-white/90 transition hover:bg-white/20"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  className="h-4 w-4"
                  aria-hidden
                >
                  <path d="M5 12h14" />
                </svg>
              </button>
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat"
                title="Close"
                className="grid h-8 w-8 place-items-center rounded-lg text-white/90 transition hover:bg-white/20"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Location picker */}
          <div className="border-b border-[#f0eef3] bg-[#faf9fc] px-4 py-2.5">
            <LocationSelect
              countries={countries}
              locations={locations}
              value={selectedLocation?.id ?? locationId}
              onChange={handleLocationChange}
              size="chat"
              ariaLabel="Chat location"
              className="min-w-0 flex-1"
            />
            {pendingLocationId && (
              <div
                role="status"
                className="mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-[#e2dcf4] bg-white px-2.5 py-2 text-xs text-[#4f4a57]"
              >
                <span className="min-w-0 flex-1">
                  Use{" "}
                  <strong className="font-bold text-[#5743b8]">
                    {locations.find((item) => item.id === pendingLocationId)
                      ?.city ?? "this city"}
                  </strong>{" "}
                  for this estimate?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    handleLocationChange(pendingLocationId);
                    setPendingLocationId(null);
                  }}
                  className="rounded-lg bg-[#6754e7] px-2.5 py-1 font-bold text-white transition-colors hover:bg-[#5743d6]"
                >
                  Use it
                </button>
                <button
                  type="button"
                  onClick={() => setPendingLocationId(null)}
                  className="rounded-lg border border-[#dcd9e3] px-2.5 py-1 font-semibold text-[#4d4857] transition-colors hover:bg-[#f5f3f8]"
                >
                  Keep current
                </button>
              </div>
            )}
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            role="log"
            aria-live="polite"
            aria-label="Chat messages"
            className="flex-1 space-y-3 overflow-y-auto bg-[#faf9fc] px-4 py-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                    message.role === "user"
                      ? "rounded-br-md bg-[#6754e7] text-white"
                      : "rounded-bl-md border border-[#eae7f0] bg-white text-[#2e2a36]"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">
                    {message.content}
                  </p>
                  {message.role === "assistant" &&
                    message.suggestEstimate &&
                    message.brief && (
                      <button
                        type="button"
                        disabled={creatingBrief !== null}
                        onClick={() => handleCreateEstimate(message.brief ?? "")}
                        className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#6754e7] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#5743d6] disabled:opacity-60"
                      >
                        {creatingBrief === message.brief ? (
                          <>
                            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/50 border-t-white" />
                            Creating estimate…
                          </>
                        ) : (
                          <>
                            <Icon name="zap" className="h-3.5 w-3.5" />
                            {activeBrief ? "Update estimate" : "Create estimate"}
                          </>
                        )}
                      </button>
                    )}
                </div>
              </div>
            ))}

            {thinking && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[#eae7f0] bg-white px-4 py-3 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#b8b1d4] [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#b8b1d4] [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#b8b1d4]" />
                </div>
              </div>
            )}

            {onlyGreeting && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    className="rounded-full border border-[#e3e0e8] bg-white px-3 py-1.5 text-left text-xs font-medium text-[#5b5570] transition-colors hover:border-[#6754e7] hover:text-[#6754e7]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#f0eef3] bg-white px-3 py-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                activeBrief
                  ? "Koi tabdeeli batao… e.g. size baro, 3 floors add karo"
                  : "Describe your project…"
              }
              className="min-w-0 flex-1 rounded-lg border border-[#dcd9e3] bg-[#faf9fc] px-3.5 py-2.5 text-sm text-[#1c1a22] outline-none transition-colors placeholder:text-[#9b96a3] focus:border-[#6754e7] focus:bg-white"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label="Send message"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#6754e7] text-white transition-colors hover:bg-[#5743d6] disabled:opacity-50"
            >
              <Icon name="arrow-right" className="h-5 w-5" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}

export const ChatWidget = memo(ChatWidgetComponent);
