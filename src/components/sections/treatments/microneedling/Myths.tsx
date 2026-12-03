"use client";
import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Minus, Plus } from "lucide-react";
import clsx from "clsx";
import { Eyebrow, Heading } from "@/src/components/ui/Typography";
import Button from "@/src/components/ui/Button";
import useSectionReveal from "@/src/components/hooks/useSectionReveal";
import { myths } from "./Microneedling.data";

/**
 * Myths as tabs: the client sees the bold myth titles and clicks the one that
 * feels relevant to read its truth. Desktop: titles on the left, truth on the
 * right. Mobile: each title opens its truth right underneath (accordion).
 */
export default function Myths() {
  const sectionRef = useSectionReveal();
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);

  const items = myths.items;

  // Arrow keys move between tabs (up/down or left/right), Home/End jump.
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % items.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = items.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActive(next);
    document.getElementById(`myth-tab-${next}`)?.focus();
  };

  return (
    <section
      ref={sectionRef}
      className="m-2 lg:m-4 rounded-[24px] lg:rounded-[40px] bg-[#ECE0D1] py-16 md:py-20 lg:py-[100px]"
    >
      <div className="mx-auto px-6 lg:px-[60px]">
        <div className="mx-auto flex max-w-[860px] flex-col items-center gap-5 text-center">
          <Eyebrow variant="primary">{myths.eyebrow}</Eyebrow>

          <Heading
            as="h2"
            className="text-[36px] md:text-[56px] lg:text-[64px] text-[#3D4844] leading-[110%]"
            before={myths.heading}
          />

          <p
            data-reveal
            data-direction="left"
            className="font-hanken text-base lg:text-[18px] leading-[1.7] text-[#423627]"
          >
            {myths.intro}
          </p>
        </div>

        {/* Desktop: tabs on the left, the truth on the right */}
        <div
          data-reveal
          data-direction="left"
          className="mx-auto mt-12 hidden max-w-[1120px] gap-8 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
        >
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={myths.heading}
            className="flex flex-col gap-3"
          >
            {items.map((item, index) => {
              const isActive = active === index;

              return (
                <button
                  key={item.myth}
                  type="button"
                  role="tab"
                  id={`myth-tab-${index}`}
                  aria-selected={isActive}
                  aria-controls="myth-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={clsx(
                    "flex w-full items-center justify-between gap-4 rounded-[20px] border px-6 py-5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A26D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ECE0D1]",
                    isActive
                      ? "border-[#29302D] bg-[#29302D] text-[#E4C79A]"
                      : "border-[#29302D]/20 text-[#29302D] hover:border-[#29302D]/50 hover:bg-[#29302D]/5",
                  )}
                >
                  <span className="font-fraunces text-[22px] font-bold leading-snug">
                    {item.myth}
                  </span>

                  <ChevronRight
                    size={22}
                    className={clsx(
                      "shrink-0 transition-transform duration-300",
                      isActive ? "translate-x-0.5 text-[#C5A375]" : "text-[#29302D]/50",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="myth-panel"
            aria-labelledby={`myth-tab-${active}`}
            className="relative min-h-[320px] overflow-hidden rounded-[28px] bg-[#29302D] p-10 xl:p-12"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex h-full flex-col gap-6"
              >
                <p className="font-fraunces text-[26px] font-light italic leading-[1.2] text-[#C5A375]">
                  {items[active].myth}
                </p>

                <div className="border-t border-[#3D4844] pt-6">
                  <p className="font-hanken text-xs font-bold uppercase tracking-[0.16em] text-[#ECE0D1]">
                    {myths.truthLabel}
                  </p>

                  <p className="mt-4 font-hanken text-[17px] leading-[1.75] text-[#D8D7D2]">
                    {items[active].truth}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile and tablet: tap a myth to open its truth underneath */}
        <div className="mx-auto mt-10 flex max-w-[760px] flex-col gap-3 lg:hidden">
          {items.map((item, index) => {
            const isOpen = openMobile === index;

            return (
              <div
                key={item.myth}
                data-reveal
                data-direction="left"
                className={clsx(
                  "overflow-hidden rounded-[20px] border transition-colors duration-300",
                  isOpen
                    ? "border-[#29302D] bg-[#29302D]"
                    : "border-[#29302D]/20",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`myth-mobile-${index}`}
                  onClick={() => setOpenMobile(isOpen ? null : index)}
                  className={clsx(
                    "flex w-full items-center justify-between gap-4 px-5 py-4 text-left",
                    isOpen ? "text-[#E4C79A]" : "text-[#29302D]",
                  )}
                >
                  <span className="font-fraunces text-[19px] font-bold leading-snug sm:text-[21px]">
                    {item.myth}
                  </span>

                  {isOpen ? (
                    <Minus size={22} className="shrink-0 text-[#C5A375]" />
                  ) : (
                    <Plus size={22} className="shrink-0 text-[#29302D]/60" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`myth-mobile-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#3D4844] px-5 pb-6 pt-4">
                        <p className="font-hanken text-xs font-bold uppercase tracking-[0.16em] text-[#ECE0D1]">
                          {myths.truthLabel}
                        </p>

                        <p className="mt-3 font-hanken text-[15px] leading-[1.7] text-[#D8D7D2]">
                          {item.truth}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-12 lg:mt-16 flex max-w-[860px] flex-col items-center gap-8 text-center">
          <div data-reveal data-direction="left">
            <Button
              variant="primary"
              href={myths.cta.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {myths.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
