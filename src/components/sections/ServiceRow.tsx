"use client";

import { useId, useState } from "react";
import type { Service } from "@/content/types";

interface Props {
  index: number;
  item: Service;
  includesLabel: string;
  stackLabel: string;
  defaultOpen?: boolean;
}

/**
 * One service as a tracklist row. The details stay in the HTML when closed
 * (good for SEO) and open with a height animation (CSS grid 0fr → 1fr).
 */
export function ServiceRow({ index, item, includesLabel, stackLabel, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const num = String(index).padStart(2, "0");

  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="group grid w-full grid-cols-[2.25rem_1.5rem_1fr] items-center gap-x-3 py-5 text-left md:grid-cols-[3rem_2rem_minmax(0,1fr)_minmax(0,1.1fr)_2rem] md:py-7"
        >
          <span className="text-xs tabular-nums text-mute">{num}</span>
          <span aria-hidden="true" className="relative block size-4">
            {/* Play triangle that turns into a minus when open */}
            <svg
              viewBox="0 0 16 16"
              className={`absolute inset-0 size-4 fill-paper transition-all duration-500 ease-[var(--ease-out-expo)] ${
                open ? "scale-50 opacity-0" : "scale-100 opacity-100"
              }`}
            >
              <path d="M3 1.5v13L14 8z" />
            </svg>
            <span
              className={`absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-orange transition-all duration-500 ease-[var(--ease-out-expo)] ${
                open ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
              }`}
            />
          </span>
          <span className="text-[clamp(1.25rem,2.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
            {item.title}
          </span>
          <span className="col-start-3 mt-1 text-sm leading-snug text-mute md:col-start-auto md:mt-0 md:text-[15px]">
            {item.benefit}
          </span>
          <span aria-hidden="true" className="hidden justify-self-end text-mute md:block">
            <span className={`block transition-transform duration-500 ${open ? "rotate-45" : ""}`}>+</span>
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-label={item.title}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid gap-8 pb-8 pl-[calc(2.25rem+1.5rem+1.5rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_2rem] md:pb-10 md:pl-[calc(3rem+2rem+1.5rem)]">
            <div>
              <p className="label mb-3 text-mute">{includesLabel}</p>
              <ul className="space-y-1.5 text-[15px] leading-snug">
                {item.includes.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span aria-hidden="true" className="text-orange">
                      •
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mb-3 text-mute">{stackLabel}</p>
              <ul className="flex flex-wrap gap-1.5">
                {item.stack.map((t) => (
                  <li key={t} className="pill pill-tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
