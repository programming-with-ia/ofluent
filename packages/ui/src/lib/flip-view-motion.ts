import type { UseEmblaCarouselType } from "embla-carousel-react";

/**
 * Slide navigation uses a 500ms cubic ease-out tween.
 * Embla's duration option controls spring physics, not milliseconds or easing.
 * Isolate the Embla 8 engine adapter here; keep dragging on its native physics.
 */
export function installFlipViewMotion(
  api: NonNullable<UseEmblaCarouselType[1]>,
) {
  const engine = api.internalEngine();
  const body = engine.scrollBody;
  const nativeSeek = body.seek;
  const nativeDirection = body.direction;
  const nativeIndex = engine.scrollTo.index;
  let tween:
    | { from: number; to: number; start: number; duration: number }
    | undefined;
  let direction = 0;

  engine.scrollTo.index = (index, scrollDirection) => {
    // jump=true, initialization, and reduced motion retain Embla's instant path.
    const animate = body.duration() > 0;
    const from = engine.offsetLocation.get();
    tween = undefined;
    nativeIndex(index, scrollDirection);
    const to = engine.target.get();
    const distance = Math.abs(to - from);
    if (!animate || distance < 0.001) return;
    engine.location.set(from);
    engine.previousLocation.set(from);
    direction = Math.sign(to - from);
    tween = {
      from,
      to,
      start: performance.now(),
      duration: distance < 50 ? (500 * distance) / 70 : 500,
    };
  };

  body.seek = () => {
    if (!tween) return nativeSeek();
    // Embla shifts all coordinates when crossing a loop boundary.
    const shift = engine.target.get() - tween.to;
    tween.from += shift;
    tween.to += shift;
    const progress = Math.min(
      1,
      (performance.now() - tween.start) / tween.duration,
    );
    const eased = 1 - (1 - progress) ** 3;
    engine.previousLocation.set(engine.location);
    engine.location.set(tween.from + (tween.to - tween.from) * eased);
    return body;
  };
  body.direction = () => (tween ? direction : nativeDirection());
  const cancel = () => {
    tween = undefined;
  };
  api.on("pointerDown", cancel);
  return () => {
    api.off("pointerDown", cancel);
    engine.scrollTo.index = nativeIndex;
    body.seek = nativeSeek;
    body.direction = nativeDirection;
  };
}
