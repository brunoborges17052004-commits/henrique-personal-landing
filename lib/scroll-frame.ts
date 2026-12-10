type FrameCallback = () => void;

const subscribers = new Set<FrameCallback>();
let frame = 0;
let attached = false;

function run() {
  frame = 0;
  for (const callback of subscribers) callback();
}

/** Pede uma execução no próximo frame (várias chamadas viram uma só). */
export function requestScrollFrame() {
  if (!frame) frame = requestAnimationFrame(run);
}

/**
 * Um único listener de scroll/resize e um único requestAnimationFrame para
 * todo o site. Os listeners só existem enquanto houver alguém inscrito.
 */
export function subscribeScroll(callback: FrameCallback): () => void {
  subscribers.add(callback);
  if (!attached) {
    attached = true;
    window.addEventListener("scroll", requestScrollFrame, { passive: true });
    window.addEventListener("resize", requestScrollFrame);
  }
  requestScrollFrame();

  return () => {
    subscribers.delete(callback);
    if (subscribers.size === 0 && attached) {
      attached = false;
      window.removeEventListener("scroll", requestScrollFrame);
      window.removeEventListener("resize", requestScrollFrame);
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }
  };
}
