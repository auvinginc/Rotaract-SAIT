const mediaTimeout = 2500;

export function playHeroMotion(video: HTMLVideoElement, onSettled: () => void) {
  let settled = false;
  let frame: number | undefined;
  let timer: number;

  function settle() {
    if (settled) return;
    settled = true;
    window.clearTimeout(timer);
    if (frame !== undefined) video.cancelVideoFrameCallback(frame);
    video.removeEventListener("playing", onPlaying);
    video.removeEventListener("waiting", onWaiting);
    video.removeEventListener("ended", settle);
    video.removeEventListener("error", settle);
    delete video.dataset.motionVisible;
    video.pause();
    video.currentTime = 0;
    onSettled();
  }

  function onWaiting() {
    delete video.dataset.motionVisible;
    window.clearTimeout(timer);
    timer = window.setTimeout(settle, mediaTimeout);
  }

  function showFrame() {
    if (settled || video.paused || video.ended) return;
    window.clearTimeout(timer);
    video.dataset.motionVisible = "";
  }

  function onPlaying() {
    if (typeof video.requestVideoFrameCallback === "function") {
      if (frame !== undefined) video.cancelVideoFrameCallback(frame);
      frame = video.requestVideoFrameCallback(showFrame);
    } else {
      showFrame();
    }
  }

  onWaiting();
  video.addEventListener("playing", onPlaying);
  video.addEventListener("waiting", onWaiting);
  video.addEventListener("ended", settle);
  video.addEventListener("error", settle);
  void video.play().catch(settle);

  return settle;
}
