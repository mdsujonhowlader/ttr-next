"use client";

import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-defaults";
import {
  DEFAULT_WHATSAPP_MESSAGE,
  WHATSAPP_DISPLAY,
  WHATSAPP_TOPICS,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export default function WhatsAppWidget({ settings = DEFAULT_SITE_SETTINGS }) {
  const wa = settings?.whatsapp || DEFAULT_SITE_SETTINGS.whatsapp;
  const topics =
    Array.isArray(wa.topics) && wa.topics.length > 0
      ? wa.topics
      : WHATSAPP_TOPICS;
  const defaultMsg = wa.defaultMessage || DEFAULT_WHATSAPP_MESSAGE;
  const displayNumber = wa.displayNumber || WHATSAPP_DISPLAY;
  const waNumber = wa.number || "";

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(defaultMsg);
  const [selectedTopic, setSelectedTopic] = useState("");
  const containerRef = useRef(null);
  const launcherRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const frameId = window.requestAnimationFrame(() => {
      textareaRef.current?.focus({ preventScroll: true });
    });

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        launcherRef.current?.focus({ preventScroll: true });
      }
    }

    function handlePointerDown(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  function handleClose() {
    setOpen(false);
    launcherRef.current?.focus({ preventScroll: true });
  }

  function handleSelectTopic(topic) {
    setSelectedTopic(topic.label);
    setMessage(topic.message);
    textareaRef.current?.focus({ preventScroll: true });
  }

  function handleTextareaKeyDown(event) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent?.isComposing
    ) {
      event.preventDefault();
      window.open(
        buildWhatsAppUrl(message, waNumber),
        "_blank",
        "noopener,noreferrer"
      );
    }
  }

  const chatUrl = buildWhatsAppUrl(message, waNumber);

  return (
    <div
      ref={containerRef}
      className="fixed z-50 flex flex-col items-end gap-3"
      style={{
        right: "max(1rem, env(safe-area-inset-right, 0px))",
        bottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
      }}
    >
      {open ? (
        <div
          id="whatsapp-quick-chat"
          role="dialog"
          aria-label="WhatsApp quick chat"
          className="w-[min(calc(100vw-2rem),22rem)] overflow-hidden rounded-2xl border backdrop-blur-xl"
          style={{
            borderColor: "var(--border-strong)",
            background: "var(--popover)",
            color: "var(--popover-foreground)",
            boxShadow: "var(--shadow-elevated)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between gap-3 border-b px-4 py-3.5"
            style={{
              borderColor: "var(--border)",
              background:
                "color-mix(in oklab, #25D366 10%, var(--muted))",
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  borderColor: "color-mix(in oklab, #16a34a 55%, transparent)",
                  background: "#25D366",
                  color: "#03150e",
                }}
              >
                <WhatsAppIcon className="size-4.5" />
              </span>
              <div className="min-w-0">
                <p
                  className="truncate font-sans text-sm font-semibold"
                  style={{ color: "var(--foreground)" }}
                >
                  {settings?.siteName || "The Tech Resolver"}
                </p>
                <p
                  className="flex items-center gap-1.5 font-mono text-[0.68rem]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  <span
                    className="blink-soft size-1.5 shrink-0 rounded-full"
                    style={{ background: "#25D366" }}
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    Online · Typically replies fast
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close WhatsApp chat"
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--primary)] hover:bg-[var(--muted)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: "var(--border-strong)",
                color: "var(--muted-foreground)",
                outlineColor: "var(--ring)",
              }}
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="space-y-4 p-4">
            <p
              className="font-sans text-xs leading-relaxed text-pretty"
              style={{ color: "var(--muted-foreground)" }}
            >
              Chat directly with our engineering team on WhatsApp. Pick a topic
              or write your message below.
            </p>

            {/* Quick-start topic chips */}
            <div className="flex flex-wrap gap-1.5">
              {topics.map((topic) => {
                const active = selectedTopic === topic.label;
                return (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => handleSelectTopic(topic)}
                    className="cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[0.68rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      borderColor: active
                        ? "color-mix(in oklab, #25D366 65%, var(--border-strong))"
                        : "var(--border-strong)",
                      background: active
                        ? "color-mix(in oklab, #25D366 15%, var(--muted))"
                        : "var(--muted)",
                      color: active ? "var(--foreground)" : "var(--muted-foreground)",
                      outlineColor: "var(--ring)",
                    }}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            {/* Editable message input */}
            <div>
              <label htmlFor="whatsapp-quick-message" className="sr-only">
                WhatsApp message
              </label>
              <textarea
                ref={textareaRef}
                id="whatsapp-quick-message"
                rows={3}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (selectedTopic) setSelectedTopic("");
                }}
                onKeyDown={handleTextareaKeyDown}
                placeholder="Write your message..."
                className="field-line resize-none px-3 py-2.5 text-xs leading-relaxed"
              />
            </div>

            <a
              href={chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 font-sans text-sm font-semibold transition-[filter,transform] duration-150 hover:brightness-105 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: "#25D366",
                borderColor: "#16a34a",
                color: "#03150e",
                boxShadow:
                  "0 1px 0 0 oklch(1 0 0 / 0.28) inset, 0 10px 24px -10px rgba(37, 211, 102, 0.65)",
                outlineColor: "var(--ring)",
              }}
            >
              <WhatsAppIcon className="size-4" />
              <span>Start WhatsApp Chat</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <div
              className="flex items-center justify-between border-t pt-3 font-mono text-[0.68rem]"
              style={{
                borderColor: "var(--border)",
                color: "var(--muted-foreground)",
              }}
            >
              <span>{displayNumber}</span>
              <Link
                href="/contacts"
                onClick={() => setOpen(false)}
                className="underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--primary)]"
                style={{ color: "var(--foreground)" }}
              >
                Full contact form
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* Launcher button */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="whatsapp-quick-chat"
        aria-label="Chat with us on WhatsApp"
        className="group inline-flex size-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border font-sans text-sm font-semibold transition-[transform,filter,box-shadow] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-11 sm:w-auto sm:px-4"
        style={{
          background: "#25D366",
          borderColor: "#16a34a",
          color: "#03150e",
          boxShadow:
            "0 1px 0 0 oklch(1 0 0 / 0.3) inset, 0 14px 32px -10px rgba(37, 211, 102, 0.6)",
          outlineColor: "var(--ring)",
        }}
      >
        <WhatsAppIcon className="size-5 shrink-0 sm:size-4" />
        <span className="hidden whitespace-nowrap sm:inline">
          Chat on WhatsApp
        </span>
        <span
          className="blink-soft hidden size-2 shrink-0 rounded-full sm:inline-block"
          style={{ background: "#03150e" }}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
