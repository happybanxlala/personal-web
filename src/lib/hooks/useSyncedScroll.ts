import { RefObject, useEffect } from "react";

export function useSyncedScroll(
  mainRef: RefObject<HTMLElement>,
  sideRefs: RefObject<HTMLElement>[],
) {
  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) {
      console.warn("[useSyncedScroll] mainRef.current 為 null");
      return;
    }

    const onScroll = () => {
      const y = mainEl.scrollTop;

      sideRefs.forEach((ref, idx) => {
        const el = ref.current;
        if (!el) {
          return;
        }
        const max = el.scrollHeight - el.clientHeight;
        const newY = Math.min(y, max);
        el.scrollTop = newY;
      });
    };

    mainEl.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mainEl.removeEventListener("scroll", onScroll);
    };
  }, [mainRef, sideRefs]);
}