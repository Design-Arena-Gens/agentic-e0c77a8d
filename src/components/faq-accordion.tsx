"use client";

import { useState } from "react";
import { faqs } from "@/data/content";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-5xl px-6 py-24">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/50">
          Answers
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Everything you need to know before launching.
        </h2>
      </div>
      <div className="mt-12 divide-y divide-foreground/15 overflow-hidden rounded-3xl border border-foreground/10 bg-background/80">
        {faqs.map((item, index) => {
          const isOpen = index === openIndex;
          return (
            <button
              key={item.question}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="group block w-full text-left focus:outline-none"
            >
              <div className="flex items-center justify-between px-6 py-5 text-sm font-medium text-foreground">
                <span>{item.question}</span>
                <span className="text-xl text-foreground/40 transition group-hover:text-foreground">
                  {isOpen ? "−" : "+"}
                </span>
              </div>
              {isOpen && (
                <div className="px-6 pb-6 text-sm leading-6 text-foreground/70">
                  {item.answer}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
