export type EntranceState = "pending" | "entered" | "settled" | "reset";

type Options = {
  root: HTMLElement;
  threshold: number | readonly number[];
  thresholdFor?: (element: HTMLElement) => number;
  rootMargin?: string;
  viewportInset?: number;
  settleOnRootFocus?: boolean;
  setState: (element: HTMLElement, state: EntranceState, index: number) => void;
};

const preparationSpace = 48;

function viewportBottom() {
  const visual = window.visualViewport;
  return Math.max(window.innerHeight, document.documentElement.clientHeight, (visual?.offsetTop ?? 0) + (visual?.height ?? 0));
}

/**
 * Server-rendered content starts readable. Only prepare elements safely below
 * the viewport, before they can be seen, and leave already reached content alone.
 */
export function createEntranceObserver({ root, threshold, thresholdFor, rootMargin, viewportInset = 0, settleOnRootFocus = false, setState }: Options) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pending = new Set<HTMLElement>();
  const entered = new Set<HTMLElement>();
  const finished = new WeakSet<HTMLElement>();
  const observer = !motion.matches && typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(onIntersection, { threshold: typeof threshold === "number" ? threshold : [...threshold], rootMargin })
    : null;
  const requiredRatio = (element: HTMLElement) => thresholdFor?.(element) ?? (typeof threshold === "number" ? threshold : threshold[0]);

  function finish(element: HTMLElement, state: "entered" | "settled", index = 0) {
    pending.delete(element);
    observer?.unobserve(element);
    finished.add(element);
    if (state === "entered") entered.add(element);
    else entered.delete(element);
    setState(element, state, index);
  }

  function onIntersection(entries: IntersectionObserverEntry[]) {
    let index = 0;
    const bottom = viewportBottom();
    for (const { target, intersectionRatio, rootBounds } of entries) {
      if (!(target instanceof HTMLElement) || !pending.has(target) || !root.contains(target)) continue;
      const { top, bottom: end, height } = target.getBoundingClientRect();
      const ratio = requiredRatio(target);
      const room = Math.min(rootBounds?.height ?? bottom, (window.visualViewport?.height ?? bottom) - viewportInset);
      if (end <= 0 || (top < bottom && height * ratio > room)) {
        finish(target, "settled");
      } else if (top < bottom && intersectionRatio >= ratio) {
        finish(target, "entered", index++);
      }
    }
  }

  function watch(elements: Iterable<HTMLElement>) {
    if (!observer || motion.matches) return;
    const bottom = viewportBottom();
    const destination = document.getElementById(window.location.hash.slice(1));
    const readings = Array.from(elements)
      .filter((element) => !pending.has(element) && !finished.has(element))
      .map((element) => ({ element, top: element.getBoundingClientRect().top }));
    for (const { element, top } of readings) {
      if (top < bottom + preparationSpace || destination?.contains(element) || element.contains(destination)) {
        finish(element, "settled");
      } else {
        pending.add(element);
        setState(element, "pending", 0);
        observer.observe(element);
      }
    }
  }

  function forget(element: HTMLElement) {
    if (pending.delete(element)) {
      observer?.unobserve(element);
      setState(element, "reset", 0);
    }
    entered.delete(element);
  }

  function onFocus(event: FocusEvent) {
    if (!(event.target instanceof Element)) return;
    for (const element of pending) {
      if (settleOnRootFocus || element.contains(event.target)) finish(element, "settled");
    }
  }

  function onResize() {
    const bottom = viewportBottom();
    const visibleHeight = Math.min(bottom, window.visualViewport?.height ?? bottom) - viewportInset;
    for (const element of pending) {
      const { top, height } = element.getBoundingClientRect();
      // The browser bars or zoom can make a planned threshold unreachable.
      if (top < bottom && height * requiredRatio(element) > visibleHeight) finish(element, "settled");
    }
  }

  function onMotionChange() {
    if (!motion.matches) return;
    observer?.disconnect();
    for (const element of pending) finish(element, "settled");
    for (const element of entered) finish(element, "settled");
  }

  if (observer) {
    root.addEventListener("focusin", onFocus);
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    motion.addEventListener("change", onMotionChange);
  }

  return {
    watch,
    forget,
    disconnect() {
      observer?.disconnect();
      pending.forEach((element) => setState(element, "reset", 0));
      pending.clear();
      entered.clear();
      root.removeEventListener("focusin", onFocus);
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      motion.removeEventListener("change", onMotionChange);
    },
  };
}
