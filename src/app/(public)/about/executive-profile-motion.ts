const sharedParts = ["surface", "portrait", "name", "role"] as const;
const expandEase = "cubic-bezier(.22,.76,.19,1)";
const collapseEase = "cubic-bezier(.28,.52,.36,1)";
const expandTime = 410;
const revealTime = 60;
const hideTime = 70;
const collapseTime = 250;

function readParts(root: HTMLElement) {
  return sharedParts.map((part) => {
    const selector = `[data-profile-part="${part}"]`;
    const element = root.matches(selector) ? root : root.querySelector<HTMLElement>(selector)!;
    return { element, bounds: element.getBoundingClientRect() };
  });
}

function fromBounds(base: DOMRect, target: DOMRect) {
  return `translate(${target.left - base.left}px, ${target.top - base.top}px) scale(${target.width / base.width}, ${target.height / base.height})`;
}

function copyTypography(frame: HTMLDialogElement, source: ReturnType<typeof readParts>[number], className: string) {
  const copy = document.createElement("span");
  const style = getComputedStyle(source.element);
  copy.className = className;
  copy.textContent = source.element.textContent;
  copy.setAttribute("aria-hidden", "true");
  Object.assign(copy.style, {
    top: `${source.bounds.top}px`,
    left: `${source.bounds.left}px`,
    width: style.width,
    color: style.color,
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    fontStyle: style.fontStyle,
    fontWeight: style.fontWeight,
    letterSpacing: style.letterSpacing,
    lineHeight: style.lineHeight,
    overflowWrap: style.overflowWrap,
    textWrap: style.textWrap,
  });
  frame.append(copy);
  return copy;
}

function snapshot(element: HTMLElement) {
  return { bounds: element.getBoundingClientRect(), opacity: Number(getComputedStyle(element).opacity) };
}

function finish(animations: Animation[], duration: number) {
  return new Promise<void>((complete) => {
    // Unlock the dialog even if WebKit has suspended its animation clock.
    const deadline = window.setTimeout(complete, duration + 100);
    void Promise.allSettled(animations.map(({ finished }) => finished)).then(() => {
      window.clearTimeout(deadline);
      complete();
    });
  });
}

export function canAnimateProfile(panel: HTMLElement) {
  return typeof panel.animate === "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function animateExecutiveProfile(
  frame: HTMLDialogElement,
  panel: HTMLElement,
  shade: HTMLElement,
  source: HTMLElement,
  copyClass: string,
) {
  const origin = readParts(source);
  const expanded = readParts(panel);
  const typography = expanded.slice(2);
  const copies = origin.slice(2).map((item) => copyTypography(frame, item, copyClass));
  const extras = [...panel.querySelectorAll<HTMLElement>("[data-profile-extra]")];
  const tools = panel.querySelector<HTMLElement>("[data-profile-tools]")!;
  let animations: Animation[] = [];
  let startTime = document.timeline.currentTime;

  function play(element: HTMLElement, keyframes: Keyframe[], duration: number, easing: string, delay = 0) {
    const animation = element.animate(keyframes, { duration, easing, delay, fill: "both" });
    if (startTime !== null) animation.startTime = startTime;
    animations.push(animation);
  }

  function move(element: HTMLElement, base: DOMRect, from: DOMRect, to: DOMRect, duration: number, easing: string, delay = 0) {
    play(element, [{ transform: fromBounds(base, from) }, { transform: fromBounds(base, to) }], duration, easing, delay);
  }

  function fade(element: HTMLElement, from: number, to: number, duration: number, delay = 0) {
    play(element, [{ opacity: from }, { opacity: to }], duration, "ease-out", delay);
  }

  function cancel() {
    animations.forEach((animation) => animation.cancel());
    animations = [];
  }

  expanded.forEach(({ element, bounds }, index) => {
    move(element, bounds, origin[index].bounds, bounds, expandTime, expandEase);
  });
  copies.forEach((copy, index) => {
    const from = origin[index + 2].bounds;
    move(copy, copy.getBoundingClientRect(), from, typography[index].bounds, expandTime, expandEase);
    fade(copy, 1, 0, 135, 105);
    fade(typography[index].element, 0, 1, 135, 105);
  });
  fade(shade, 0, 1, 350);
  fade(tools, 0, 1, 175, 235);
  extras.forEach((element) => {
    // Keep supplemental content inside the final surface, including wrapped
    // biographies and links on small screens.
    play(element, [
      { opacity: 0, visibility: "hidden" },
      { opacity: 1, visibility: "visible" },
    ], revealTime, "ease-out", expandTime);
  });

  return {
    async reverse() {
      const current = expanded.map(({ element }) => snapshot(element));
      const copyFrames = copies.map(snapshot);
      const extraOpacity = extras.map((element) => Number(getComputedStyle(element).opacity));
      const shadeOpacity = Number(getComputedStyle(shade).opacity);
      const toolsOpacity = Number(getComputedStyle(tools).opacity);
      // An interrupted opening whose extra content is still hidden can reverse immediately.
      const delay = extraOpacity.some((opacity) => opacity > 0) ? hideTime : 0;
      cancel();
      startTime = document.timeline.currentTime;

      const destination = readParts(source);
      readParts(panel).forEach(({ element, bounds }, index) => {
        move(element, bounds, current[index].bounds, destination[index].bounds, collapseTime, collapseEase, delay);
      });
      copies.forEach((copy, index) => {
        const part = index + 2;
        const currentCopy = copyFrames[index];
        // A dormant copy stays outside the panel's scroller. Rebase it on the
        // live text so a scrolled profile can close from its current position.
        const from = currentCopy.opacity > 0 ? currentCopy.bounds : current[part].bounds;
        move(copy, copy.getBoundingClientRect(), from, destination[part].bounds, collapseTime, collapseEase, delay);

        const fadeDelay = delay + (currentCopy.opacity > 0 ? 0 : 65);
        fade(copy, currentCopy.opacity, 1, 115, fadeDelay);
        fade(typography[index].element, current[part].opacity, 0, 115, fadeDelay);
      });
      fade(shade, shadeOpacity, 0, collapseTime, delay);
      fade(tools, toolsOpacity, 0, hideTime);
      extras.forEach((element, index) => {
        play(element, [
          { opacity: extraOpacity[index], visibility: extraOpacity[index] > 0 ? "visible" : "hidden" },
          { opacity: 0, visibility: "hidden" },
        ], hideTime, "ease-out");
      });

      await finish(animations, delay + collapseTime);
    },
    dispose() {
      cancel();
      copies.forEach((copy) => copy.remove());
    },
  };
}
