"use client";
import { useLayoutEffect, useRef } from "react";

interface Options {
  /** How many logos are in ONE copy of the list (the track holds two copies). */
  count: number;
  /** The first N logos of the list are brought to the middle when the slider starts. */
  centerCount: number;
}

/**
 * Seamless marquees start with their first item at the left edge, where the
 * edge fade hides it. This starts the animation part way through its cycle so
 * the first `centerCount` logos sit in the middle of the visible bar instead.
 * The order of the logos is unchanged and the loop stays seamless, because the
 * track is two identical copies and the animation moves it by exactly one copy.
 *
 * Attach `wrapRef` to the clipping container and `trackRef` to the moving row.
 */
export default function useMarqueeCenteredStart({
  count,
  centerCount,
}: Options) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const items = Array.from(track.children) as HTMLElement[];
    if (count < 1 || items.length < count * 2) return;

    const first = items[0].getBoundingClientRect();
    const lastOfGroup = items[Math.min(centerCount, count) - 1].getBoundingClientRect();
    const firstOfSecondCopy = items[count].getBoundingClientRect();

    // Distance from the first logo to the first logo of the second copy.
    const copyWidth = firstOfSecondCopy.left - first.left;
    // The animation moves the track by exactly half of its own width.
    const travel = track.getBoundingClientRect().width / 2;
    // Middle of the group, measured from the start of the list.
    const groupCenter = (lastOfGroup.right - first.left) / 2;
    const viewWidth = wrap.clientWidth;
    if (copyWidth <= 0 || travel <= 0 || viewWidth <= 0) return;

    // Share of the cycle to skip so the group of the second copy ends up
    // with its middle in the middle of the visible bar.
    let progress = (copyWidth + groupCenter - viewWidth / 2) / travel;
    progress = ((progress % 1) + 1) % 1;

    const duration = parseFloat(getComputedStyle(track).animationDuration) || 0;
    if (!duration) return;

    track.style.animationDelay = `-${(progress * duration).toFixed(3)}s`;
  }, [count, centerCount]);

  return { wrapRef, trackRef };
}
