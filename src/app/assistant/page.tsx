"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  assistantAnswers,
  assistantSuggestions,
  assistantTranscript,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const FALLBACK =
  "This prototype does not call a model, so only the suggested questions have sample answers written for them. In a working version this question would be answered from Opportunity Home's own data, with the figures behind the answer traceable back to the records they came from.";

export default function AssistantPage() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >(assistantTranscript);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Keep the newest reply in view — without this the conversation scrolls off
  // the bottom of the fixed-height panel as soon as it overflows.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmed },
      { role: "assistant", content: assistantAnswers[trimmed] ?? FALLBACK },
    ]);
    setDraft("");
  }

  return (
    <>
      <PageHeader
        title="AI Assistant"
        description="Ask questions about the portfolio in plain language. Answers cite the scoring run they came from."
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_18rem]">
        <Card className="flex h-[calc(100svh-13rem)] max-h-[44rem] min-h-[26rem] flex-col">
          <CardContent className="flex min-h-0 flex-1 flex-col gap-4">
            <div
              ref={scrollRef}
              className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[46rem] rounded-lg px-4 py-3 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground",
                    )}
                  >
                    {m.role === "assistant" && (
                      <div className="text-muted-foreground mb-1.5 flex items-center gap-1.5 text-xs font-medium">
                        <Sparkles className="size-3.5" aria-hidden />
                        Housing Stability Assistant
                      </div>
                    )}
                    {m.content}
                  </div>
                </div>
              ))}
            </div>

            <form
              className="flex shrink-0 items-center gap-2 border-t pt-4"
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
            >
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about risk drivers, properties, or trends"
                aria-label="Message the assistant"
              />
              <Button type="submit" size="icon" aria-label="Send message">
                <Send className="size-4" aria-hidden />
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="text-sm font-medium">Suggested questions</h2>
            <div className="mt-3 flex flex-col gap-2">
              {assistantSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="hover:bg-accent focus-visible:ring-ring/50 rounded-md border px-3 py-2 text-left text-sm transition-colors focus-visible:ring-[3px] focus-visible:outline-none"
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
              Demonstration only — replies are canned text, not model output.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
